import Fs from 'node:fs'
import Path from 'node:path'
import Zlib from 'node:zlib'
import Stream from 'node:stream'
import { execSync } from 'node:child_process'
import C from './util/common.js'
import { unpackTar } from 'modern-tar/fs'

const npmArgs = process.argv.slice(2).join(' ')
const tag = C.isPrerelease ? '--tag next' : ''

await Fs.promises.rm(C.dir.publish, { recursive: true }).catch(() => {})

const dirs = await Promise.all(C.targets.map(async ([ platform, arch ]) => {
	const target = `${platform}-${arch}`
	const name = `${C.pkg.name}-${target}`
	const dir = Path.join(C.dir.publish, target)

	const url = `https://github.com/${C.owner}/${C.repo}/releases/download/v${C.version}/${C.getAssetName(platform, arch)}`
	console.log("fetch", url)
	const response = await fetch(url)
	if (!response.ok) { throw new Error(`bad status code ${response.status} for ${url}`) }

	await Fs.promises.mkdir(dir, { recursive: true })
	await Stream.promises.pipeline(
		Stream.Readable.fromWeb(response.body),
		Zlib.createGunzip(),
		unpackTar(dir),
	)

	const files = await Fs.promises.readdir(dir)
	for (const file of files) {
		const stat = await Fs.promises.lstat(Path.join(dir, file))
		if (stat.isSymbolicLink()) { throw new Error(`${target} asset contains the symlink ${file}, which npm would drop`) }
	}
	const pkg = {
		name,
		version: C.version,
		description: `Prebuilt binaries of ${C.pkg.name} for ${target}`,
		license: 'MIT AND Zlib',
		repository: C.pkg.repository,
		os: [ platform ],
		cpu: [ arch ],
		...platform === 'linux' ? { libc: [ 'glibc' ] } : {},
		main: 'sdl.node',
		files,
	}
	await Fs.promises.writeFile(Path.join(dir, 'package.json'), `${JSON.stringify(pkg, null, 2)}\n`)
	return { name, dir }
}))

for (const { name, dir } of dirs) {
	let published = ''
	try {
		published = execSync(`npm view ${name}@${C.version} version`, { encoding: 'utf8', stdio: [ 'ignore', 'pipe', 'ignore' ] }).trim()
	}
	catch {}
	if (published === C.version) {
		console.log("already published", name, C.version)
		continue
	}

	console.log("publish", name, C.version)
	execSync(`npm publish --access public ${tag} ${npmArgs}`, { cwd: dir, stdio: 'inherit' })
}
