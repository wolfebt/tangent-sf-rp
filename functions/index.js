const functions = require('firebase-functions');
const { onRequest } = require('firebase-functions/v2/https');
const { defineSecret } = require('firebase-functions/params');
const admin = require('firebase-admin');
const crypto = require('crypto');

admin.initializeApp();

const GEMINI_API_KEY_SECRET = defineSecret('GEMINI_API_KEY');

function getGeminiApiKey() {
  try {
    const secretVal = GEMINI_API_KEY_SECRET.value();
    if (secretVal && String(secretVal).trim()) {
      return String(secretVal).trim();
    }
  } catch {}
  return process.env.GEMINI_API_KEY || getLegacyConfig().gemini?.key || '';
}

function getLegacyConfig() {
  try {
    if (functions && typeof functions.config === 'function') {
      return functions.config() || {};
    }
  } catch {
    // Cloud Functions v2 uses process.env / .env rather than legacy functions.config()
  }
  return {};
}

/**
 * Base64URL helper
 */
function base64UrlEncode(str) {
  return Buffer.from(str)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

/**
 * Helper to verify Firebase ID token from Authorization header
 */
async function authenticateRequest(req) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new Error('Unauthorized: Missing or malformed Authorization header. Expected Bearer <token>.');
  }
  const idToken = authHeader.split('Bearer ')[1].trim();
  if (!idToken) {
    throw new Error('Unauthorized: Empty Bearer token provided.');
  }
  return await admin.auth().verifyIdToken(idToken);
}

/**
 * CORS allowlist helper for Cloud Functions
 */
function getAllowedCorsOrigins() {
  const origins = new Set();
  const projectId = process.env.GCLOUD_PROJECT || process.env.GOOGLE_CLOUD_PROJECT || 'tangent-rpg-dbm';
  if (projectId) {
    origins.add(`https://${projectId}.web.app`);
    origins.add(`https://${projectId}.firebaseapp.com`);
  }
  if (process.env.ALLOWED_CORS_ORIGINS) {
    process.env.ALLOWED_CORS_ORIGINS.split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .forEach((o) => origins.add(o));
  }
  return origins;
}

function isOriginAllowed(origin) {
  if (!origin || typeof origin !== 'string') return false;
  const trimmed = origin.trim();
  const allowLocalhostCors =
    process.env.FUNCTIONS_EMULATOR === 'true' ||
    process.env.ALLOW_LOCALHOST_CORS === 'true' ||
    process.env.NODE_ENV !== 'production';
  if (allowLocalhostCors && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d{1,5})?$/i.test(trimmed)) {
    return true;
  }
  return getAllowedCorsOrigins().has(trimmed);
}

function applyCorsHeaders(req, res, methods = 'POST, OPTIONS', headers = 'Content-Type, Authorization') {
  res.set('Vary', 'Origin');
  const requestOrigin = req.headers?.origin;
  if (requestOrigin && isOriginAllowed(requestOrigin)) {
    res.set('Access-Control-Allow-Origin', requestOrigin);
  }
  res.set('Access-Control-Allow-Methods', methods);
  res.set('Access-Control-Allow-Headers', headers);
}

function parseVoiceRoomTarget(safeRoomName) {
  let normalized = safeRoomName;
  let prefixType = '';
  if (normalized.startsWith('tangent_freq_')) {
    prefixType = 'tangent_freq_';
    normalized = normalized.slice('tangent_freq_'.length);
  } else if (normalized.startsWith('tangent_squad_')) {
    prefixType = 'tangent_squad_';
    normalized = normalized.slice('tangent_squad_'.length);
  } else if (normalized.startsWith('tangent_team_')) {
    prefixType = 'tangent_team_';
    normalized = normalized.slice('tangent_team_'.length);
  }
  return { normalized, prefixType };
}

function sanitizeVoiceMetadata(rawMetadata, { isPrivileged, isRoomArchitect }) {
  let parsed = {};
  if (rawMetadata && typeof rawMetadata === 'object' && !Array.isArray(rawMetadata)) {
    parsed = rawMetadata;
  } else if (typeof rawMetadata === 'string' && rawMetadata.trim()) {
    try {
      const candidate = JSON.parse(rawMetadata);
      if (candidate && typeof candidate === 'object' && !Array.isArray(candidate)) {
        parsed = candidate;
      }
    } catch {
      parsed = {};
    }
  }

  const safeMeta = {};
  const blockedAuthorityKeys = new Set(['isGm', 'serverRole', 'admin', 'isAdmin', 'role']);
  for (const [k, v] of Object.entries(parsed)) {
    if (blockedAuthorityKeys.has(k)) continue;
    if (v === null || typeof v === 'boolean' || (typeof v === 'number' && Number.isFinite(v))) {
      safeMeta[k] = v;
    } else if (typeof v === 'string') {
      safeMeta[k] = k === 'avatar' ? v.slice(0, 2048) : v.slice(0, 128);
    }
  }
  if (typeof parsed.personaRole === 'string') {
    safeMeta.personaRole = parsed.personaRole.slice(0, 128);
  } else if (typeof parsed.role === 'string') {
    safeMeta.personaRole = parsed.role.slice(0, 128);
  }

  const serverRole = isPrivileged ? 'admin' : (isRoomArchitect ? 'architect' : 'operative');
  safeMeta.serverRole = serverRole;
  safeMeta.isGm = Boolean(isPrivileged || isRoomArchitect);

  return JSON.stringify(safeMeta);
}

/**
 * Cloud Function: getLiveKitToken
 * Securely signs LiveKit JWT tokens server-side for authenticated users only.
 */
exports.getLiveKitToken = onRequest({ region: 'us-central1', invoker: 'public' }, async (req, res) => {
  applyCorsHeaders(req, res, 'POST, OPTIONS', 'Content-Type, Authorization, X-Firebase-AppCheck');

  if (req.method === 'OPTIONS') {
    return res.status(204).send('');
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  // 1. Authenticate caller
  let decodedUser;
  try {
    decodedUser = await authenticateRequest(req);
  } catch (authErr) {
    return res.status(401).json({ error: authErr.message || 'Authentication required' });
  }

  // Optional / enforced Firebase App Check verification
  const appCheckToken = req.headers?.['x-firebase-appcheck'];
  if (process.env.ENFORCE_APP_CHECK === 'true' && !appCheckToken) {
    return res.status(401).json({ error: 'App Check token required.' });
  }
  if (appCheckToken && typeof admin.appCheck === 'function') {
    try {
      await admin.appCheck().verifyToken(String(appCheckToken));
    } catch {
      return res.status(401).json({ error: 'Invalid App Check token.' });
    }
  }

  if (!checkUserRateLimit(decodedUser.uid)) {
    return res.status(429).json({ error: 'Rate limit exceeded (max 60 requests/minute per user).' });
  }

  let apiKey = '';
  let apiSecret = '';
  try {
    const { roomName, name, metadata, ttlSeconds = 14400 } = req.body || {};
    const safeTtlSeconds = Math.min(Math.max(Number(ttlSeconds) || 14400, 60), 86400);

    const safeRoomName = typeof roomName === 'string' ? roomName.trim() : '';
    if (!safeRoomName || !/^[a-zA-Z0-9._:-]{1,128}$/.test(safeRoomName)) {
      return res.status(400).json({ error: 'Invalid or missing parameter: roomName must be 1-128 safe characters.' });
    }

    if (name !== undefined && (typeof name !== 'string' || name.length > 128)) {
      return res.status(400).json({ error: 'Invalid parameter: name exceeds 128 characters.' });
    }

    const rawMetadataLength = metadata !== undefined
      ? (typeof metadata === 'string' ? metadata : JSON.stringify(metadata)).length
      : 0;
    if (rawMetadataLength > 2048) {
      return res.status(400).json({ error: 'Invalid parameter: metadata exceeds 2048 characters.' });
    }

    // Bind identity strictly to the authenticated user's Firebase UID.
    // If identity is provided in body, only allow override if user has admin/GM role.
    const isPrivileged = !!(decodedUser.admin || decodedUser.role === 'admin' || decodedUser.role === 'GM');
    const identity = (isPrivileged && req.body?.identity) ? String(req.body.identity) : decodedUser.uid;
    let isRoomArchitect = isPrivileged;

    // Room membership ACL check for scoped rooms when Firestore is available
    if (!isPrivileged && typeof admin.firestore === 'function') {
      const db = admin.firestore();
      const { normalized, prefixType } = parseVoiceRoomTarget(safeRoomName);

      if (!normalized) {
        return res.status(400).json({ error: 'Invalid room identifier.' });
      }

      if (normalized.startsWith('public_') || safeRoomName === 'tangent_team_general') {
        isRoomArchitect = false;
      } else if (prefixType === 'tangent_squad_' || normalized.startsWith('group_chan_') || normalized.startsWith('group_')) {
        const groupId = normalized.replace(/^group_(?:chan_)?/, '');
        if (!groupId) {
          return res.status(400).json({ error: 'Invalid group room identifier.' });
        }
        const groupSnap = await db.collection('game_groups').doc(groupId).get();
        if (!groupSnap.exists) {
          return res.status(403).json({ error: 'Forbidden: Target group room does not exist.' });
        }
        const gData = groupSnap.data() || {};
        const members = Array.isArray(gData.members) ? gData.members : [];
        const coArchs = Array.isArray(gData.coArchitects) ? gData.coArchitects : [];
        const isGroupArch = gData.creatorId === decodedUser.uid || coArchs.includes(decodedUser.uid);
        if (!isGroupArch && !members.includes(decodedUser.uid)) {
          return res.status(403).json({ error: 'Forbidden: Not a member of the target group room.' });
        }
        isRoomArchitect = isGroupArch;
      } else if (normalized.startsWith('campaign_')) {
        const campaignId = normalized.replace(/^campaign_/, '');
        if (!campaignId) {
          return res.status(400).json({ error: 'Invalid campaign room identifier.' });
        }
        const campSnap = await db.collection('Campaigns').doc(campaignId).get();
        if (!campSnap.exists) {
          return res.status(403).json({ error: 'Forbidden: Target campaign room does not exist.' });
        }
        const cData = campSnap.data() || {};
        const memberIds = Array.isArray(cData.memberIds) ? cData.memberIds : [];
        const gmIds = Array.isArray(cData.gmIds) ? cData.gmIds : [];
        const isCampArch = cData.ownerId === decodedUser.uid || gmIds.includes(decodedUser.uid);
        if (!isCampArch && !memberIds.includes(decodedUser.uid)) {
          return res.status(403).json({ error: 'Forbidden: Not a member of the target campaign room.' });
        }
        isRoomArchitect = isCampArch;
      } else {
        // Channel-backed rooms: dm_*, custom_*, persona_log_*, tangent_freq_<channelId>, or direct channel IDs
        const chanSnap = await db.collection('channels').doc(normalized).get();
        if (!chanSnap.exists) {
          return res.status(403).json({ error: 'Forbidden: Target voice channel does not exist.' });
        }
        const chData = chanSnap.data() || {};
        const members = Array.isArray(chData.members) ? chData.members : [];
        const isChanPublic = chData.isPublic === true || chData.type === 'public';
        const isChanCreator = chData.createdById === decodedUser.uid || chData.createdBy === decodedUser.uid;
        let isAuthorized = isChanPublic || isChanCreator || members.includes(decodedUser.uid);
        let isGroupArch = false;

        if (chData.groupId) {
          const groupSnap = await db.collection('game_groups').doc(String(chData.groupId)).get();
          if (groupSnap.exists) {
            const gData = groupSnap.data() || {};
            const gMembers = Array.isArray(gData.members) ? gData.members : [];
            const gCoArchs = Array.isArray(gData.coArchitects) ? gData.coArchitects : [];
            isGroupArch = gData.creatorId === decodedUser.uid || gCoArchs.includes(decodedUser.uid);
            if (isGroupArch || gMembers.includes(decodedUser.uid)) {
              isAuthorized = true;
            }
          }
        }

        if (!isAuthorized) {
          return res.status(403).json({ error: 'Forbidden: Not authorized for target voice channel.' });
        }
        isRoomArchitect = isChanCreator || isGroupArch;
      }
    }

    const serializedMetadata = sanitizeVoiceMetadata(metadata, { isPrivileged, isRoomArchitect });
    if (serializedMetadata.length > 2048) {
      return res.status(400).json({ error: 'Invalid parameter: metadata exceeds 2048 characters.' });
    }

    apiKey = process.env.LIVEKIT_API_KEY || getLegacyConfig().livekit?.api_key || '';
    apiSecret = process.env.LIVEKIT_API_SECRET || getLegacyConfig().livekit?.api_secret || '';

    if (!apiKey || !apiSecret) {
      return res.status(500).json({ error: 'Server configuration error: LiveKit credentials missing.' });
    }

    const header = { alg: 'HS256', typ: 'JWT' };
    const now = Math.floor(Date.now() / 1000);
    const payload = {
      iss: apiKey,
      sub: String(identity),
      nbf: now - 5,
      exp: now + safeTtlSeconds,
      video: {
        room: safeRoomName,
        roomJoin: true,
        canPublish: true,
        canSubscribe: true,
        canPublishData: true
      },
      name: name || decodedUser.name || decodedUser.email || identity
    };

    if (serializedMetadata) {
      payload.metadata = serializedMetadata;
    }

    const encodedHeader = base64UrlEncode(JSON.stringify(header));
    const encodedPayload = base64UrlEncode(JSON.stringify(payload));
    const signatureInput = `${encodedHeader}.${encodedPayload}`;

    const hmac = crypto.createHmac('sha256', apiSecret);
    hmac.update(signatureInput);
    const signature = hmac.digest('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');

    const token = `${signatureInput}.${signature}`;

    return res.status(200).json({
      token,
      roomName: safeRoomName,
      identity,
      expiresAt: now + safeTtlSeconds
    });
  } catch (err) {
    const safeMsg = redactSecret(redactSecret(err?.message || 'Internal server error', apiSecret), apiKey);
    console.error('Error generating LiveKit token:', safeMsg);
    return res.status(500).json({ error: safeMsg });
  }
});

/**
 * Per-user sliding-window rate limiter & secret redaction helper for geminiProxy
 */
const userRateLimitWindows = new Map();
const imageRateLimitWindows = new Map();
const MAX_REQUESTS_PER_USER_PER_MINUTE = 60;
const MAX_IMAGE_REQUESTS_PER_USER_PER_MINUTE = 10;
const MAX_PROXY_OUTPUT_TOKENS = 8192;
const MAX_PROXY_BODY_BYTES = 512 * 1024;
const ALLOWED_GEMINI_MODELS = new Set([
  'gemini-3.8-flash',
  'gemini-3.5-flash',
  'gemini-3.5-flash-lite',
  'gemini-3.8-pro',
  'gemini-2.5-flash',
  'gemini-2.5-flash-lite',
  'gemini-2.5-pro',
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite',
  'gemini-flash-latest',
  'gemini-flash-lite-latest'
]);

const RETIRED_MODEL_FALLBACK_MAP = {
  'gemini-2.5-flash': 'gemini-3.8-flash',
  'gemini-2.0-flash': 'gemini-3.8-flash',
  'gemini-2.5-flash-lite': 'gemini-3.5-flash-lite',
  'gemini-2.0-flash-lite': 'gemini-3.5-flash-lite',
  'gemini-2.5-pro': 'gemini-3.8-pro'
};

function checkRateLimitWindow(store, uid, limit) {
  if (!uid) return false;
  const now = Date.now();
  if (store.size > 1000) {
    for (const [k, v] of store.entries()) {
      if (now - v.windowStart > 60000) {
        store.delete(k);
      }
    }
  }
  const entry = store.get(uid);
  if (!entry || now - entry.windowStart > 60000) {
    store.set(uid, { windowStart: now, count: 1 });
    return true;
  }
  if (entry.count >= limit) {
    return false;
  }
  entry.count += 1;
  return true;
}

function checkUserRateLimit(uid) {
  return checkRateLimitWindow(userRateLimitWindows, uid, MAX_REQUESTS_PER_USER_PER_MINUTE);
}

function checkImageRateLimit(uid) {
  return checkRateLimitWindow(imageRateLimitWindows, uid, MAX_IMAGE_REQUESTS_PER_USER_PER_MINUTE);
}

function sanitizeProxyTools(tools, decodedUser) {
  if (!Array.isArray(tools) || tools.length === 0) return undefined;
  const isPrivileged = !!(decodedUser?.admin || decodedUser?.role === 'admin' || decodedUser?.role === 'GM');
  if (isPrivileged) return tools;

  // Strict allowlist for standard users: permit only client-defined functionDeclarations
  const filtered = tools
    .map((tool) => {
      if (!tool || typeof tool !== 'object') return null;
      if (tool.functionDeclarations) {
        return { functionDeclarations: tool.functionDeclarations };
      }
      return null;
    })
    .filter(Boolean);

  return filtered.length > 0 ? filtered : undefined;
}

function sanitizeProxyGenerationConfig(generationConfig) {
  const sanitized = generationConfig && typeof generationConfig === 'object' ? { ...generationConfig } : {};
  if (sanitized.maxOutputTokens !== undefined) {
    const num = Number(sanitized.maxOutputTokens);
    sanitized.maxOutputTokens = Number.isFinite(num) && num > 0
      ? Math.min(Math.floor(num), MAX_PROXY_OUTPUT_TOKENS)
      : MAX_PROXY_OUTPUT_TOKENS;
  } else {
    sanitized.maxOutputTokens = MAX_PROXY_OUTPUT_TOKENS;
  }
  return sanitized;
}

function redactSecret(text, secret) {
  let clean = String(text || '');
  if (secret && typeof secret === 'string' && secret.length >= 6) {
    clean = clean.split(secret).join('[REDACTED_KEY]');
  }
  return clean
    .replace(/AIza[0-9A-Za-z_-]{20,}/g, '[REDACTED_GEMINI_KEY]')
    .replace(/AQ\.[0-9A-Za-z._-]{20,}/g, '[REDACTED_GEMINI_KEY]');
}

/**
 * Cloud Function: geminiProxy
 * Secure gateway for Google Gemini GenAI calls (dedicated to automated reporting).
 * Requires authenticated caller.
 */
exports.geminiProxy = onRequest({ region: 'us-central1', invoker: 'public', secrets: [GEMINI_API_KEY_SECRET] }, async (req, res) => {
  applyCorsHeaders(req, res, 'POST, OPTIONS', 'Content-Type, Authorization, X-Firebase-AppCheck');

  if (req.method === 'OPTIONS') {
    return res.status(204).send('');
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  // 1. Authenticate caller
  let decodedUser;
  try {
    decodedUser = await authenticateRequest(req);
  } catch (authErr) {
    return res.status(401).json({ error: authErr.message || 'Authentication required for reporting generation' });
  }

  // Optional / enforced Firebase App Check verification
  const appCheckToken = req.headers?.['x-firebase-appcheck'];
  if (process.env.ENFORCE_APP_CHECK === 'true' && !appCheckToken) {
    return res.status(401).json({ error: 'App Check token required.' });
  }
  if (appCheckToken && typeof admin.appCheck === 'function') {
    try {
      await admin.appCheck().verifyToken(String(appCheckToken));
    } catch {
      return res.status(401).json({ error: 'Invalid App Check token.' });
    }
  }

  if (!checkUserRateLimit(decodedUser.uid)) {
    return res.status(429).json({ error: 'Rate limit exceeded (max 60 requests/minute per user).' });
  }

  let geminiKey = '';
  try {
    geminiKey = getGeminiApiKey();
    if (!geminiKey) {
      return res.status(500).json({ error: 'Server configuration error: Gemini API key missing.' });
    }

    const rawBodyString = JSON.stringify(req.body || {});
    if (Buffer.byteLength(rawBodyString, 'utf8') > MAX_PROXY_BODY_BYTES) {
      return res.status(413).json({ error: 'Payload exceeds maximum allowed size (512 KB).' });
    }

    const {
      prompt,
      contents,
      model = 'gemini-3.8-flash',
      systemInstruction,
      generationConfig,
      tools,
      reportType
    } = req.body || {};

    const hasContents = Array.isArray(contents) && contents.length > 0;
    if (!prompt && !hasContents) {
      return res.status(400).json({ error: 'Prompt is required for reporting generation.' });
    }

    const safeModel = String(model || 'gemini-3.8-flash').trim();
    if (!/^gemini-[a-zA-Z0-9._-]+$/.test(safeModel) || !ALLOWED_GEMINI_MODELS.has(safeModel)) {
      return res.status(400).json({ error: 'Invalid or disallowed Gemini model identifier.' });
    }

    const safeGenerationConfig = sanitizeProxyGenerationConfig(generationConfig);
    const safeTools = sanitizeProxyTools(tools, decodedUser);

    console.log(`[geminiProxy] Generating report (${reportType || 'general'}) for user: ${decodedUser.uid}`);

    const normalizedSystemInstruction = systemInstruction
      ? (typeof systemInstruction === 'string' ? { parts: [{ text: systemInstruction }] } : systemInstruction)
      : undefined;

    const payload = {
      contents: hasContents ? contents : [{ parts: [{ text: prompt }] }],
      ...(normalizedSystemInstruction ? { systemInstruction: normalizedSystemInstruction } : {}),
      ...(safeGenerationConfig ? { generationConfig: safeGenerationConfig } : {}),
      ...(safeTools ? { tools: safeTools } : {})
    };

    const callUpstreamGemini = async (targetModel) => {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(targetModel)}:generateContent`;
      const fetchInit = {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': geminiKey
        },
        body: JSON.stringify(payload)
      };
      if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function') {
        fetchInit.signal = AbortSignal.timeout(45000);
      }
      const resUpstream = await fetch(endpoint, fetchInit);
      let parsedData;
      if (typeof resUpstream.text === 'function') {
        const rawText = await resUpstream.text();
        try {
          parsedData = rawText ? JSON.parse(rawText) : {};
        } catch {
          return {
            status: 502,
            data: {
              error: redactSecret(`Upstream Gemini returned non-JSON response (HTTP ${resUpstream.status})`, geminiKey)
            }
          };
        }
      } else {
        parsedData = await resUpstream.json();
      }
      return { status: resUpstream.status, data: parsedData };
    };

    let { status: upstreamStatus, data } = await callUpstreamGemini(safeModel);
    if (upstreamStatus === 404 && RETIRED_MODEL_FALLBACK_MAP[safeModel]) {
      const fallbackModel = RETIRED_MODEL_FALLBACK_MAP[safeModel];
      console.warn(`[geminiProxy] Upstream returned 404 for ${safeModel}; retrying with ${fallbackModel}`);
      ({ status: upstreamStatus, data } = await callUpstreamGemini(fallbackModel));
    }

    if (data?.error?.message) {
      data = {
        ...data,
        error: {
          ...data.error,
          message: redactSecret(data.error.message, geminiKey)
        }
      };
    }

    return res.status(upstreamStatus).json(data);
  } catch (err) {
    const safeMsg = redactSecret(err?.message || 'Internal server error', geminiKey);
    console.error('Error proxying Gemini API reporting request:', safeMsg);
    return res.status(500).json({ error: safeMsg });
  }
});

const ALLOWED_IMAGE_MODELS = new Set([
  'imagen-3.0-generate-002',
  'imagen-3.0-fast-generate-001',
  'gemini-2.5-flash-image-preview',
  'gemini-2.5-flash-image',
  'gemini-3.1-flash-image'
]);
const ALLOWED_IMAGE_ASPECT_RATIOS = new Set(['1:1', '16:9', '9:16', '4:3', '3:4']);

/**
 * Firebase Cloud Function: geminiImageProxy
 * Securely proxies authenticated concept art / token generation requests to Imagen 3
 * and Gemini image models without exposing server API keys to browser clients.
 */
exports.geminiImageProxy = onRequest({ region: 'us-central1', invoker: 'public', secrets: [GEMINI_API_KEY_SECRET] }, async (req, res) => {
  applyCorsHeaders(req, res, 'POST, OPTIONS', 'Content-Type, Authorization, X-Firebase-AppCheck');

  if (req.method === 'OPTIONS') {
    return res.status(204).send('');
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  let decodedUser;
  try {
    decodedUser = await authenticateRequest(req);
  } catch (authErr) {
    return res.status(401).json({ error: authErr.message || 'Authentication required for image generation' });
  }

  const appCheckToken = req.headers?.['x-firebase-appcheck'];
  if (process.env.ENFORCE_APP_CHECK === 'true' && !appCheckToken) {
    return res.status(401).json({ error: 'App Check token required.' });
  }
  if (appCheckToken && typeof admin.appCheck === 'function') {
    try {
      await admin.appCheck().verifyToken(String(appCheckToken));
    } catch {
      return res.status(401).json({ error: 'Invalid App Check token.' });
    }
  }

  if (!checkImageRateLimit(decodedUser.uid)) {
    return res.status(429).json({ error: 'Rate limit exceeded (max 10 image requests/minute per user).' });
  }

  let geminiKey = '';
  try {
    geminiKey = getGeminiApiKey();
    if (!geminiKey) {
      return res.status(500).json({ error: 'Server configuration error: Gemini API key missing.' });
    }

    const rawBodyString = JSON.stringify(req.body || {});
    if (Buffer.byteLength(rawBodyString, 'utf8') > MAX_PROXY_BODY_BYTES) {
      return res.status(413).json({ error: 'Payload exceeds maximum allowed size (512 KB).' });
    }

    const {
      prompt,
      model = 'imagen-3.0-generate-002',
      aspectRatio = '1:1'
    } = req.body || {};

    if (typeof prompt !== 'string' || prompt.trim().length === 0) {
      return res.status(400).json({ error: 'Prompt string is required for image generation.' });
    }
    if (prompt.length > 4000) {
      return res.status(400).json({ error: 'Prompt exceeds maximum length (4000 characters).' });
    }

    const safeModel = String(model || 'imagen-3.0-generate-002').trim();
    if (!ALLOWED_IMAGE_MODELS.has(safeModel)) {
      return res.status(400).json({ error: 'Invalid or disallowed image model identifier.' });
    }

    const safeAspectRatio = ALLOWED_IMAGE_ASPECT_RATIOS.has(aspectRatio) ? aspectRatio : '1:1';
    const isImagen = safeModel.startsWith('imagen-');
    const endpoint = isImagen
      ? `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(safeModel)}:predict`
      : `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(safeModel)}:generateContent`;

    const payload = isImagen
      ? {
          instances: [{ prompt: prompt.trim() }],
          parameters: { sampleCount: 1, aspectRatio: safeAspectRatio }
        }
      : {
          contents: [{ parts: [{ text: prompt.trim() }] }],
          generationConfig: {
            responseModalities: ['IMAGE', 'TEXT'],
            imageConfig: { aspectRatio: safeAspectRatio }
          }
        };

    const fetchInit = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': geminiKey
      },
      body: JSON.stringify(payload)
    };
    if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function') {
      fetchInit.signal = AbortSignal.timeout(45000);
    }

    const fetchResponse = await fetch(endpoint, fetchInit);
    let data;
    if (typeof fetchResponse.text === 'function') {
      const rawText = await fetchResponse.text();
      try {
        data = rawText ? JSON.parse(rawText) : {};
      } catch {
        return res.status(502).json({
          error: redactSecret(`Upstream Gemini Image returned non-JSON response (HTTP ${fetchResponse.status})`, geminiKey)
        });
      }
    } else {
      data = await fetchResponse.json();
    }

    if (fetchResponse.status >= 400) {
      const errMsg = redactSecret(data?.error?.message || `Upstream image error (HTTP ${fetchResponse.status})`, geminiKey);
      return res.status(fetchResponse.status).json({ error: errMsg });
    }

    let imageBase64 = '';
    let mimeType = 'image/png';
    if (isImagen) {
      const pred = Array.isArray(data?.predictions) ? data.predictions[0] : null;
      imageBase64 = String(pred?.bytesBase64Encoded || '');
      mimeType = String(pred?.mimeType || 'image/png');
    } else {
      const parts = data?.candidates?.[0]?.content?.parts || [];
      const inlinePart = Array.isArray(parts) ? parts.find((p) => p?.inlineData?.data) : null;
      if (inlinePart?.inlineData) {
        imageBase64 = String(inlinePart.inlineData.data || '');
        mimeType = String(inlinePart.inlineData.mimeType || 'image/png');
      }
    }

    if (!imageBase64) {
      return res.status(502).json({ error: 'Upstream image provider returned empty image data.' });
    }

    return res.status(200).json({
      mimeType,
      imageBase64,
      model: safeModel
    });
  } catch (err) {
    const safeMsg = redactSecret(err?.message || 'Internal server error', geminiKey);
    console.error('Error proxying Gemini Image API request:', safeMsg);
    return res.status(500).json({ error: safeMsg });
  }
});
