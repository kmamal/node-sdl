const Fs = require('node:fs')
const Path = require('node:path')

const dir = {}
dir.root = Path.join(__dirname, '../..')
dir.sdl = Path.join(dir.root, 'sdl')
dir.native = Path.join(dir.root, 'src/native')
dir.build = Path.join(dir.native, 'build')
dir.dist = Path.join(dir.root, 'dist')
dir.publish = Path.join(dir.root, 'publish')

const pkgPath = Path.join(dir.root, 'package.json')
const pkg = JSON.parse(Fs.readFileSync(pkgPath).toString())
const version = pkg.version
const isPrerelease = version.includes('-')
const [ , owner, repo ] = pkg.repository.url.match(/([^/:]+)\/([^/]+)\.git$/u)

const checkDeps = (names) => {
	for (const name of names) {
		try {
			require.resolve(name, { paths: [ dir.native ] })
		}
		catch {
			console.error(`Please add ${name} to your dependencies`)
			process.exit(1)
		}
	}
}

const isSet = (value) => ![ undefined, '', '0', 'false' ].includes(value)
const fromSource = isSet(process.env.NODE_SDL_FROM_SOURCE)
const systemSdl = isSet(process.env.NODE_SDL_SYSTEM)

const { platform, arch } = process
const targetArch = process.env.CROSS_COMPILE_ARCH || arch
const getAssetName = (p, a) => `sdl.node-v${version}-${p}-${a}.tar.gz`
const assetName = getAssetName(platform, targetArch)

const targets = [
	[ 'linux', 'x64' ],
	[ 'linux', 'arm64' ],
	[ 'darwin', 'x64' ],
	[ 'darwin', 'arm64' ],
	[ 'win32', 'x64' ],
	[ 'win32', 'arm64' ],
]

const sdl = pkg.config.sdl
sdl.assetName = `SDL-v${sdl.version}-${platform}-${targetArch}.tar.gz`

module.exports = {
	dir,
	checkDeps,
	isSet,
	fromSource,
	systemSdl,
	version,
	isPrerelease,
	owner,
	repo,
	platform,
	arch,
	targetArch,
	getAssetName,
	assetName,
	targets,
	pkg,
	sdl,
}
