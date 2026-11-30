import sdl from '@kmamal/sdl'
import decoders from '@kmamal/media-decoders'
import fs from 'node:fs'
import path from 'node:path'

const frequency = 48e3

const fileData = await fs.promises.readFile(path.join(import.meta.dirname, 'assets/audio.wav'))
const { channels, data } = await decoders.decodeAudioInterleaved(fileData, { sampleRate: frequency })

const playbackStream = sdl.audio.playback.openDevice(null, {
	channels,
	frequency,
	format: 'f32le',
})

playbackStream.putData(Buffer.from(data.buffer))
playbackStream.play()
