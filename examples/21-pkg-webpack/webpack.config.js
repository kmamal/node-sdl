import path from 'node:path'

export default {
	mode: 'development',
	entry: './src/index.js',
	output: {
		path: path.join(import.meta.dirname, 'build'),
		filename: 'index.js',
	},
	target: 'node',
	externals: [
		({ request }, callback) => {
			if (request === '@kmamal/sdl' || request === 'sharp') {
				return callback(null, `commonjs ${request}`)
			}

			callback()
		},
	],
}
