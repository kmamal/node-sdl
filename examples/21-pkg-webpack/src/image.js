import { decodeImage } from '@kmamal/image'
import fs from 'node:fs'

export const loadImage = async (filePath) => {
	const pngBuffer = await fs.promises.readFile(filePath)
	const { width, height, data } = await decodeImage(pngBuffer)
	return { width, height, data: Buffer.from(data.buffer, data.byteOffset, data.byteLength) }
}
