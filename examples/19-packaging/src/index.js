import sdl from '@kmamal/sdl'
import decoders from '@kmamal/media-decoders'
import { decodeImage } from '@kmamal/image'
import path from 'node:path'
import fs from 'node:fs'
import { setTimeout } from 'node:timers/promises'

const window = sdl.video.createWindow()
const { pixelWidth: width, pixelHeight: height } = window

const image = await decodeImage(await fs.promises.readFile(path.join(import.meta.dirname, '../assets/image.png')))
const imageData = Buffer.from(image.data.buffer, image.data.byteOffset, image.data.byteLength)

const file = await decoders.open(path.join(import.meta.dirname, '../assets/video.mp4'))
const track = file.tracks.find(({ type }) => type === 'video')
const reader = track.createReader({ format: 'rgba', width, height })

let playing = false
let running = false

const renderImage = () => {
	window.render(image.width, image.height, image.width * 4, 'rgba32', imageData, { scaling: 'linear' })
}

const play = async () => {
	running = true

	// Start the video from the beginning
	const segment = file.seek(0)
	const startTime = performance.now()

	while (playing && !window.destroyed) {
		const frame = await reader.read()
		if (!frame) {
			playing = false
			break
		}

		// Skip the frames that were decoded before the seek
		if (frame.segment === segment) {
			const delay = startTime + frame.timestamp * 1e3 - performance.now()
			if (delay > 0) { await setTimeout(delay) }

			if (playing && !window.destroyed) {
				const { buffer, byteOffset, byteLength } = frame.data
				window.render(width, height, width * 4, 'rgba32', Buffer.from(buffer, byteOffset, byteLength))
			}
		}

		reader.release(frame)
	}

	running = false

	// Render pause image
	if (!window.destroyed) { renderImage() }
}

window.on('mouseButtonUp', () => {
	playing = !playing
	if (playing && !running) { play() }
})

renderImage()
