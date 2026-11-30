const sdl = require('@kmamal/sdl')
const { decodeImage } = require('@kmamal/image')
const path = require('path')
const fs = require('fs')

const pngBuffer = fs.readFileSync(path.join(__dirname, '../assets/image.png'))

decodeImage(pngBuffer)
	.then(({ width, height, data }) => {
		const window = sdl.video.createWindow({ width, height })
		window.render(width, height, width * 4, 'rgba32', Buffer.from(data.buffer, data.byteOffset, data.byteLength))
	})
