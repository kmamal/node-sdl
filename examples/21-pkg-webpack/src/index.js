import sdl from '@kmamal/sdl'
import path from 'node:path'
import { loadImage } from './image.js'

const imagePath = path.join(import.meta.dirname, '../assets/image.png')
const { width, height, data } = await loadImage(imagePath)

const window = sdl.video.createWindow({ width, height })
window.render(width, height, width * 4, 'rgba32', data)
