import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
import { syncCanonicalCompendium } from './scripts/syncMasterCanonicalCompendium.mjs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

function rulesCompendiumPlugin() {
  const rulesDir = path.resolve(__dirname, 'docs/game_rules')
  const seedFile = path.resolve(__dirname, 'src/data/compendiumSeed.json')

  return {
    name: 'vite-plugin-rules-compendium',
    buildStart() {
      // Ensure compendium is 100% synchronized on every dev server startup and build start
      try {
        syncCanonicalCompendium({ silent: true })
      } catch (err) {
        console.error('[rulesCompendiumPlugin] Build start sync error:', err)
      }
    },
    configureServer(server) {
      if (fs.existsSync(rulesDir)) {
        server.watcher.add(rulesDir)

        let debounceTimer = null
        const handleRuleChange = (action, filePath) => {
          if (!filePath.toLowerCase().endsWith('.md')) return
          clearTimeout(debounceTimer)
          debounceTimer = setTimeout(() => {
            try {
              console.log(`\n[rulesCompendiumPlugin] Detected rule change (${action}): ${path.basename(filePath)}. Syncing compendium...`)
              syncCanonicalCompendium({ silent: false })

              const mod = server.moduleGraph.getModuleById(seedFile)
              if (mod) {
                server.moduleGraph.invalidateModule(mod)
              }
              server.ws.send({ type: 'full-reload' })
            } catch (err) {
              console.error('[rulesCompendiumPlugin] Live update failed:', err)
            }
          }, 150)
        }

        server.watcher.on('add', p => {
          if (p.includes('game_rules')) handleRuleChange('add', p)
        })
        server.watcher.on('change', p => {
          if (p.includes('game_rules')) handleRuleChange('change', p)
        })
        server.watcher.on('unlink', p => {
          if (p.includes('game_rules')) handleRuleChange('unlink', p)
        })
      }
    }
  }
}

export default defineConfig(({ command, mode }) => {
  const isProdBuild = command === 'build' || mode === 'production'
  const env = loadEnv(mode, __dirname, '')
  if (command === 'build' && process.env.ALLOW_MISSING_FIREBASE_ENV !== '1') {
    const requiredFirebaseVars = [
      'VITE_FIREBASE_API_KEY',
      'VITE_FIREBASE_AUTH_DOMAIN',
      'VITE_FIREBASE_PROJECT_ID',
      'VITE_FIREBASE_STORAGE_BUCKET',
      'VITE_FIREBASE_MESSAGING_SENDER_ID',
      'VITE_FIREBASE_APP_ID',
    ]
    const missingFirebaseVars = requiredFirebaseVars.filter((key) => !String(env[key] || '').trim())
    if (missingFirebaseVars.length > 0) {
      throw new Error(
        `[Build Guard] Missing required Firebase environment variables: ${missingFirebaseVars.join(', ')}. ` +
        'Ensure .env exists (copy from .env.example) or set VITE_FIREBASE_* in the environment ' +
        '(or set ALLOW_MISSING_FIREBASE_ENV=1 to bypass for offline/mock builds).'
      )
    }
  }
  const resolvedGeminiKey = isProdBuild ? '' : (env.VITE_GEMINI_API_KEY || '')

  return {
    define: {
      'process.env': {},
      ...(isProdBuild
        ? {
            'import.meta.env.VITE_GEMINI_API_KEY': JSON.stringify('')
          }
        : (resolvedGeminiKey
          ? {
              'import.meta.env.VITE_GEMINI_API_KEY': JSON.stringify(resolvedGeminiKey)
            }
          : {})),
      // Security Hardening: Never bundle LiveKit HMAC secret into production client JS
      ...(isProdBuild
        ? {
            'import.meta.env.VITE_LIVEKIT_API_SECRET': JSON.stringify('')
          }
        : {})
    },
    server: {
      proxy: {
        '/getLiveKitToken': {
          target: env.VITE_FUNCTIONS_PROXY_TARGET || 'http://127.0.0.1:5001/tangent-rpg-dbm/us-central1',
          changeOrigin: true,
        },
        '/geminiProxy': {
          target: env.VITE_FUNCTIONS_PROXY_TARGET || 'http://127.0.0.1:5001/tangent-rpg-dbm/us-central1',
          changeOrigin: true,
        },
        '/geminiImageProxy': {
          target: env.VITE_FUNCTIONS_PROXY_TARGET || 'http://127.0.0.1:5001/tangent-rpg-dbm/us-central1',
          changeOrigin: true,
        },
      },
      watch: {
        ignored: [
          '**/docs/!(game_rules)/**',
          '**/src/data/omnicortex/compendium/**',
          '**/playwright-report/**',
          '**/test-results/**',
          '**/.git/**'
        ]
      }
    },
  build: {
    chunkSizeWarningLimit: 5000,
    rollupOptions: {
      output: {
        codeSplitting: {
          groups: [
            // Priority 35: React core (kept isolated from lower-priority vendor groups)
            { name: 'vendor-react', test: /node_modules[\\/](react|react-dom|react-router|react-router-dom)[\\/]/, priority: 35 },

            // Priority 30: Vendor libraries
            { name: 'vendor-firebase', test: /node_modules[\\/]@?firebase[\\/]/, priority: 30 },
            { name: 'vendor-pixi', test: /node_modules[\\/](pixi\.js|@pixi)[\\/]/, priority: 30 },
            { name: 'vendor-three', test: /node_modules[\\/]three[\\/]/, priority: 30 },
            { name: 'vendor-livekit', test: /node_modules[\\/]livekit-client[\\/]/, priority: 30 },
            { name: 'vendor-icons', test: /node_modules[\\/]lucide-react[\\/]/, priority: 30 },
            { name: 'vendor-yjs', test: /node_modules[\\/]yjs[\\/]/, priority: 30 },
            {
              name: 'vendor-markdown',
              test: /node_modules[\\/](react-markdown|remark-gfm|dompurify|micromark|mdast|unist|vfile|hast|property-information|space-separated-tokens|comma-separated-tokens|bail|trough)[\\/]/,
              priority: 30
            },
            { name: 'vendor-quill', test: /node_modules[\\/](react-quill-new|quill)[\\/]/, priority: 30 },

            // Priority 20: Pure static Omnicortex datasets
            { name: 'data-compendium-seed', test: /src[\\/]data[\\/]compendiumSeed\.json/, priority: 20 },
            { name: 'data-species-traits', test: /src[\\/]data[\\/]speciesTraitsData/, priority: 20 },
            { name: 'data-species-catalog', test: /src[\\/]data[\\/]speciesData/, priority: 20 },
            { name: 'data-features', test: /src[\\/]data[\\/]featuresData/, priority: 20 },
            { name: 'data-factions', test: /src[\\/]data[\\/]factionsData/, priority: 20 },
            { name: 'data-archetypes', test: /src[\\/]data[\\/]archetypesData/, priority: 20 },
            { name: 'data-invocations', test: /src[\\/]data[\\/]invocationsData/, priority: 20 },
            { name: 'data-pillars', test: /src[\\/]data[\\/](occupationsData|originsData)/, priority: 20 },
            { name: 'data-synthesis', test: /src[\\/]data[\\/]synthesisData/, priority: 20 },
            {
              name: 'data-equipment',
              test: /src[\\/]data[\\/](weaponryData|armoringData|augmentationsData|mechaData|gearData|architectureData|otherPropertyData)/,
              priority: 20
            },
            { name: 'data-skills', test: /src[\\/]data[\\/]skillsData/, priority: 20 },
            { name: 'data-supporting-catalogs', test: /src[\\/]data[\\/]supportingCatalogsData/, priority: 20 },
            // Exclude src/data/chunks/ (imports services/mapChunkCompilerService) and speciesSizeData (imports engines/tangentConstants)
            { name: 'data-omnicortex-misc', test: /src[\\/]data[\\/](?!chunks[\\/]|speciesSizeData)/, priority: 18 }
          ]
        }
      }
    }
  },
  plugins: [
    rulesCompendiumPlugin(),
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{ico,png,svg,jpg,jpeg,webp}'],
        maximumFileSizeToCacheInBytes: 10000000,
        navigateFallback: null,
        cleanupOutdatedCaches: true,
        skipWaiting: true,
        clientsClaim: true,
        runtimeCaching: [
          {
            urlPattern: ({ request, url }) =>
              request.mode === 'navigate' &&
              !/^\/(api\/|__|getLiveKitToken|geminiProxy|geminiImageProxy)/.test(url.pathname),
            handler: 'NetworkFirst',
            options: {
              cacheName: 'html-navigation-cache',
              networkTimeoutSeconds: 5,
              expiration: {
                maxEntries: 8,
                maxAgeSeconds: 60 * 60 * 24 * 7
              },
              cacheableResponse: {
                statuses: [200]
              }
            }
          },
          {
            urlPattern: /\/data\/compendium(?:Seed|_seed_v6)\.json$/i,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'compendium-seed-cache',
              expiration: {
                maxEntries: 4,
                maxAgeSeconds: 60 * 60 * 24 * 14
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          },
          {
            urlPattern: /^\/(api\/.*|getLiveKitToken|geminiProxy|geminiImageProxy)/i,
            handler: 'NetworkOnly'
          },
          {
            urlPattern: /^https:\/\/(identitytoolkit|securetoken)\.googleapis\.com\/.*/i,
            handler: 'NetworkOnly'
          },
          {
            urlPattern: /^https:\/\/firestore\.googleapis\.com\/.*/i,
            handler: 'NetworkOnly'
          },
          {
            urlPattern: /^https:\/\/([a-z0-9-]+\.)?(cloudfunctions\.net|run\.app)\/.*/i,
            handler: 'NetworkOnly'
          },
          {
            urlPattern: /^https:\/\/generativelanguage\.googleapis\.com\/.*/i,
            handler: 'NetworkOnly'
          },
          {
            urlPattern: /^https:\/\/firebasestorage\.googleapis\.com\/.*/i,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'firebase-storage-cache',
              expiration: {
                maxEntries: 200,
                maxAgeSeconds: 60 * 60 * 24 * 30 // 30 days
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          }
        ]
      },
      manifest: {
        name: 'Tangent SFF RPG',
        short_name: 'TangentRPG',
        description: 'Tangent Science Fantasy Roleplaying Game Suite',
        theme_color: '#0d1117',
        background_color: '#0d1117',
        display: 'standalone',
        icons: [
          {
            src: 'favicon.ico',
            sizes: '64x64 32x32 24x24 16x16',
            type: 'image/x-icon'
          },
          {
            src: 'favicon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable'
          }
        ]
      }
    })
  ]
  }
})
