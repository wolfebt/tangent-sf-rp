import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, act, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import * as Y from 'yjs';

const mockPublishData = vi.fn();
const mockConnect = vi.fn();
const mockDisconnect = vi.fn();
const mockSetMicrophoneEnabled = vi.fn();
const mockGetTrackPublication = vi.fn();
const mockRoomInstances: any[] = [];
const mockGenerateLiveKitToken = vi.fn();

vi.mock('livekit-client', () => {
  class MockRoom {
    state = 'disconnected';
    canPlaybackAudio = true;
    remoteParticipants = new Map();
    listeners = new Map<string, Set<Function>>();
    localParticipant = {
      identity: 'user-1',
      publishData: (...args: any[]) => mockPublishData(...args),
      setMicrophoneEnabled: (...args: any[]) => mockSetMicrophoneEnabled(...args),
      getTrackPublication: (...args: any[]) => mockGetTrackPublication(...args),
      audioTrackPublications: new Map()
    };

    static getLocalDevices = vi.fn(async () => []);

    constructor() {
      mockRoomInstances.push(this);
    }

    on(event: string, fn: Function) {
      if (!this.listeners.has(event)) this.listeners.set(event, new Set());
      this.listeners.get(event)!.add(fn);
      return this;
    }

    off(event: string, fn: Function) {
      this.listeners.get(event)?.delete(fn);
      return this;
    }

    async connect(url: string, token: string) {
      await mockConnect(url, token);
      this.state = 'connected';
    }

    disconnect() {
      this.state = 'disconnected';
      mockDisconnect();
    }
  }

  return {
    Room: MockRoom,
    RoomEvent: {
      DataReceived: 'DataReceived',
      Connected: 'Connected',
      Disconnected: 'Disconnected',
      ParticipantConnected: 'ParticipantConnected',
      ParticipantDisconnected: 'ParticipantDisconnected',
      TrackSubscribed: 'TrackSubscribed',
      TrackUnsubscribed: 'TrackUnsubscribed',
      ActiveSpeakersChanged: 'ActiveSpeakersChanged',
      AudioPlaybackStatusChanged: 'AudioPlaybackStatusChanged',
      Reconnecting: 'Reconnecting',
      Reconnected: 'Reconnected',
      ConnectionQualityChanged: 'ConnectionQualityChanged',
      MediaDevicesError: 'MediaDevicesError',
      TrackMuted: 'TrackMuted',
      TrackUnmuted: 'TrackUnmuted'
    },
    DataPacket_Kind: {
      RELIABLE: 0,
      LOSSY: 1
    },
    Track: {
      Kind: { Audio: 'audio' },
      Source: { Microphone: 'microphone' }
    }
  };
});

vi.mock('../../services/livekitTokenService', () => ({
  generateLiveKitToken: (...args: any[]) => mockGenerateLiveKitToken(...args),
  getLiveKitServerUrl: () => 'wss://mock-livekit.tangent.test',
  isLiveKitConfigured: () => true
}));

vi.mock('../../services/audioService', () => ({
  AudioService: {
    playTerminalBeep: vi.fn()
  }
}));

vi.mock('../AuthContext', () => ({
  useAuth: () => ({
    currentUser: { uid: 'user-1', displayName: 'Tester' },
    userHandle: 'tester'
  })
}));

vi.mock('../folio/FolioIdentityContext', () => ({
  useFolioIdentity: () => ({
    activePersona: { id: 'p-1', name: 'Nyx', species: 'Human', role: 'Ghost' }
  })
}));

import { YjsProviderBridge } from '../../engine/network/YjsProviderBridge';
import { VoiceChatProvider, useVoiceChat } from '../VoiceChatContext';

describe('YjsProviderBridge Whisper Authorization & VoiceChatContext Lifecycle', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockRoomInstances.length = 0;
    mockConnect.mockResolvedValue(undefined);
    mockSetMicrophoneEnabled.mockResolvedValue(undefined);
    mockGetTrackPublication.mockReturnValue(null);
    mockGenerateLiveKitToken.mockResolvedValue('mock.jwt.token');
  });

  afterEach(() => {
    cleanup();
  });

  it('routes whispers ONLY to server-verified GM/Architect peers and blocks broadcast leaks', () => {
    const remoteParticipants = new Map<string, any>([
      ['spoof-player', { identity: 'spoof-player', metadata: JSON.stringify({ role: 'GM', personaRole: 'admin' }) }],
      ['verified-gm', { identity: 'verified-gm', metadata: JSON.stringify({ isGm: true, serverRole: 'architect' }) }]
    ]);

    const fakeRoom: any = {
      state: 'connected',
      localParticipant: { publishData: mockPublishData },
      remoteParticipants,
      on: vi.fn(),
      off: vi.fn()
    };

    const doc = new Y.Doc();
    const bridge = new YjsProviderBridge(fakeRoom, doc);

    const sent = bridge.sendWhisper({ id: 'w1', body: 'secret roll' });
    expect(sent).toBe(true);
    expect(mockPublishData).toHaveBeenCalledTimes(1);
    const [, options] = mockPublishData.mock.calls[0];
    expect(options.destinationIdentities).toEqual(['verified-gm']);
    expect(options.reliable).toBe(true);

    // Without any verified GM peer in room, sendWhisper must drop packet and NOT broadcast
    mockPublishData.mockClear();
    remoteParticipants.delete('verified-gm');
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const sentWithoutGm = bridge.sendWhisper({ id: 'w2', body: 'secret roll 2' });
    expect(sentWithoutGm).toBe(false);
    expect(mockPublishData).not.toHaveBeenCalled();
    warnSpy.mockRestore();
    bridge.disconnect();
    doc.destroy();
  });

  it('connects in listen-only mode without leaking room when microphone access is denied', async () => {
    const micErr = Object.assign(new Error('Permission denied'), { name: 'NotAllowedError' });
    mockSetMicrophoneEnabled.mockRejectedValueOnce(micErr);

    let voiceCtx: any = null;
    const Probe = () => {
      voiceCtx = useVoiceChat();
      return null;
    };

    render(
      <VoiceChatProvider>
        <Probe />
      </VoiceChatProvider>
    );

    let ok = false;
    await act(async () => {
      ok = await voiceCtx.connectToVoiceRoom('tangent_freq_public_general', '#general-holonet');
    });

    expect(ok).toBe(true);
    expect(voiceCtx.isConnected).toBe(true);
    expect(voiceCtx.isMuted).toBe(true);
    expect(voiceCtx.micUnavailable).toBe(true);
    expect(mockDisconnect).not.toHaveBeenCalled();
  });

  it('surfaces connectionError when LiveKit token generation fails', async () => {
    mockGenerateLiveKitToken.mockRejectedValueOnce(new Error('Forbidden: Not a member'));

    let voiceCtx: any = null;
    const Probe = () => {
      voiceCtx = useVoiceChat();
      return null;
    };

    render(
      <VoiceChatProvider>
        <Probe />
      </VoiceChatProvider>
    );

    let ok = true;
    await act(async () => {
      ok = await voiceCtx.connectToVoiceRoom('tangent_freq_group_chan_secret', 'Secret');
    });

    expect(ok).toBe(false);
    expect(voiceCtx.isConnected).toBe(false);
    expect(voiceCtx.connectionError).toContain('Forbidden: Not a member');
  });

  it('ignores Ctrl+V for Push-To-Talk and releases PTT on window blur', async () => {
    let voiceCtx: any = null;
    const Probe = () => {
      voiceCtx = useVoiceChat();
      return null;
    };

    render(
      <VoiceChatProvider>
        <Probe />
      </VoiceChatProvider>
    );

    await act(async () => {
      await voiceCtx.connectToVoiceRoom('tangent_freq_public_general', '#general-holonet');
      voiceCtx.setIsPushToTalk(true);
    });

    mockSetMicrophoneEnabled.mockClear();

    // Ctrl+V should NOT trigger PTT
    await act(async () => {
      window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyV', ctrlKey: true }));
    });
    expect(voiceCtx.isPttPressed).toBe(false);

    // Plain V should activate PTT
    await act(async () => {
      window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyV' }));
    });
    expect(voiceCtx.isPttPressed).toBe(true);
    expect(voiceCtx.isMuted).toBe(false);

    // Window blur must release PTT and mute mic
    await act(async () => {
      window.dispatchEvent(new Event('blur'));
    });
    expect(voiceCtx.isPttPressed).toBe(false);
    expect(voiceCtx.isMuted).toBe(true);
  });
});
