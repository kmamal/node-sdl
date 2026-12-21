import C from './util/common.js'

C.checkDeps(C.systemSdl ? [ 'node-addon-api' ] : [ 'node-addon-api', 'modern-tar' ])

if (!C.systemSdl) {
	try {
		await import('./download-sdl.mjs')
	}
	catch (error) {
		console.log("failed to download sdl:", error.cause?.message ?? error.message)
		await import('./build-sdl.mjs')
	}
}

await import('./build.mjs')
