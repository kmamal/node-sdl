import Fs from 'node:fs'
import Path from 'node:path'
import { execSync } from 'node:child_process'
import C from './util/common.js'

C.checkDeps([ 'node-addon-api' ])

await Promise.all([
	C.dir.build,
	C.dir.dist,
	C.dir.publish,
].map(async (dir) => {
	await Fs.promises.rm(dir, { recursive: true }).catch(() => {})
}))

let SDL_INC = Path.join(C.dir.sdl, 'include')
let SDL_LIB = Path.join(C.dir.sdl, 'lib')
if (!C.systemSdl && !Fs.existsSync(SDL_INC)) {
	console.error("SDL not found in", C.dir.sdl, "- run `npm run download-sdl` first, or set NODE_SDL_SYSTEM=1")
	process.exit(1)
}
if (C.systemSdl) {
	const pkgConfig = process.env.PKG_CONFIG || 'pkg-config'
	const query = (variable) => execSync(`${pkgConfig} --variable=${variable} sdl3`, { encoding: 'utf8' }).trim()
	SDL_INC = process.env.SDL_INC || query('includedir')
	SDL_LIB = process.env.SDL_LIB || query('libdir')
	console.log("system sdl in", SDL_INC, SDL_LIB)
}

console.log("build in", C.dir.build)

const werror = C.isSet(process.env.NODE_SDL_WERROR ?? '0') ? 1 : 0

let archFlag = ''
if (process.env.CROSS_COMPILE_ARCH) {
	archFlag = `--arch ${process.env.CROSS_COMPILE_ARCH}`
}

process.chdir(C.dir.root)
execSync(`npx -y node-gyp rebuild --directory="${C.dir.native}" ${archFlag} -j max --verbose -- -Dwerror=${werror}`, {
	stdio: 'inherit',
	env: {
		...process.env,
		SDL_INC,
		SDL_LIB,
	},
})

console.log("install to", C.dir.dist)
await Fs.promises.rm(C.dir.dist, { recursive: true }).catch(() => {})
await Fs.promises.mkdir(C.dir.dist, { recursive: true })
await Promise.all([
	Fs.promises.cp(
		Path.join(C.dir.build, 'Release/sdl.node'),
		Path.join(C.dir.dist, 'sdl.node'),
	),
	...C.systemSdl ? [] : [
		(async () => {
			const pattern = {
				linux: /^libSDL3\.so\.\d+$/u,
				darwin: /^libSDL3\.\d+\.dylib$/u,
				win32: /^SDL3\.dll$/u,
			}[C.platform] ?? /^libSDL3\.so\.\d+$/u
			const libs = (await Fs.promises.readdir(SDL_LIB)).filter((name) => pattern.test(name))
			if (libs.length === 0) { throw new Error(`no SDL library in ${SDL_LIB}`) }
			await Promise.all(libs.map(async (name) => {
				await Fs.promises.copyFile(
					Path.join(SDL_LIB, name),
					Path.join(C.dir.dist, name),
				)
			}))
		})(),
		// Include SDL's license
		Fs.promises.cp(
			Path.join(C.dir.sdl, 'LICENSE.txt'),
			Path.join(C.dir.dist, 'LICENSE.SDL.txt'),
		),
	],
])

// Strip binaries on linux
if (C.platform === 'linux') {
	execSync(`strip -s "${Path.join(C.dir.dist, 'sdl.node')}"`)
}

if (!C.systemSdl && C.platform !== 'win32') {
	const addon = Path.join(C.dir.dist, 'sdl.node')
	const deps = C.platform === 'darwin'
		? execSync(`otool -L "${addon}"`, { encoding: 'utf8' })
		: execSync(`readelf -d "${addon}"`, { encoding: 'utf8' })
	const libs = (await Fs.promises.readdir(C.dir.dist)).filter((name) => name.startsWith('libSDL3'))
	for (const name of libs) {
		if (!deps.includes(name)) { throw new Error(`sdl.node does not link to ${name}:\n${deps}`) }
	}
}
