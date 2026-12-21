import { execSync } from 'node:child_process'

await import('./clean.mjs')

execSync('npm install', { stdio: 'inherit' })

process.env.NODE_SDL_WERROR = '1'
await import('./build-from-source.mjs')

await import('./upload-release.mjs')
