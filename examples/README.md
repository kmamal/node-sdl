# Examples

These examples cover common use cases.
Someday they may also work as a tutorial when you read them in order.

## [0. Hello World](https://github.com/kmamal/node-sdl/tree/master/examples/00-hello-world)

Shows a window on the screen with the minimum necessary code.

## [1. FPS Counter](https://github.com/kmamal/node-sdl/tree/master/examples/01-fps-counter)

Counts how many times per second we can draw to the screen.
The "drawing" is trivial: every frame renders the same empty buffer.
Any extra work in the render loop lowers your frame rate.

## [2. Raw Drawing](https://github.com/kmamal/node-sdl/tree/master/examples/02-raw-drawing)

Fills a buffer with pixel data and draws it to the screen.
Whenever the window's size changes, we must resize and refill the buffer.
When the contents of the screen stay the same, we need no drawing at all.

## [3. Scaling](https://github.com/kmamal/node-sdl/tree/master/examples/03-scaling)

When the buffer's dimensions differ from the window's, the library scales the buffer, and may stretch it, to fit.
By default it samples the nearest neighbor, but an optional argument to `window.render()` changes that.
This example stretches a 4-pixel buffer over the entire window with linear filtering.

## [4. Aspect Ratio](https://github.com/kmamal/node-sdl/tree/master/examples/04-aspect-ratio)

When the buffer's dimensions differ from the window's, the library scales the buffer, and may stretch it, to fit.
That distorts the image's aspect ratio, which you usually don't want.
To prevent the distortion, we calculate the `dstRect` property and set it.
Because this example displays pixel art, we also scale only by integer multiples of the image's dimensions.
We work that out in pixels, and then convert the result to points, because `dstRect` is measured in points.

## [5. Canvas Drawing](https://github.com/kmamal/node-sdl/tree/master/examples/05-canvas-drawing)

Instead of filling the buffer by hand, we can use the [`@napi-rs/canvas`](https://www.npmjs.com/package/@napi-rs/canvas) library, which fills it through the familiar Canvas API.
Look at the pixel format that the canvas library's buffer uses.

## [6. (Indirect) WebGL Drawing](https://github.com/kmamal/node-sdl/tree/master/examples/06-indirect-webgl-drawing)

You probably wouldn't use this approach in a real application, but it shows why we needed [`@kmamal/gl`](https://github.com/kmamal/headless-gl#readme).
Here `@kmamal/gl` creates a headless context, as the base [`gl`](https://github.com/stackgl/headless-gl#readme) library does, and fills a buffer with data.
The idea matches the previous example, but it uses the 3D WebGL API instead of the 2D Canvas API.

This approach has two problems:

1. The buffer arrives upside down.
The `readPixels` function copies a rectangle of pixels, but it measures from the lower left corner ("cartesian coordinates") instead of the more familiar upper left corner ("screen coordinates").
This is a minor annoyance, because you can arrange your drawing code to compensate, as this example does.
1. The data makes a wasteful round trip.
You send it to the GPU, read the result back into memory, and then send it to the GPU again for display.

Note also that we had to set `accelerated: false` for the window, because the headless context interferes with the window when SDL renders it with OpenGL.

## [7. (Direct) WebGL Drawing](https://github.com/kmamal/node-sdl/tree/master/examples/07-webgl-drawing)

This example repeats the previous one with the [`@kmamal/gl`](https://github.com/kmamal/headless-gl#readme) library.
The call to `render` is gone, and `gl.swap()` replaces it.
The window is double-buffered, so we must call `gl.swap()` twice when the window is resized.

## [8. WebGL+regl](https://github.com/kmamal/node-sdl/tree/master/examples/08-webgl-regl)

Uses the popular [`regl`](https://www.npmjs.com/package/regl) library to simplify the WebGL code.

## [9. Decoding video/images](https://github.com/kmamal/node-sdl/tree/master/examples/09-decode-video)

You can load static assets into your application in many ways.
This example decodes a video with [`@kmamal/media-decoders`](https://github.com/kmamal/media-decoders#readme), which uses FFmpeg, and an image with [`@kmamal/image`](https://github.com/kmamal/image#readme), and renders the raw pixels to the screen.
Each play starts with a seek, and the frames carry the number of the segment that they belong to, so frames that were decoded before the seek can be skipped.

## [10. Joystick monitor](https://github.com/kmamal/node-sdl/tree/master/examples/10-joystick)

Opens all connected joystick devices and monitors their state.

## [11. Gamepad monitor](https://github.com/kmamal/node-sdl/tree/master/examples/11-gamepad)

Opens all connected gamepad devices and monitors their state.

## [12. Sine wave](https://github.com/kmamal/node-sdl/tree/master/examples/12-sine-wave)

Plays a 440Hz sine wave for 3 seconds.

## [13. Mic Waveform](https://github.com/kmamal/node-sdl/tree/master/examples/13-mic-waveform)

Listens to the mic and plots the volume of the recorded audio on the screen.
We lowered the `buffered` option so that the hardware delivers audio samples more often and with smaller delays.

## [14. Echo effect](https://github.com/kmamal/node-sdl/tree/master/examples/14-echo)

Listens to the mic and plays back the recording with an echo effect.
Wear headphones for this one, or you will create a feedback loop.

## [15. Decoding audio](https://github.com/kmamal/node-sdl/tree/master/examples/15-decode-audio)

This example repeats example 9 with audio files.
We again use [`@kmamal/media-decoders`](https://github.com/kmamal/media-decoders#readme), this time its `decodeAudioInterleaved()` function, to decode a .wav file into raw PCM samples.
It returns all the channels interleaved in a single array, which is the layout that playback expects.

## [16. Audio rendering thread](https://github.com/kmamal/node-sdl/tree/master/examples/16-audio-thread)

Worker threads can import `@kmamal/sdl` and open audio streams just like the main thread, as long as the main thread imports it too.
This example renders a sine wave in a worker and queues it on a playback stream opened by the worker itself, so the main thread stays free for input and drawing.

## [17. Changing audio driver dynamically](https://github.com/kmamal/node-sdl/tree/master/examples/17-audio-driver)
SDL initializes automatically when you import `@kmamal/sdl`, and after that you can't change the audio or video driver.
To change drivers, you must restart the process with different values for the `SDL_VIDEO_DRIVER` and `SDL_AUDIO_DRIVER` environment variables.
This example shows how to build an audio player that changes audio drivers without closing its main window.
It keeps the audio playback in a child process, separate from the main window.

## [18. Clipboard mutator](https://github.com/kmamal/node-sdl/tree/master/examples/18-clipboard-mutator)

Applies random changes to whatever text has been copied to the clipboard.

## [19. Packaging to a ZIP](https://github.com/kmamal/node-sdl/tree/master/examples/19-packaging)

Eventually you will want to make your application available for download.
You could publish an npm package, but then your users must already know Node.js.
The traditional alternative is to put all your dependencies in a `.zip` file and distribute that.
This example shows how to set up a project for that purpose.
It uses [`@kmamal/packager`](https://github.com/kmamal/packager#readme), but other packagers should work as well.
A [GitHub workflow file](https://github.com/kmamal/node-sdl/tree/master/examples/19-packaging/.github/workflows/build.yml) also builds and bundles the project for all supported platforms.

## [20. Packaging using PKG](https://github.com/kmamal/node-sdl/tree/master/examples/20-pkg)

This example packages the application with [`@yao-pkg/pkg`](https://www.npmjs.com/package/@yao-pkg/pkg), a fork of the original [`vercel/pkg`](https://github.com/vercel/pkg).
Because `pkg` does not yet support ES modules, we use the older CommonJS modules.
`@kmamal/sdl` picks its platform package at runtime, so `pkg` can't find it on its own, and the `pkg` config lists the `@kmamal/sdl-*` packages as assets.
`pkg` extracts the addon and the SDL library at startup, so nothing has to be shipped next to the executable.
`@kmamal/image` decodes images with `sharp`, which loads its native code from the `@img` packages, so the `pkg` config includes them as assets.
The image is read into a buffer before `decodeImage()` decodes it, because `sharp` can't read files from inside the executable.

## [21. Packaging using PKG and Webpack](https://github.com/kmamal/node-sdl/tree/master/examples/21-pkg-webpack)

To use ES modules in our code, we must first transform the code before we pass it to `pkg`.
This example resembles the previous one, except that we first run webpack to bundle the project into the `build` folder, and then run `pkg` on that folder.
The build folder needs its own `package.json` file.
webpack can't bundle native addons, so the webpack config leaves `@kmamal/sdl` and `sharp` (which `@kmamal/image` uses) as externals, and `pkg` picks them up from `node_modules`.
`@kmamal/sdl` picks its platform package at runtime, so `pkg` can't find it on its own, and the generated config lists the `@kmamal/sdl-*` packages as assets.


// TODO: more
