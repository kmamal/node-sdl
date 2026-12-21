import C from './util/common.js'

if (C.fromSource) {
	await import('./build-from-source.mjs')
}
