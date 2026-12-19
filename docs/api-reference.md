# API Reference

## Contents

- [sdl](#sdl)
  - [sdl.info](#sdlinfo)
  - [Event emitters](#event-emitters)
- [sdl.video](#sdlvideo)
  - [Image data](#image-data)
  - [High-DPI](#high-dpi)
  - [Pixel formats](#pixel-formats)
  - [Event: 'displayAdd'](#event-displayadd)
  - [Event: 'displayRemove'](#event-displayremove)
  - [Event: 'displayOrient'](#event-displayorient)
  - [Event: 'displayMove'](#event-displaymove)
  - [Event: 'displayScaleChange'](#event-displayscalechange)
  - [Event: 'displayModeChange'](#event-displaymodechange)
  - [Event: 'displayUsableChange'](#event-displayusablechange)
  - [sdl.video.convert(srcSpec, srcData, dstSpec[, dstData])](#sdlvideoconvertsrcspec-srcdata-dstspec-dstdata)
  - [sdl.video.bytesPerPixel(format)](#sdlvideobytesperpixelformat)
  - [sdl.video.isYuv(format)](#sdlvideoisyuvformat)
  - [sdl.video.isPlanarYuv(format)](#sdlvideoisplanaryuvformat)
  - [sdl.video.minStride(format, width)](#sdlvideominstrideformat-width)
  - [sdl.video.minBufferSize(format, stride, height)](#sdlvideominbuffersizeformat-stride-height)
  - [sdl.video.isAvailable()](#sdlvideoisavailable)
  - [sdl.video.drivers](#sdlvideodrivers)
  - [sdl.video.displays](#sdlvideodisplays)
  - [sdl.video.windows](#sdlvideowindows)
  - [sdl.video.focused](#sdlvideofocused)
  - [sdl.video.hovered](#sdlvideohovered)
  - [sdl.video.createWindow([options])](#sdlvideocreatewindowoptions)
  - [class Window](#class-window)
    - [Event: 'show'](#event-show)
    - [Event: 'hide'](#event-hide)
    - [Event: 'expose'](#event-expose)
    - [Event: 'minimize'](#event-minimize)
    - [Event: 'maximize'](#event-maximize)
    - [Event: 'restore'](#event-restore)
    - [Event: 'enterFullscreen'](#event-enterfullscreen)
    - [Event: 'leaveFullscreen'](#event-leavefullscreen)
    - [Event: 'move'](#event-move)
    - [Event: 'resize'](#event-resize)
    - [Event: 'displayChange'](#event-displaychange)
    - [Event: 'focus'](#event-focus)
    - [Event: 'blur'](#event-blur)
    - [Event: 'hover'](#event-hover)
    - [Event: 'leave'](#event-leave)
    - [Event: 'beforeClose'](#event-beforeclose)
    - [Event: 'close'](#event-close)
    - [Event: 'keyDown'](#event-keydown)
    - [Event: 'keyUp'](#event-keyup)
    - [Event: 'textInput'](#event-textinput)
    - [Event: 'mouseButtonDown'](#event-mousebuttondown)
    - [Event: 'mouseButtonUp'](#event-mousebuttonup)
    - [Event: 'mouseMove'](#event-mousemove)
    - [Event: 'mouseWheel'](#event-mousewheel)
    - [Event: 'fingerDown'](#event-fingerdown)
    - [Event: 'fingerUp'](#event-fingerup)
    - [Event: 'fingerMove'](#event-fingermove)
    - [Event: 'fingerCancel'](#event-fingercancel)
    - [Event: 'dropBegin'](#event-dropbegin)
    - [Event: 'dropText'](#event-droptext)
    - [Event: 'dropFile'](#event-dropfile)
    - [Event: 'dropComplete'](#event-dropcomplete)
    - [window.id](#windowid)
    - [window.title](#windowtitle)
    - [window.setTitle(title)](#windowsettitletitle)
    - [window.x](#windowx)
    - [window.y](#windowy)
    - [window.setPosition(x, y)](#windowsetpositionx-y)
    - [window.width](#windowwidth)
    - [window.height](#windowheight)
    - [window.pixelWidth](#windowpixelwidth)
    - [window.pixelHeight](#windowpixelheight)
    - [window.setSize(width, height)](#windowsetsizewidth-height)
    - [window.setSizeInPixels(pixelWidth, pixelHeight)](#windowsetsizeinpixelspixelwidth-pixelheight)
    - [window.display](#windowdisplay)
    - [window.visible](#windowvisible)
    - [window.show([show])](#windowshowshow)
    - [window.hide()](#windowhide)
    - [window.fullscreen](#windowfullscreen)
    - [window.setFullscreen(fullscreen)](#windowsetfullscreenfullscreen)
    - [window.fullscreenMode](#windowfullscreenmode)
    - [window.setFullscreenMode(mode)](#windowsetfullscreenmodemode)
    - [window.resizable](#windowresizable)
    - [window.setResizable(resizable)](#windowsetresizableresizable)
    - [window.borderless](#windowborderless)
    - [window.setBorderless(borderless)](#windowsetborderlessborderless)
    - [window.alwaysOnTop](#windowalwaysontop)
    - [window.utility](#windowutility)
    - [window.parent](#windowparent)
    - [window.setParent(parent)](#windowsetparentparent)
    - [window.accelerated](#windowaccelerated)
    - [window.setAccelerated(accelerated)](#windowsetacceleratedaccelerated)
    - [window.vsync](#windowvsync)
    - [window.setVsync(vsync)](#windowsetvsyncvsync)
    - [window.opengl](#windowopengl)
    - [window.webgpu](#windowwebgpu)
    - [window.native](#windownative)
    - [window.maximized](#windowmaximized)
    - [window.maximize()](#windowmaximize)
    - [window.minimized](#windowminimized)
    - [window.minimize()](#windowminimize)
    - [window.restore()](#windowrestore)
    - [window.focused](#windowfocused)
    - [window.focus()](#windowfocus)
    - [window.hovered](#windowhovered)
    - [window.mouseCaptured](#windowmousecaptured)
    - [window.relativeMouseMode](#windowrelativemousemode)
    - [window.setRelativeMouseMode([relative])](#windowsetrelativemousemoderelative)
    - [window.unsetRelativeMouseMode()](#windowunsetrelativemousemode)
    - [window.setHitTest(hitTest)](#windowsethittesthittest)
    - [window.unsetHitTest()](#windowunsethittest)
    - [window.render(width, height, stride, format, buffer[, options])](#windowrenderwidth-height-stride-format-buffer-options)
    - [window.setIcon(width, height, stride, format, buffer)](#windowseticonwidth-height-stride-format-buffer)
    - [window.flash([untilFocused])](#windowflashuntilfocused)
    - [window.stopFlashing()](#windowstopflashing)
    - [window.destroyed](#windowdestroyed)
    - [window.destroy()](#windowdestroy)
    - [window.destroyGently()](#windowdestroygently)
- [sdl.keyboard](#sdlkeyboard)
  - [Virtual keys](#virtual-keys)
  - [Enum: SCANCODE](#enum-scancode)
  - [Event: 'keymapChange'](#event-keymapchange)
  - [sdl.keyboard.isAvailable()](#sdlkeyboardisavailable)
  - [sdl.keyboard.getKey(scancode)](#sdlkeyboardgetkeyscancode)
  - [sdl.keyboard.getScancode(key)](#sdlkeyboardgetscancodekey)
  - [sdl.keyboard.getState()](#sdlkeyboardgetstate)
- [sdl.mouse](#sdlmouse)
  - [Enum: BUTTON](#enum-button)
  - [sdl.mouse.isAvailable()](#sdlmouseisavailable)
  - [sdl.mouse.getButton(button)](#sdlmousegetbuttonbutton)
  - [sdl.mouse.position](#sdlmouseposition)
  - [sdl.mouse.setPosition(x, y)](#sdlmousesetpositionx-y)
  - [sdl.mouse.setCursor(cursor)](#sdlmousesetcursorcursor)
  - [sdl.mouse.resetCursor()](#sdlmouseresetcursor)
  - [sdl.mouse.setCursorImage(width, height, stride, format, buffer, x, y)](#sdlmousesetcursorimagewidth-height-stride-format-buffer-x-y)
  - [sdl.mouse.showCursor([show])](#sdlmouseshowcursorshow)
  - [sdl.mouse.hideCursor()](#sdlmousehidecursor)
  - [sdl.mouse.redrawCursor()](#sdlmouseredrawcursor)
  - [sdl.mouse.captured](#sdlmousecaptured)
  - [sdl.mouse.capture([capture])](#sdlmousecapturecapture)
  - [sdl.mouse.uncapture()](#sdlmouseuncapture)
- [sdl.touch](#sdltouch)
  - [sdl.touch.isAvailable()](#sdltouchisavailable)
  - [sdl.touch.devices](#sdltouchdevices)
- [sdl.joystick](#sdljoystick)
  - [Hat positions](#hat-positions)
  - [Event: 'deviceAdd'](#joystick-event-deviceadd)
  - [Event: 'deviceRemove'](#joystick-event-deviceremove)
  - [sdl.joystick.isAvailable()](#sdljoystickisavailable)
  - [sdl.joystick.devices](#sdljoystickdevices)
  - [sdl.joystick.openDevice(device)](#sdljoystickopendevicedevice)
  - [class JoystickInstance](#class-joystickinstance)
    - [Event: 'axisMotion'](#joystick-instance-event-axismotion)
    - [Event: 'ballMotion'](#event-ballmotion)
    - [Event: 'buttonDown'](#joystick-instance-event-buttondown)
    - [Event: 'buttonUp'](#joystick-instance-event-buttonup)
    - [Event: 'hatMotion'](#event-hatmotion)
    - [Event: 'powerUpdate'](#joystick-instance-event-power-update)
    - [Event: 'close'](#joystick-instance-event-close)
    - [joystickInstance.device](#joystickinstancedevice)
    - [joystickInstance.firmwareVersion](#joystickinstancefirmwareversion)
    - [joystickInstance.serialNumber](#joystickinstanceserialnumber)
    - [joystickInstance.axes](#joystickinstanceaxes)
    - [joystickInstance.balls](#joystickinstanceballs)
    - [joystickInstance.buttons](#joystickinstancebuttons)
    - [joystickInstance.hats](#joystickinstancehats)
    - [joystickInstance.power](#joystickinstancepower)
    - [joystickInstance.setPlayer(player)](#joystickinstancesetplayerplayer)
    - [joystickInstance.resetPlayer()](#joystickinstanceresetplayer)
    - [joystickInstance.hasLed](#joystickinstancehasled)
    - [joystickInstance.setLed(red, green, blue)](#joystickinstancesetledred-green-blue)
    - [joystickInstance.hasRumble](#joystickinstancehasrumble)
    - [joystickInstance.rumble([lowFreqRumble[, highFreqRumble[, duration]]])](#joystickinstancerumblelowfreqrumble-highfreqrumble-duration)
    - [joystickInstance.stopRumble()](#joystickinstancestoprumble)
    - [joystickInstance.hasRumbleTriggers](#joystickinstancehasrumbletriggers)
    - [joystickInstance.rumbleTriggers([leftRumble[, rightRumble[, duration]]])](#joystickinstancerumbletriggersleftrumble-rightrumble-duration)
    - [joystickInstance.stopRumbleTriggers()](#joystickinstancestoprumbletriggers)
    - [joystickInstance.closed](#joystickinstanceclosed)
    - [joystickInstance.close()](#joystickinstanceclose)
- [sdl.gamepad](#sdlgamepad)
  - [Event: 'deviceAdd'](#gamepad-event-deviceadd)
  - [Event: 'deviceRemove'](#gamepad-event-deviceremove)
  - [sdl.gamepad.addMappings(mappings)](#sdlgamepadaddmappingsmappings)
  - [sdl.gamepad.isAvailable()](#sdlgamepadisavailable)
  - [sdl.gamepad.devices](#sdlgamepaddevices)
  - [sdl.gamepad.openDevice(device)](#sdlgamepadopendevicedevice)
  - [class GamepadInstance](#class-gamepadinstance)
    - [Event: 'axisMotion'](#gamepad-instance-event-axismotion)
    - [Event: 'buttonDown'](#gamepad-instance-event-buttondown)
    - [Event: 'buttonUp'](#gamepad-instance-event-buttonup)
    - [Event: 'powerUpdate'](#gamepad-instance-event-power-update)
    - [Event: 'steamHandleUpdate'](#event-steamhandleupdate)
    - [Event: 'remap'](#event-remap)
    - [Event: 'close'](#gamepad-instance-event-close)
    - [gamepadInstance.device](#gamepadinstancedevice)
    - [gamepadInstance.firmwareVersion](#gamepadinstancefirmwareversion)
    - [gamepadInstance.serialNumber](#gamepadinstanceserialnumber)
    - [gamepadInstance.steamHandle](#gamepadinstancesteamhandle)
    - [gamepadInstance.axes](#gamepadinstanceaxes)
    - [gamepadInstance.buttons](#gamepadinstancebuttons)
    - [gamepadInstance.buttonLabels](#gamepadinstancebuttonlabels)
    - [gamepadInstance.power](#gamepadinstancepower)
    - [gamepadInstance.setPlayer(player)](#gamepadinstancesetplayerplayer)
    - [gamepadInstance.resetPlayer()](#gamepadinstanceresetplayer)
    - [gamepadInstance.hasLed](#gamepadinstancehasled)
    - [gamepadInstance.setLed(red, green, blue)](#gamepadinstancesetledred-green-blue)
    - [gamepadInstance.hasRumble](#gamepadinstancehasrumble)
    - [gamepadInstance.rumble([lowFreqRumble[, highFreqRumble[, duration]]])](#gamepadinstancerumblelowfreqrumble-highfreqrumble-duration)
    - [gamepadInstance.stopRumble()](#gamepadinstancestoprumble)
    - [gamepadInstance.hasRumbleTriggers](#gamepadinstancehasrumbletriggers)
    - [gamepadInstance.rumbleTriggers([leftRumble[, rightRumble[, duration]]])](#gamepadinstancerumbletriggersleftrumble-rightrumble-duration)
    - [gamepadInstance.stopRumbleTriggers()](#gamepadinstancestoprumbletriggers)
    - [gamepadInstance.closed](#gamepadinstanceclosed)
    - [gamepadInstance.close()](#gamepadinstanceclose)
- [sdl.sensor](#sdlsensor)
  - [sdl.sensor.STANDARD_GRAVITY](#sdlsensorstandard_gravity)
  - [sdl.sensor.isAvailable()](#sdlsensorisavailable)
  - [sdl.sensor.devices](#sdlsensordevices)
  - [sdl.sensor.openDevice(device)](#sdlsensoropendevicedevice)
  - [class SensorInstance](#class-sensorinstance)
    - [Event: 'update'](#sensor-instance-event-update)
    - [Event: 'close'](#sensor-instance-event-close)
    - [sensorInstance.device](#sensorinstancedevice)
    - [sensorInstance.data](#sensorinstancedata)
    - [sensorInstance.closed](#sensorinstanceclosed)
    - [sensorInstance.close()](#sensorinstanceclose)
- [sdl.audio](#sdlaudio)
  - [Audio data](#audio-data)
  - [Sample formats](#sample-formats)
  - [sdl.audio.bytesPerSample(format)](#sdlaudiobytespersampleformat)
  - [sdl.audio.minSampleValue(format)](#sdlaudiominsamplevalueformat)
  - [sdl.audio.maxSampleValue(format)](#sdlaudiomaxsamplevalueformat)
  - [sdl.audio.zeroSampleValue(format)](#sdlaudiozerosamplevalueformat)
  - [sdl.audio.readSample(format, buffer[, offset])](#sdlaudioreadsampleformat-buffer-offset)
  - [sdl.audio.writeSample(format, buffer, value[, offset])](#sdlaudiowritesampleformat-buffer-value-offset)
  - [sdl.audio.convert(srcSpec, srcData, dstSpec[, dstData])](#sdlaudioconvertsrcspec-srcdata-dstspec-dstdata)
  - [sdl.audio.isAvailable()](#sdlaudioisavailable)
  - [sdl.audio.drivers](#sdlaudiodrivers)
  - [sdl.audio.playback](#sdlaudioplayback)
    - [Event: 'deviceAdd'](#audio-playback-event-deviceadd)
    - [Event: 'deviceRemove'](#audio-playback-event-deviceremove)
    - [sdl.audio.playback.devices](#sdlaudioplaybackdevices)
    - [sdl.audio.playback.openDevice([device[, options]])](#sdlaudioplaybackopendevicedevice-options)
  - [sdl.audio.recording](#sdlaudiorecording)
    - [Event: 'deviceAdd'](#audio-recording-event-deviceadd)
    - [Event: 'deviceRemove'](#audio-recording-event-deviceremove)
    - [sdl.audio.recording.devices](#sdlaudiorecordingdevices)
    - [sdl.audio.recording.openDevice([device[, options]])](#sdlaudiorecordingopendevicedevice-options)
  - [class AudioStream](#class-audiostream)
    - [Event: 'close'](#audio-stream-event-close)
    - [audioStream.id](#audiostreamid)
    - [audioStream.device](#audiostreamdevice)
    - [audioStream.channels](#audiostreamchannels)
    - [audioStream.frequency](#audiostreamfrequency)
    - [audioStream.format](#audiostreamformat)
    - [audioStream.bytesPerSample](#audiostreambytespersample)
    - [audioStream.minSampleValue](#audiostreamminsamplevalue)
    - [audioStream.maxSampleValue](#audiostreammaxsamplevalue)
    - [audioStream.zeroSampleValue](#audiostreamzerosamplevalue)
    - [audioStream.readSample(buffer[, offset])](#audiostreamreadsamplebuffer-offset)
    - [audioStream.writeSample(buffer, value[, offset])](#audiostreamwritesamplebuffer-value-offset)
    - [audioStream.playing](#audiostreamplaying)
    - [audioStream.play([play])](#audiostreamplayplay)
    - [audioStream.pause()](#audiostreampause)
    - [audioStream.gain](#audiostreamgain)
    - [audioStream.setGain(gain)](#audiostreamsetgaingain)
    - [audioStream.frequencyRatio](#audiostreamfrequencyratio)
    - [audioStream.setFrequencyRatio(frequencyRatio)](#audiostreamsetfrequencyratiofrequencyratio)
    - [audioStream.clear()](#audiostreamclear)
    - [audioStream.closed](#audiostreamclosed)
    - [audioStream.close()](#audiostreamclose)
  - [class AudioPlaybackStream extends AudioStream](#class-audioplaybackstream-extends-audiostream)
    - [Event: 'drain'](#audio-playback-stream-event-drain)
    - [playbackStream.queued](#playbackstreamqueued)
    - [playbackStream.putData(buffer[, bytes])](#playbackstreamputdatabuffer-bytes)
  - [class AudioRecordingStream extends AudioStream](#class-audiorecordingstream-extends-audiostream)
    - [Event: 'readable'](#audio-recording-stream-event-readable)
    - [recordingStream.available](#recordingstreamavailable)
    - [recordingStream.getData(buffer[, bytes])](#recordingstreamgetdatabuffer-bytes)
- [sdl.clipboard](#sdlclipboard)
  - [Event: 'update'](#clipboard-event-update)
  - [sdl.clipboard.isAvailable()](#sdlclipboardisavailable)
  - [sdl.clipboard.text](#sdlclipboardtext)
  - [sdl.clipboard.setText(text)](#sdlclipboardsettexttext)
- [sdl.power](#sdlpower)
  - [sdl.power.info](#sdlpowerinfo)
- [Worker threads](#worker-threads)

## sdl

Unless noted otherwise, whenever the API expects a whole-number quantity (positions, sizes, strides, indices, durations), you must pass an integer that fits in 32 bits.

### sdl.info

- `<object>`
  - `version: <object>`
    - `compile: <object>` The version of the SDL library that this package was compiled against.
      - `major, minor, patch: <Semver>` The components of the version.
    - `runtime: <object>` The version of the SDL library that was found and loaded at runtime.
      - `major, minor, patch: <Semver>` The components of the version.
  - `platform: <string>|<null>` The name of the platform the program runs on, as reported by SDL, or `null` if SDL doesn't know it. The supported platforms report `'Linux'`, `'Windows'`, and `'macOS'`, but SDL can also report `'AIX'`, `'Android'`, `'Atari MiNT'`, `'BSDI'`, `'Emscripten'`, `'FreeBSD'`, `'GNU/Hurd'`, `'HP-UX'`, `'Haiku'`, `'Irix'`, `'Managarm'`, `'NetBSD'`, `'Nintendo 3DS'`, `'Nokia N-Gage'`, `'OS/2'`, `'OSF/1'`, `'OpenBSD'`, `'PlayStation 2'`, `'PlayStation Portable'`, `'PlayStation Vita'`, `'QNX Neutrino'`, `'RISC OS'`, `'Solaris'`, `'WinGDK'`, `'Xbox One'`, `'Xbox Series X|S'`, `'iOS'`, `'tvOS'`, and `'visionOS'`.

The `sdl.info` object holds information that SDL produces while it initializes.
All the values stay constant while the program runs.

Sample data for Linux:

```js
{
  version: {
    compile: { major: 3, minor: 4, patch: 14 },
    runtime: { major: 3, minor: 4, patch: 14 },
  },
  platform: 'Linux',
}
```

### Event emitters

Objects that emit events (`sdl.video`, `sdl.keyboard`, `sdl.joystick`, `sdl.gamepad`, `sdl.audio.playback`, `sdl.audio.recording`, `sdl.clipboard`, [`Windows`](#class-window), and opened device instances and audio streams) are Node.js [`EventEmitters`](https://nodejs.org/api/events.html), so the usual `on()`, `once()`, `off()`, `removeAllListeners()`, etc. all work.

Each object accepts only the event names listed in this document.
Attaching a listener for any other event name throws.

Every emitter also supports the special `'*'` event.
Listeners registered for `'*'` receive every event the object emits, with the event's name as an extra first argument:

```js
window.on('*', (type, event) => { console.log(type, event) })
```

When you destroy a window or close an instance or stream, the library removes all of its listeners at the end of the current tick, and attaching new listeners to it throws.

If one of your listeners throws, the library catches the exception and re-emits it as an `'error'` event on the same object.
As with any `EventEmitter`, if there is no `'error'` listener the library rethrows the exception, which usually becomes an uncaught exception.

## sdl.video

### Image data

Three functions in the API require you to provide an image:

- [`window.render()`](#windowrenderwidth-height-stride-format-buffer-options)
- [`window.setIcon()`](#windowseticonwidth-height-stride-format-buffer)
- [`mouse.setCursorImage()`](#sdlmousesetcursorimagewidth-height-stride-format-buffer-x-y)

All three functions take the image as a series of arguments:

- `width: <number>` The width of the image in pixels. Must be a positive 32-bit integer.
- `height: <number>` The height of the image in pixels. Must be a positive 32-bit integer.
- `stride: <number>` How many bytes each row of the image takes up in the buffer. Usually equal to `width * bytesPerPixel`, but larger if the buffer pads its rows to a multiple of some byte count. Must be a 32-bit integer.
- `format: `[`<PixelFormat>`](#pixel-formats) The binary representation of the data in the buffer.
- `buffer: <Buffer>` Holds the pixel data of the image, in the format and layout that the arguments above specify.

The `stride` must be at least `width * `[`sdl.video.bytesPerPixel(format)`](#sdlvideobytesperpixelformat) (for the packed YUV formats `'yuy2'`, `'uyvy'`, and `'yvyu'`, at least `4 * Math.ceil(width / 2)`, since each 4-byte group encodes two pixels, and the same for `'p010'`, whose interleaved U/V plane needs 4 bytes for every two pixels), and the `buffer` must be at least [`sdl.video.minBufferSize(format, stride, height)`](#sdlvideominbuffersizeformat-stride-height) bytes long, or the call throws.

For example, to fill the window with a red+green gradient, do:

```js
const { pixelWidth: width, pixelHeight: height } = window
const stride = width * 4
const buffer = Buffer.alloc(stride * height)

let offset = 0
for (let i = 0; i < height; i++) {
  for (let j = 0; j < width; j++) {
    buffer[offset++] = Math.floor(256 * i / height) // R
    buffer[offset++] = Math.floor(256 * j / width)  // G
    buffer[offset++] = 0                            // B
    buffer[offset++] = 255                          // A
  }
}

window.render(width, height, stride, 'rgba32', buffer)
```

### High-DPI

On a high-dpi display, windows have more pixels than points.
A point is the unit that the operating system uses to lay out windows, and a window's pixel density is the number of pixels per point.
On a standard display the density is `1`, so points and pixels coincide, but on a high-dpi display it is larger (commonly `2`, or a fractional value such as `1.5`).

Throughout this API, every measurement is in points unless its name or description says "pixels".
This covers window positions and sizes, display geometry, mouse positions and movement, and the `dstRect` of [`window.render()`](#windowrenderwidth-height-stride-format-buffer-options).
The only pixel measurements are `pixelWidth`, `pixelHeight` and `setSizeInPixels()` of a window, the `pixelWidth` and `pixelHeight` of the [`'resize'`](#event-resize) event, and the dimensions, strides and hotspots of images.
To work with pixels, use the window's `pixelWidth` and `pixelHeight` properties.
You usually need these values when you create a "surface" that the window will display, such as a Buffer, Canvas, or 3D rendering viewport.
I recommend that you always use `pixelWidth` and `pixelHeight` in these cases, because you can't know beforehand whether your program will run on a high-dpi system.

### Pixel formats

String values that describe how a Buffer stores the pixels of an image.

| Value           | Corresponding `SDL_PixelFormat`     | Comment                                                                                      |
| ---             | ---                                 | ---                                                                                          |
| `'rgb332'`      | `SDL_PIXELFORMAT_RGB332`            |                                                                                              |
| `'xrgb4444'`    | `SDL_PIXELFORMAT_XRGB4444`          |                                                                                              |
| `'xbgr4444'`    | `SDL_PIXELFORMAT_XBGR4444`          |                                                                                              |
| `'xrgb1555'`    | `SDL_PIXELFORMAT_XRGB1555`          |                                                                                              |
| `'xbgr1555'`    | `SDL_PIXELFORMAT_XBGR1555`          |                                                                                              |
| `'argb4444'`    | `SDL_PIXELFORMAT_ARGB4444`          |                                                                                              |
| `'rgba4444'`    | `SDL_PIXELFORMAT_RGBA4444`          |                                                                                              |
| `'abgr4444'`    | `SDL_PIXELFORMAT_ABGR4444`          |                                                                                              |
| `'bgra4444'`    | `SDL_PIXELFORMAT_BGRA4444`          |                                                                                              |
| `'argb1555'`    | `SDL_PIXELFORMAT_ARGB1555`          |                                                                                              |
| `'rgba5551'`    | `SDL_PIXELFORMAT_RGBA5551`          |                                                                                              |
| `'abgr1555'`    | `SDL_PIXELFORMAT_ABGR1555`          |                                                                                              |
| `'bgra5551'`    | `SDL_PIXELFORMAT_BGRA5551`          |                                                                                              |
| `'rgb565'`      | `SDL_PIXELFORMAT_RGB565`            |                                                                                              |
| `'bgr565'`      | `SDL_PIXELFORMAT_BGR565`            |                                                                                              |
| `'rgb24'`       | `SDL_PIXELFORMAT_RGB24`             |                                                                                              |
| `'bgr24'`       | `SDL_PIXELFORMAT_BGR24`             |                                                                                              |
| `'xrgb8888'`    | `SDL_PIXELFORMAT_XRGB8888`          |                                                                                              |
| `'rgbx8888'`    | `SDL_PIXELFORMAT_RGBX8888`          |                                                                                              |
| `'xbgr8888'`    | `SDL_PIXELFORMAT_XBGR8888`          |                                                                                              |
| `'bgrx8888'`    | `SDL_PIXELFORMAT_BGRX8888`          |                                                                                              |
| `'argb8888'`    | `SDL_PIXELFORMAT_ARGB8888`          |                                                                                              |
| `'rgba8888'`    | `SDL_PIXELFORMAT_RGBA8888`          |                                                                                              |
| `'abgr8888'`    | `SDL_PIXELFORMAT_ABGR8888`          |                                                                                              |
| `'bgra8888'`    | `SDL_PIXELFORMAT_BGRA8888`          |                                                                                              |
| `'argb2101010'` | `SDL_PIXELFORMAT_ARGB2101010`       |                                                                                              |
| `'xrgb2101010'` | `SDL_PIXELFORMAT_XRGB2101010`       |                                                                                              |
| `'xbgr2101010'` | `SDL_PIXELFORMAT_XBGR2101010`       |                                                                                              |
| `'abgr2101010'` | `SDL_PIXELFORMAT_ABGR2101010`       |                                                                                              |
| `'rgb48'`       | `SDL_PIXELFORMAT_RGB48`             | 16-bit integer per channel                                                                   |
| `'bgr48'`       | `SDL_PIXELFORMAT_BGR48`             | 16-bit integer per channel                                                                   |
| `'rgba64'`      | `SDL_PIXELFORMAT_RGBA64`            | 16-bit integer per channel                                                                   |
| `'argb64'`      | `SDL_PIXELFORMAT_ARGB64`            | 16-bit integer per channel                                                                   |
| `'bgra64'`      | `SDL_PIXELFORMAT_BGRA64`            | 16-bit integer per channel                                                                   |
| `'abgr64'`      | `SDL_PIXELFORMAT_ABGR64`            | 16-bit integer per channel                                                                   |
| `'rgb48f'`      | `SDL_PIXELFORMAT_RGB48_FLOAT`       | 16-bit float per channel                                                                     |
| `'bgr48f'`      | `SDL_PIXELFORMAT_BGR48_FLOAT`       | 16-bit float per channel                                                                     |
| `'rgba64f'`     | `SDL_PIXELFORMAT_RGBA64_FLOAT`      | 16-bit float per channel                                                                     |
| `'argb64f'`     | `SDL_PIXELFORMAT_ARGB64_FLOAT`      | 16-bit float per channel                                                                     |
| `'bgra64f'`     | `SDL_PIXELFORMAT_BGRA64_FLOAT`      | 16-bit float per channel                                                                     |
| `'abgr64f'`     | `SDL_PIXELFORMAT_ABGR64_FLOAT`      | 16-bit float per channel                                                                     |
| `'rgb96f'`      | `SDL_PIXELFORMAT_RGB96_FLOAT`       | 32-bit float per channel                                                                     |
| `'bgr96f'`      | `SDL_PIXELFORMAT_BGR96_FLOAT`       | 32-bit float per channel                                                                     |
| `'rgba128f'`    | `SDL_PIXELFORMAT_RGBA128_FLOAT`     | 32-bit float per channel                                                                     |
| `'argb128f'`    | `SDL_PIXELFORMAT_ARGB128_FLOAT`     | 32-bit float per channel                                                                     |
| `'bgra128f'`    | `SDL_PIXELFORMAT_BGRA128_FLOAT`     | 32-bit float per channel                                                                     |
| `'abgr128f'`    | `SDL_PIXELFORMAT_ABGR128_FLOAT`     | 32-bit float per channel                                                                     |
| `'rgba32'`      | `SDL_PIXELFORMAT_RGBA32`            | alias for `'rgba8888'` on big endian machines and for `'abgr8888'` on little endian machines |
| `'argb32'`      | `SDL_PIXELFORMAT_ARGB32`            | alias for `'argb8888'` on big endian machines and for `'bgra8888'` on little endian machines |
| `'bgra32'`      | `SDL_PIXELFORMAT_BGRA32`            | alias for `'bgra8888'` on big endian machines and for `'argb8888'` on little endian machines |
| `'abgr32'`      | `SDL_PIXELFORMAT_ABGR32`            | alias for `'abgr8888'` on big endian machines and for `'rgba8888'` on little endian machines |
| `'rgbx32'`      | `SDL_PIXELFORMAT_RGBX32`            | alias for `'rgbx8888'` on big endian machines and for `'xbgr8888'` on little endian machines |
| `'xrgb32'`      | `SDL_PIXELFORMAT_XRGB32`            | alias for `'xrgb8888'` on big endian machines and for `'bgrx8888'` on little endian machines |
| `'bgrx32'`      | `SDL_PIXELFORMAT_BGRX32`            | alias for `'bgrx8888'` on big endian machines and for `'xrgb8888'` on little endian machines |
| `'xbgr32'`      | `SDL_PIXELFORMAT_XBGR32`            | alias for `'xbgr8888'` on big endian machines and for `'rgbx8888'` on little endian machines |
| `'yv12'`        | `SDL_PIXELFORMAT_YV12`              | planar mode: Y + V + U (3 planes)                                                            |
| `'iyuv'`        | `SDL_PIXELFORMAT_IYUV`              | planar mode: Y + U + V (3 planes)                                                            |
| `'yuy2'`        | `SDL_PIXELFORMAT_YUY2`              | packed mode: Y0+U0+Y1+V0 (1 plane)                                                           |
| `'uyvy'`        | `SDL_PIXELFORMAT_UYVY`              | packed mode: U0+Y0+V0+Y1 (1 plane)                                                           |
| `'yvyu'`        | `SDL_PIXELFORMAT_YVYU`              | packed mode: Y0+V0+Y1+U0 (1 plane)                                                           |
| `'nv12'`        | `SDL_PIXELFORMAT_NV12`              | planar mode: Y + U/V interleaved (2 planes)                                                  |
| `'nv21'`        | `SDL_PIXELFORMAT_NV21`              | planar mode: Y + V/U interleaved (2 planes)                                                  |
| `'p010'`        | `SDL_PIXELFORMAT_P010`              | planar mode: 10-bit Y + U/V interleaved in 16-bit samples (2 planes), rejected by `window.render()` and `sdl.video.convert()` |

The byte-order aliases (`'rgba32'` through `'xbgr32'`) are accepted wherever you pass a pixel format in, as a convenience.
Every pixel format the library reports, such as a display's `format`, is one of the other, explicit names.

### Event: 'displayAdd'

- `display: <object>`: An object from [`sdl.video.displays`](#sdlvideodisplays) naming the display that caused the event.

Fired when the system adds a display.
Read [`sdl.video.displays`](#sdlvideodisplays) to get the new list of displays.

### Event: 'displayRemove'

- `display: <object>`: An object from [`sdl.video.displays`](#sdlvideodisplays) naming the display that caused the event.

Fired when the system removes a display.
Read [`sdl.video.displays`](#sdlvideodisplays) to get the new list of displays.

### Event: 'displayOrient'

- `display: <object>`: An object from [`sdl.video.displays`](#sdlvideodisplays) naming the display that caused the event.

Fired when a display changes orientation.
Read the new value from `display.orientation`.

### Event: 'displayMove'

- `display: <object>`: An object from [`sdl.video.displays`](#sdlvideodisplays) naming the display that caused the event.

Fired when a display changes position.
Read the new values from `display.geometry` and `display.usable`.

### Event: 'displayScaleChange'

- `display: <object>`: An object from [`sdl.video.displays`](#sdlvideodisplays) naming the display that caused the event.

Fired when a display changes content scale.
Read the new value from `display.scale`.

### Event: 'displayModeChange'

- `display: <object>`: An object from [`sdl.video.displays`](#sdlvideodisplays) naming the display that caused the event.

Fired when a display changes its current mode.
Read the new values from `display.currentMode`, `display.geometry`, and `display.usable`.

### Event: 'displayUsableChange'

- `display: <object>`: An object from [`sdl.video.displays`](#sdlvideodisplays) naming the display that caused the event.

Fired when a display's `usable` region changes, for example when a dock or taskbar appears, disappears, or moves.
Read the new value from `display.usable`.

### sdl.video.convert(srcSpec, srcData, dstSpec[, dstData])

- `srcSpec: <object>` The layout of `srcData`.
  - `width: <number>`: The width of the image in pixels.
  - `height: <number>`: The height of the image in pixels.
  - `stride: <number>`: How many bytes each row of the source takes up. Default: [`sdl.video.minStride(srcSpec.format, srcSpec.width)`](#sdlvideominstrideformat-width)
  - `format: `[`<PixelFormat>`](#pixel-formats): The format of the source.
- `srcData: <Buffer>` The image data to convert, as described in [image data](#image-data).
- `dstSpec: <object>` The layout of the result.
  - `width: <number>`: The width of the result in pixels. Default: `srcSpec.width`
  - `height: <number>`: The height of the result in pixels. Default: `srcSpec.height`
  - `stride: <number>`: How many bytes each row of the result takes up. Default: [`sdl.video.minStride(dstSpec.format, dstSpec.width)`](#sdlvideominstrideformat-width)
  - `format: `[`<PixelFormat>`](#pixel-formats): The format of the result.
  - `scaling: <string>` How to scale the image if the result has a different size. Either `'nearest'` or `'linear'`. Default: `'nearest'`
- `dstData: <Buffer>` The buffer to write the result into. It must be at least [`sdl.video.minBufferSize(dstSpec.format, dstSpec.stride, dstSpec.height)`](#sdlvideominbuffersizeformat-stride-height) bytes long, and must not overlap `srcData`. If omitted, the function allocates a buffer of exactly that size.
- Returns: `<Buffer>` | `<number>` If `dstData` was omitted, a new buffer that holds the converted image. Otherwise, the number of bytes of `dstData` that make up the image.

Converts an image between pixel formats, and optionally scales it to a different size.
Both RGB and YUV formats are accepted, but SDL doesn't support every combination, in which case the function throws with SDL's error message.
The `'p010'` format can't be converted to or from at all, and is rejected up front.

### sdl.video.bytesPerPixel(format)

- `format: `[`<PixelFormat>`](#pixel-formats): The pixel format.
- Returns: `<number>` The number of bytes.

Helper function that maps each pixel format to the number of bytes each of its pixels takes up.
For planar YUV formats this refers to the Y plane, so it is `1`, except for `'p010'` where it is `2`.

### sdl.video.isYuv(format)

- `format: `[`<PixelFormat>`](#pixel-formats): The pixel format.
- Returns: `<boolean>` Is `true` if the format is one of the YUV formats.

Helper function that tells RGB formats apart from YUV ones.
Only RGB formats can be used with [`window.setIcon()`](#windowseticonwidth-height-stride-format-buffer) and [`sdl.mouse.setCursorImage()`](#sdlmousesetcursorimagewidth-height-stride-format-buffer-x-y).

### sdl.video.isPlanarYuv(format)

- `format: `[`<PixelFormat>`](#pixel-formats): The pixel format.
- Returns: `<boolean>` Is `true` if the format is a planar YUV format.

Helper function that tells planar YUV formats (where the Y, U, and V components are stored in separate planes) apart from all others.

### sdl.video.minStride(format, width)

- `format: `[`<PixelFormat>`](#pixel-formats): The pixel format.
- `width: <number>` The width of the image in pixels. Must be a non-negative integer.
- Returns: `<number>` The minimum number of bytes.

Helper function that computes the smallest `stride` that can hold a row of an image with the given format and width.
For most formats this is just `width * bytesPerPixel`.
For the packed YUV formats `'yuy2'`, `'uyvy'`, and `'yvyu'`, and for `'p010'`, it is `4 * Math.ceil(width / 2)`.
The functions that accept [image data](#image-data) throw if the stride you give them is smaller than this.

### sdl.video.minBufferSize(format, stride, height)

- `format: `[`<PixelFormat>`](#pixel-formats): The pixel format.
- `stride: <number>` How many bytes each row of the image takes up. Must be a non-negative integer.
- `height: <number>` The height of the image in pixels. Must be a non-negative integer.
- Returns: `<number>` The minimum number of bytes.

Helper function that computes the smallest buffer that can hold an image with the given format, stride, and height.
For most formats this is just `stride * height`.
For planar YUV formats it also counts the chroma planes.
The functions that accept [image data](#image-data) throw if the buffer you give them is smaller than this.

### sdl.video.isAvailable()

- Returns: `<boolean>` `true` if the video subsystem is available, `false` otherwise.

Tries to initialize the subsystem if that hasn't happened yet.
Returns `false` if the initialization fails, or if the subsystem can't be used from the current thread.

### sdl.video.drivers

- `<object>`
  - `all: <string>[]` A list of all the video drivers SDL supports on this platform.
  - `current: <string>` The video driver SDL is using.

To make SDL use a driver other than the default one, set the `SDL_VIDEO_DRIVER` [environment variable](https://wiki.libsdl.org/SDL3/FAQUsingSDL) before importing the library.

Sample data for Linux:

```js
{
  all: [ 'wayland', 'x11', 'kmsdrm', 'offscreen', 'dummy', 'evdev' ],
  current: 'x11',
}
```

### sdl.video.displays

- `<object>[]`
  - `id: <number>` The unique id of the display. Ids are never reused: a display that is disconnected and reconnected gets a new id.
  - `name: <string>|<null>` The name of the display, or `null` if it can't be determined.
  - `geometry: <object>` The desktop region that the display covers.
    - `x, y, width, height: <Rect>` The position and size of the display's geometry, in points.
  - `usable: <object>` Similar to `geometry`, but excludes areas that the OS or window manager takes up, such as menus, docks, etc.
    - `x, y, width, height: <Rect>` The position and size of the display's usable region, in points.
  - `scale: <number>|<null>` The content scale of the display: how much larger UI elements should be drawn to appear at their intended size, where `1` is the 96dpi baseline. Might be `null` on some devices if it can't be retrieved.
  - `orientation: <string>|<null>` The orientation of the display.
  - `currentMode: <object>` The display's current mode, in the same shape as the items of `modes`.
  - `modes: <object>[]` The fullscreen modes the display supports, sorted from largest to smallest. Can be empty if the video driver doesn't enumerate modes. Each item stays the same object for as long as the display supports that mode. Select one with [`window.setFullscreenMode()`](#windowsetfullscreenmodemode) to use it for exclusive fullscreen.
    - `display: <object>` The display the mode belongs to. This is a reference back to the containing object, so display objects are circular.
    - `width, height: <number>` The size of the mode, in points, like `geometry`.
    - `pixelDensity: <number>` The pixel density of the mode. On a high-dpi mode `width * pixelDensity` gives the size in pixels.
    - `frequency: <number>|<null>` The refresh rate of the mode. Is `null` if it can't be determined.
    - `format: `[`<PixelFormat>`](#pixel-formats)`|<null>` The pixel format of the mode. Is `null` if it can't be determined.

A list of all detected displays.

Possible values for `orientation` are `null` if it is unknown, or one of:

| Value                | Corresponding `SDL_DisplayOrientation` |
| ---                  | ---                                    |
| `'landscape'`        | `SDL_ORIENTATION_LANDSCAPE`            |
| `'landscapeFlipped'` | `SDL_ORIENTATION_LANDSCAPE_FLIPPED`    |
| `'portrait'`         | `SDL_ORIENTATION_PORTRAIT`             |
| `'portraitFlipped'`  | `SDL_ORIENTATION_PORTRAIT_FLIPPED`     |

Below is sample output for two side-by-side monitors.
Note that the geometries don't overlap:

```js
[
  {
    id: 1,
    name: '0',
    geometry: { x: 0, y: 0, width: 1920, height: 1080 },
    usable: { x: 0, y: 27, width: 1920, height: 1053 },
    scale: 1.5,
    orientation: 'landscape',
    currentMode: { display: [Circular *1], width: 1920, height: 1080, pixelDensity: 1, frequency: 60, format: 'xrgb8888' },
    modes: [
      { display: [Circular *1], width: 1920, height: 1080, pixelDensity: 1, frequency: 60, format: 'xrgb8888' },
      { display: [Circular *1], width: 1280, height: 720, pixelDensity: 1, frequency: 60, format: 'xrgb8888' },
    ],
  },
  {
    id: 2,
    name: '1',
    geometry: { x: 1920, y: 0, width: 1920, height: 1080 },
    usable: { x: 1920, y: 27, width: 1920, height: 1053 },
    scale: 1.5,
    orientation: 'landscape',
    currentMode: { display: [Circular *2], width: 1920, height: 1080, pixelDensity: 1, frequency: 60, format: 'xrgb8888' },
    modes: [
      { display: [Circular *2], width: 1920, height: 1080, pixelDensity: 1, frequency: 60, format: 'xrgb8888' },
      { display: [Circular *2], width: 1280, height: 720, pixelDensity: 1, frequency: 60, format: 'xrgb8888' },
    ],
  },
]
```

### sdl.video.windows

- [`<Window>`](#class-window)`[]`

A list of all open windows.

### sdl.video.focused

- [`<Window>`](#class-window)`|<null>`

The window that has keyboard focus, or `null` if no window has it.

### sdl.video.hovered

- [`<Window>`](#class-window)`|<null>`

The window under the mouse, or `null` if the mouse is not over a window.

### sdl.video.createWindow([options])

- `options: <object>`
  - `title: <string>` Appears in the window's title bar. Default: `''`
  - `display: <object>` An object from [`sdl.video.displays`](#sdlvideodisplays), or a copy of one, that selects the display for the window (if you have multiple displays). Default: the primary display
  - `x: <number>` The x position of the window in points, relative to the screen. Must be a 32-bit integer. Default: centered
  - `y: <number>` The y position of the window in points, relative to the screen. Must be a 32-bit integer. Default: centered
  - `width: <number>` The width of the window in points. Must be a positive 32-bit integer. Default: `640`
  - `height: <number>` The height of the window in points. Must be a positive 32-bit integer. Default: `480`
  - `visible: <boolean>` Set to `false` to create a hidden window that appears only when you call [`window.show()`](#windowshowshow). Default: `true`
  - `fullscreen: <boolean>` Set to `true` to create the window in fullscreen mode. Default: `false`
  - `fullscreenMode: <object>|<null>` The display mode to use for exclusive fullscreen, given as in [`window.setFullscreenMode()`](#windowsetfullscreenmodemode). Default: `null`
  - `resizable: <boolean>` Set to `true` to allow resizing the window by dragging its borders. Default: `false`
  - `borderless: <boolean>` Set to `true` to hide the window's borders and title bar completely. Default: `false`
  - `alwaysOnTop: <boolean>` Set to `true` to always show the window above others. Default: `false`
  - `utility: <boolean>` Set to `true` to create a utility window. Default: `false`
  - `parent: <Window>|<null>` The window that this window should be a child of. Default: `null`
  - `accelerated: <boolean>` Set to `false` to disable hardware accelerated rendering. Default: `true`. Can't be set together with `opengl` or `webgpu`.
  - `vsync: <number>` The vsync interval. See [`window.vsync`](#windowvsync). Default: `1`. Can't be set together with `opengl` or `webgpu`.
  - `opengl: <boolean>` Set to `true` to create an OpenGL-compatible window (for use with [@kmamal/gl](https://github.com/kmamal/headless-gl#readme)). Default: `false`
  - `webgpu: <boolean>` Set to `true` to create a WebGPU-compatible window (for use with [@kmamal/gpu](https://github.com/kmamal/gpu#readme)). Default: `false`
- Returns: [`<Window>`](#class-window) An object that represents the new window.

Creates a new window.

The following restrictions apply:

- The `display` option is mutually exclusive with the `x` and `y` options.
- The `opengl` and `webgpu` options are mutually exclusive.
- The `accelerated` and `vsync` options are mutually exclusive with the `opengl` and `webgpu` options, since OpenGL and WebGPU windows have no SDL renderer.

If you set the `opengl` or `webgpu` options, you must use OpenGL/WebGPU calls to render to the window.
Calls to [`render()`](#windowrenderwidth-height-stride-format-buffer-options) fail.

## class Window

The API does not expose the `Window` class, so you can't (and shouldn't) use it with the `new` operator.
Instead, [`sdl.video.createWindow()`](#sdlvideocreatewindowoptions) returns objects of type `Window`.

### Event: 'show'

Fired when the window becomes visible.

### Event: 'hide'

Fired when the window becomes hidden.

### Event: 'expose'

Fired when the window becomes exposed and should be redrawn.

### Event: 'minimize'

Fired when the window becomes minimized.

### Event: 'maximize'

Fired when the window becomes maximized.

### Event: 'restore'

Fired when the window is restored.

### Event: 'enterFullscreen'

Fired when the window becomes fullscreen.

### Event: 'leaveFullscreen'

Fired when the window stops being fullscreen.

### Event: 'move'

- `x: <number>` The window's new x position in points, relative to the screen.
- `y: <number>` The window's new y position in points, relative to the screen.

Fired when the window changes position.

### Event: 'resize'

- `width: <number>` The window's new width in points.
- `height: <number>` The window's new height in points.
- `pixelWidth: <number>` The window's new width in pixels. See [high-dpi](#high-dpi).
- `pixelHeight: <number>` The window's new height in pixels. See [high-dpi](#high-dpi).

Fired when the window changes size, either in points or in pixels (for example when it moves to a display with a different scale).

### Event: 'displayChange'

- `display: <object>|<null>` An object from [`sdl.video.displays`](#sdlvideodisplays) indicating the window's new display, or `null` if that display has been removed.

Fired when the window moves from one display to another.

### Event: 'focus'

Fired when the window gains the keyboard focus.

### Event: 'blur'

Fired when the window loses the keyboard focus.

### Event: 'hover'

Fired when the mouse enters the window.

### Event: 'leave'

Fired when the mouse leaves the window.

### Event: 'beforeClose'

- `prevent: <function (void) => void>` Call this function to prevent the window from closing.

Fired when the user asks to close the window (usually by clicking the "x" button).
To display a confirmation dialog, call `event.prevent()` and destroy the window manually afterwards.
Unless you call `prevent`, a [`'close'`](#event-close) event follows the `beforeClose` event.

### Event: 'close'

Fired once the window has been destroyed.
Handle cleanup here.

### Event: 'keyDown'

- `scancode: `[`<Scancode>`](#enum-scancode) The scancode of the key that caused the event.
- `key: `[`<Key>`](#virtual-keys)`|<null>` The virtual key that caused the event, or `null` if the physical key does not correspond to any virtual key.
- `repeat: <boolean>` Is `true` if the event was generated by holding down a key for a long time.
- `shift: <boolean>` Is `true` if the Shift key was pressed when the event was generated.
- `ctrl: <boolean>` Is `true` if the Ctrl key was pressed when the event was generated.
- `alt: <boolean>` Is `true` if the Alt key was pressed when the event was generated.
- `super: <boolean>` Is `true` if the "Windows" key was pressed when the event was generated.
- `altgr: <boolean>` Is `true` if the AltGr key was pressed when the event was generated.
- `capslock: <boolean>` Is `true` if CapsLock was active when the event was generated.
- `numlock: <boolean>` Is `true` if NumLock was active when the event was generated.

Fired when a key is pressed, and repeatedly afterwards while the key is held down.

### Event: 'keyUp'

- `scancode: `[`<Scancode>`](#enum-scancode) The scancode of the key that caused the event.
- `key: `[`<Key>`](#virtual-keys)`|<null>` The virtual key that caused the event, or `null` if the physical key does not correspond to any virtual key.
- `shift: <boolean>` Is `true` if the Shift key was pressed when the event was generated.
- `ctrl: <boolean>` Is `true` if the Ctrl key was pressed when the event was generated.
- `alt: <boolean>` Is `true` if the Alt key was pressed when the event was generated.
- `super: <boolean>` Is `true` if the "Windows" key was pressed when the event was generated.
- `altgr: <boolean>` Is `true` if the AltGr key was pressed when the event was generated.
- `capslock: <boolean>` Is `true` if CapsLock was active when the event was generated.
- `numlock: <boolean>` Is `true` if NumLock was active when the event was generated.

Fired when a key is released.

### Event: 'textInput'

- `text: <string>` The unicode representation of the character that was entered.

Fired when the user enters text with the keyboard.

### Event: 'mouseButtonDown'

- `x: <number>` The mouse's x position when the event happened, in points, relative to the window.
- `y: <number>` The mouse's y position when the event happened, in points, relative to the window.
- `touch: <boolean>` Is `true` if the event was caused by a touch event.
- `pen: <boolean>` Is `true` if the event was caused by a pen event.
- `button: `[`<sdl.mouse.BUTTON>`](#enum-button) The button that was pressed.

Fired when a mouse button is pressed.

### Event: 'mouseButtonUp'

- `x: <number>` The mouse's x position when the event happened, in points, relative to the window.
- `y: <number>` The mouse's y position when the event happened, in points, relative to the window.
- `touch: <boolean>` Is `true` if the event was caused by a touch event.
- `pen: <boolean>` Is `true` if the event was caused by a pen event.
- `button: `[`<sdl.mouse.BUTTON>`](#enum-button) The button that was released.

Fired when a mouse button is released.

### Event: 'mouseMove'

- `x: <number>` The mouse's x position when the event happened, in points, relative to the window.
- `y: <number>` The mouse's y position when the event happened, in points, relative to the window.
- `dx: <number>` The mouse's x movement in points, relative to its last position.
- `dy: <number>` The mouse's y movement in points, relative to its last position.
- `touch: <boolean>` Is `true` if the event was caused by a touch event.
- `pen: <boolean>` Is `true` if the event was caused by a pen event.

Fired when the mouse moves.

### Event: 'mouseWheel'

- `x: <number>` The mouse's x position when the event happened, in points, relative to the window.
- `y: <number>` The mouse's y position when the event happened, in points, relative to the window.
- `touch: <boolean>` Is `true` if the event was caused by a touch event.
- `pen: <boolean>` Is `true` if the event was caused by a pen event.
- `dx: <number>` The wheel's x movement, relative to its last position.
- `dy: <number>` The wheel's y movement, relative to its last position.
- `flipped: <boolean>` Is `true` if the underlying platform reverses the mouse wheel's scroll direction. Multiply `dx` and `dy` by `-1` to get the correct values.

Fired when the mouse wheel is scrolled.

### Event: 'fingerDown'

- `device: <object>|<null>`: An object from [`sdl.touch.devices`](#sdltouchdevices) indicating the touch device that caused the event, or `null` if the event was caused by a mouse or pen event.
- `fingerId: <bigint>` The id of the finger that caused the event.
- `x: <number>` The finger's x position when the event happened, normalized in the range from `0` to `1`.
- `y: <number>` The finger's y position when the event happened, normalized in the range from `0` to `1`.
- `pressure: <number>` The finger's pressure when the event happened, normalized in the range from `0` to `1`.
- `mouse: <boolean>` Is `true` if the event was caused by a mouse event.
- `pen: <boolean>` Is `true` if the event was caused by a pen event.

Fired when a finger presses on the touch surface.

### Event: 'fingerUp'

- `device: <object>|<null>`: An object from [`sdl.touch.devices`](#sdltouchdevices) indicating the touch device that caused the event, or `null` if the event was caused by a mouse or pen event.
- `fingerId: <bigint>` The id of the finger that caused the event.
- `x: <number>` The finger's x position when the event happened, normalized in the range from `0` to `1`.
- `y: <number>` The finger's y position when the event happened, normalized in the range from `0` to `1`.
- `pressure: <number>` The finger's pressure when the event happened, normalized in the range from `0` to `1`.
- `mouse: <boolean>` Is `true` if the event was caused by a mouse event.
- `pen: <boolean>` Is `true` if the event was caused by a pen event.

Fired when a finger is lifted from the touch surface.

### Event: 'fingerMove'

- `device: <object>|<null>`: An object from [`sdl.touch.devices`](#sdltouchdevices) indicating the touch device that caused the event, or `null` if the event was caused by a mouse or pen event.
- `fingerId: <bigint>` The id of the finger that caused the event.
- `x: <number>` The finger's x position when the event happened, normalized in the range from `0` to `1`.
- `y: <number>` The finger's y position when the event happened, normalized in the range from `0` to `1`.
- `dx: <number>` The finger's x movement, relative to its last position, normalized in the range from `-1` to `1`.
- `dy: <number>` The finger's y movement, relative to its last position, normalized in the range from `-1` to `1`.
- `pressure: <number>` The finger's pressure when the event happened, normalized in the range from `0` to `1`.
- `mouse: <boolean>` Is `true` if the event was caused by a mouse event.
- `pen: <boolean>` Is `true` if the event was caused by a pen event.

Fired when a finger moves on the touch surface.

### Event: 'fingerCancel'

- `device: <object>|<null>`: An object from [`sdl.touch.devices`](#sdltouchdevices) indicating the touch device that caused the event, or `null` if the event was caused by a mouse or pen event.
- `fingerId: <bigint>` The id of the finger that caused the event.
- `x: <number>` The finger's x position when the event happened, normalized in the range from `0` to `1`.
- `y: <number>` The finger's y position when the event happened, normalized in the range from `0` to `1`.
- `pressure: <number>` The finger's pressure when the event happened, normalized in the range from `0` to `1`.
- `mouse: <boolean>` Is `true` if the event was caused by a mouse event.
- `pen: <boolean>` Is `true` if the event was caused by a pen event.

Fired when the system cancels a touch, for example when it takes over the gesture or the window loses touch focus.
No `fingerUp` event follows, so treat this as the end of the finger's gesture.

### Event: 'dropBegin'

When you drop a set of items onto a window, the window fires a [`'dropBegin'`](#event-dropbegin) event, then a [`'dropText'`](#event-droptext) or [`'dropFile'`](#event-dropfile) event for each item in the drop, and finally a [`'dropComplete'`](#event-dropcomplete) event.

### Event: 'dropText'

- `text: <string>`: The text that was dropped onto the window.

Fired when one of the drops is a text item.

### Event: 'dropFile'

- `file: <string>`: The path to the file that was dropped onto the window.

Fired when one of the drops is a file.

### Event: 'dropComplete'

Fired after the user drops a set of items on a window.

### window.id

- `<number>`

A unique identifier for the window.

### window.title

- `<string>`

The text that appears in the window's title bar.

### window.setTitle(title)

- `title: <string>`: The new title.

Changes the text that appears in the window's title bar.
The [`title`](#windowtitle) property updates immediately to the value SDL reports back.

### window.x

- `<number>`

The window's x position in points, relative to the screen.

### window.y

- `<number>`

The window's y position in points, relative to the screen.

### window.setPosition(x, y)

- `x: <number>`: The new x position in points, relative to the screen. Must be a 32-bit integer.
- `y: <number>`: The new y position in points, relative to the screen. Must be a 32-bit integer.

Moves the window to a new position on the screen.
The call only submits a request to the windowing system, which may adjust or deny it (for example while the window is fullscreen or maximized).
The [`x`](#windowx) and [`y`](#windowy) properties update once the corresponding [`'move'`](#event-move) event has been received, and report where the window actually is.

Throws if the windowing system can't position windows at all.

### window.width

- `<number>`

The window's width in points.

### window.height

- `<number>`

The window's height in points.

### window.pixelWidth

- `<number>`

The window's width in pixels.
On [high-dpi](#high-dpi) displays, this is larger than [`width`](#windowwidth).

### window.pixelHeight

- `<number>`

The window's height in pixels.
On [high-dpi](#high-dpi) displays, this is larger than [`height`](#windowheight).

### window.setSize(width, height)

- `width: <number>`: The new width in points. Must be a positive 32-bit integer.
- `height: <number>`: The new height in points. Must be a positive 32-bit integer.

Changes the size of the window.
The call only submits a request to the windowing system, which may adjust or deny it (for example, while the window is fullscreen or maximized, the new size takes effect only once the window is restored).
The [`width`](#windowwidth), [`height`](#windowheight), [`pixelWidth`](#windowpixelwidth), and [`pixelHeight`](#windowpixelheight) properties update once the corresponding [`'resize'`](#event-resize) event has been received, and report the window's actual size.

### window.setSizeInPixels(pixelWidth, pixelHeight)

- `pixelWidth: <number>`: The new width in pixels. Must be a positive 32-bit integer.
- `pixelHeight: <number>`: The new height in pixels. Must be a positive 32-bit integer.

Changes the size of the window.
This function only behaves differently from [`window.setSize()`](#windowsetsizewidth-height) for [high-dpi](#high-dpi) displays.
On such displays, SDL divides the requested size by the window's pixel density and rounds it to the nearest whole size in points, so `pixelWidth` and `pixelHeight` may differ slightly from the requested values unless those are multiples of the density.
As with [`window.setSize()`](#windowsetsizewidth-height), the call only submits a request to the windowing system, and the size properties update once the corresponding [`'resize'`](#event-resize) event has been received.

### window.display

- `<object>|<null>`

An object from [`sdl.video.displays`](#sdlvideodisplays) indicating the display the window belongs to, or `null` if that display has been removed.
If the window spans multiple displays, this is the display that contains the center of the window.

### window.visible

- `<boolean>`

Is `true` if the window is visible.

### window.show([show])

- `show: <boolean>` Set to `true` to make the window visible, `false` to hide it. Default: `true`

Shows or hides the window.
The call only submits a request to the windowing system, which may adjust or deny it.
The [`visible`](#windowvisible) property updates once the corresponding [`'show'`](#event-show) or [`'hide'`](#event-hide) event has been received.

### window.hide()

Equivalent to [`window.show(false)`](#windowshowshow).

### window.fullscreen

- `<boolean>`

Is `true` if the window is fullscreen.
A fullscreen window covers the entire screen.
By default this is borderless fullscreen at the display's desktop mode.
Use [`window.setFullscreenMode()`](#windowsetfullscreenmodemode) to make the display switch to a specific mode instead.

### window.setFullscreen(fullscreen)

- `fullscreen: <boolean>` The new value of the property.

Changes the window's fullscreen property.
The call only submits a request to the windowing system, which may adjust or deny it.
The [`fullscreen`](#windowfullscreen) property updates once the corresponding [`'enterFullscreen'`](#event-enterfullscreen) or [`'leaveFullscreen'`](#event-leavefullscreen) event has been received.

### window.fullscreenMode

- `<object>|<null>` A display mode, in the same shape as the items of [`display.modes`](#sdlvideodisplays).

The display mode the window switches to when it is fullscreen.
Is `null` if the window uses borderless fullscreen at the display's desktop mode, which is the default.
Is also `null` while the mode's display doesn't support the mode.
The window remembers the mode, so the value comes back if the display starts supporting the mode again.
If the display is disconnected the value stays `null`, because a reconnected display counts as a new display.

### window.setFullscreenMode(mode)

- `mode: <object>|<null>` One of the items of [`display.modes`](#sdlvideodisplays) or an object with the same properties, or `null` for borderless fullscreen at the desktop mode.

Changes the window's [`fullscreenMode`](#windowfullscreenmode) property.
If the window is already fullscreen, the call submits a request to the windowing system to switch the display to the new mode, which it may adjust or deny.
Otherwise the mode is applied the next time the window becomes fullscreen with [`window.setFullscreen(true)`](#windowsetfullscreenfullscreen).
The window goes fullscreen on the display that the mode belongs to, given by its `display`, even if the window is on another display.

### window.resizable

- `<boolean>`

Is `true` if the window is resizable.
Users can resize a resizable window by dragging its borders.

### window.setResizable(resizable)

- `resizable: <boolean>` The new value of the property.

Changes the window's resizable property.
The [`resizable`](#windowresizable) property updates immediately to the value SDL reports back.

### window.borderless

- `<boolean>`

Is `true` if the window is borderless.
A borderless window has no borders or title bar.

### window.setBorderless(borderless)

- `borderless: <boolean>` The new value of the property.

Changes the window's borderless property.
The [`borderless`](#windowborderless) property updates immediately to the value SDL reports back.

### window.alwaysOnTop

- `<boolean>`

Is `true` if the window was created with `alwaysOnTop: true`.
Such a window always appears above other windows.

### window.utility

- `<boolean>`

Is `true` if the window was created with `utility: true`.

### window.parent

- `<Window>|<null>`

The window that this window is a child of, or `null`.

### window.setParent(parent)

- `parent: <Window>|<null>`: The new parent window, or `null` to make this a standalone window again.

Makes this window a child of another window, or detaches it from its current parent.
A child window stays above its parent, and is hidden, shown, and minimized along with it.
Destroying the parent, first destroys its children.
[destroyGently()](#windowdestroygently) asks the children before the parent, and if any of them prevents it, nothing is destroyed.

### window.accelerated

- `<boolean>|<null>`

Is `true` if the window is using hardware-accelerated rendering.
Is `null` if you set the `opengl` or `webgpu` options, since such windows have no SDL renderer.

### window.setAccelerated(accelerated)

- `accelerated: <boolean>` The new value of the property.

Changes the window's accelerated property.
The [`accelerated`](#windowaccelerated) and [`vsync`](#windowvsync) properties update immediately to the values SDL reports back for the new renderer.

If you set the `opengl` or `webgpu` options, calls to this function fail.

If SDL can't create any renderer, not even a software one, this function throws and leaves the window without a renderer.
Until a later call to `setAccelerated()` or `setVsync()` succeeds, [`render()`](#windowrenderwidth-height-stride-format-buffer-options) throws.

### window.vsync

- `<number>|<null>`

The window's vsync interval.
Vsync synchronizes the window's frame rate with the display's refresh rate to prevent tearing.
A value of `1` presents a frame on every vertical refresh, `2` on every second refresh, and so on.
A value of `0` disables vsync, and `-1` requests adaptive vsync, which syncs to the refresh rate but tears instead of waiting when a frame is late.
Is `null` if you set the `opengl` or `webgpu` options, since such windows have no SDL renderer.

Not every driver supports every value.
If a value isn't supported, the property reports the value the renderer actually uses.

### window.setVsync(vsync)

- `vsync: <number>` The new value of the property. Must be `-1` or a non-negative 32-bit integer.

Changes the window's vsync property.
The [`accelerated`](#windowaccelerated) and [`vsync`](#windowvsync) properties update immediately to the values SDL reports back for the new renderer.

If you set the `opengl` or `webgpu` options, calls to this function fail.

If SDL can't create any renderer, not even a software one, this function throws and leaves the window without a renderer.
Until a later call to `setAccelerated()` or `setVsync()` succeeds, [`render()`](#windowrenderwidth-height-stride-format-buffer-options) throws.

### window.opengl

- `<boolean>`

Is `true` if the window was created in OpenGL mode.
In OpenGL mode, you must use OpenGL calls to render to the window, and calls to [`render()`](#windowrenderwidth-height-stride-format-buffer-options) fail.

### window.webgpu

- `<boolean>`

Is `true` if the window was created in WebGPU mode.
In WebGPU mode, you must use WebGPU calls to render to the window, and calls to [`render()`](#windowrenderwidth-height-stride-format-buffer-options) fail.

### window.native

- `<unknown>`

An opaque value holding the window's platform-specific handles.
Its only purpose is to let [@kmamal/gl](https://github.com/kmamal/headless-gl#readme) and [@kmamal/gpu](https://github.com/kmamal/gpu#readme) render to the window.
Don't inspect or depend on its contents: they are internal and can change at any time.

### window.maximized

- `<boolean>`

Is `true` if the window is maximized.

### window.maximize()

Maximizes the window.
The call only submits a request to the windowing system, which may adjust or deny it.
The [`maximized`](#windowmaximized) property updates once the corresponding [`'maximize'`](#event-maximize) event has been received.

Throws if the window is not resizable.

### window.minimized

- `<boolean>`

Is `true` if the window is minimized.

### window.minimize()

Minimizes the window.
The call only submits a request to the windowing system, which may adjust or deny it.
The [`minimized`](#windowminimized) property updates once the corresponding [`'minimize'`](#event-minimize) event has been received.

### window.restore()

Restores the window so it is neither minimized nor maximized.
The call only submits a request to the windowing system, which may adjust or deny it.
The [`minimized`](#windowminimized) and [`maximized`](#windowmaximized) properties update once the corresponding [`'restore'`](#event-restore) event has been received.

### window.focused

- `<boolean>`

Is `true` if the window has keyboard input.

### window.focus()

Focuses the window.
The call only submits a request to the windowing system, which may adjust or deny it.
The [`focused`](#windowfocused) property updates once the corresponding [`'focus'`](#event-focus) event has been received.

### window.hovered

- `<boolean>`

Is `true` if the mouse is over the window.

### window.mouseCaptured

- `<boolean>`

Is `true` if the window currently holds the mouse capture, so it keeps receiving mouse events even when the mouse is outside of it.
The capture takes effect only once the mouse is over one of the windows.
SDL releases it while relative mouse mode is on or no window has focus.
SDL also captures the mouse on its own while the user holds a mouse button down over a window.

### window.relativeMouseMode

- `<boolean>`

Is `true` if the window has relative mouse mode enabled.

### window.setRelativeMouseMode([relative])

- `relative: <boolean>` The new value of the property. Default: `true`

Enables or disables relative mouse mode for the window.
While the window has focus in relative mode, SDL hides the cursor, locks it inside the window, and reports mouse movement through the `dx` and `dy` properties of [`'mouseMove'`](#event-mousemove) events, even when the cursor would have hit the edge of the screen.
Use this for FPS-style camera controls.
In relative mode, the `x` and `y` positions in mouse events carry no meaning.
The [`relativeMouseMode`](#windowrelativemousemode) property updates immediately to the value SDL reports back.

This function may fail on platforms that don't support raw mouse input.

### window.unsetRelativeMouseMode()

Equivalent to [`window.setRelativeMouseMode(false)`](#windowsetrelativemousemoderelative).

### window.setHitTest(hitTest)

- `hitTest: <function> | <null>` A function that classifies points in the window, or `null` to remove it.
  - `x, y: <number>` The position of the mouse, in the same units as mouse events.
  - Returns: `<string> | <undefined>` How the window should treat that point. One of:
    - `'normal'`: The point behaves like any other part of the window. Returning `undefined` is the same.
    - `'draggable'`: Dragging from the point moves the window.
    - `'resizeTopLeft'`, `'resizeTop'`, `'resizeTopRight'`, `'resizeRight'`, `'resizeBottomRight'`, `'resizeBottom'`, `'resizeBottomLeft'`, `'resizeLeft'`: Dragging from the point resizes the window from that edge or corner.

Lets parts of the window act as a title bar or resize border.
This is mostly useful with [`borderless`](#windowborderless) windows that draw their own decorations.

SDL calls `hitTest` synchronously whenever the OS needs to know what is under the mouse, which can be on every mouse move, so keep it fast.
If `hitTest` throws or returns anything other than the values above, the error is emitted as an `'error'` event on the window and the point is treated as `'normal'`.

### window.unsetHitTest()

Equivalent to [`window.setHitTest(null)`](#windowsethittesthittest).

### window.render(width, height, stride, format, buffer[, options])

- `width, height, stride, format, buffer: `[`<Image>`](#image-data) The image to display on the window.
- `options: <object>`
  - `scaling: <string>` How to scale the image to match the window size. Default: `'nearest'`
  - `dstRect: <object>` Where exactly on the window to draw the image. Default: the whole window
    - `x, y, width, height: <rect>` The components of the rectangle, in points, relative to the window (the same units as [`width`](#windowwidth) and mouse events, not pixels). May be fractional, in which case the image is positioned at sub-pixel precision. All four must be finite numbers that fit in a 32-bit float. `width` and `height` must be positive.

Displays an image in the window.

By default the image covers the entire surface of the window.
To choose where on the window the image appears, pass the optional `dstRect` parameter.
SDL fills the rest of the window with black.

If the dimensions of the image differ from those of the area it appears in, SDL stretches the image to fit.
The `scaling` option controls how SDL scales it.
Possible values are:

| Value       | Corresponding `SDL_ScaleMode` | Description            |
| ---         | ---                           | ---                    |
| `'nearest'` | `SDL_ScaleModeNearest`        | nearest pixel sampling |
| `'linear'`  | `SDL_ScaleModeLinear`         | linear filtering       |

If you created the window with the `opengl` or `webgpu` option, you must render to it with OpenGL or WebGPU calls instead.
Calls to `render()` fail.

`render()` rejects the `'p010'` pixel format, which it can't render.

### window.setIcon(width, height, stride, format, buffer)

- `width, height, stride, format, buffer: `[`<Image>`](#image-data) The image to display as the icon of the window.

Sets the window's icon, which the system usually displays in the title bar and the taskbar.

Throws if the windowing system does not support setting the icon.

Accepts only RGB [pixel formats](#pixel-formats); YUV formats throw.

### window.flash([untilFocused])

- `untilFocused: <boolean>` Whether to keep flashing the window until the user focuses it. Default: `false`

Flashes the window briefly to get the user's attention.
If `untilFocused` is set, the window keeps flashing until the user focuses it.

### window.stopFlashing()

Stops the window from flashing.

### window.destroyed

- `<boolean>`

Is `true` if the window is destroyed.
Don't use a destroyed window object any further.

### window.destroy()

Destroys the window.

### window.destroyGently()

Asks before destroying the window.
Unlike [destroy()](#windowdestroy), this function first makes the window emit the [`'beforeClose'`](#event-beforeclose) event, which lets you prevent the destruction.

## sdl.keyboard

There are three levels at which you can deal with the keyboard: physical keys ([scancodes](#enum-scancode)), virtual keys ([keys](#virtual-keys)), and text ([`'textInput'`](#event-textinput) events).

On the physical level, each physical key corresponds to a number, the key's scancode.
On any given keyboard, the same key always produces the same scancode.
If your application depends on the layout of the keyboard (for example using the "WASD" keys as a substitute for arrow keys), handle key events at this level, using the `scancode` property of [`'keyDown'`](#event-keydown) and [`'keyUp'`](#event-keyup) events.

Usually you should treat scancode values as arbitrary, but SDL provides a scancode enumeration with values based on the [USB usage page standard](https://www.usb.org/sites/default/files/documents/hut1_12v2.pdf), so if your keyboard is compatible you can derive some meaning from the scancodes.

More commonly, you don't care about the physical key itself but about the "meaning" associated with each key:
the character it produces ("a", "b", "@", " ", etc.) or the function it performs ("Esc", "F4", "Ctrl", etc.).
Your operating system provides a "keyboard mapping" that associates physical keys with their corresponding meaning.
When you change the keyboard mapping (for example by switching the language from English to German), the meaning of each key changes too (in the English-German example, the "y" and "z" keys switch).
SDL represents these meanings as [virtual key strings](#virtual-keys).
If your application depends on the meaning of individual keys, handle key events at this level, using the `key` property of [`'keyDown'`](#event-keydown) and [`'keyUp'`](#event-keyup) events.

Note that some physical keys have no well-defined meaning, and therefore no virtual key value.
Their key events have a `null` value for the `key` property.

But sometimes the application cares not about individual keys but about the text the user enters.
Consider what happens when a user on a Greek keyboard layout enters an accent mark "´" followed by the letter "α" to produce the character "ά": the user presses two keys but produces a single character.
Translating key presses to text manually is not a viable way to handle text input.
Instead, let the OS handle all the text logic, and get the final text by handling the resulting ([`'textInput'`](#event-textinput)) events.

### Virtual keys

String values that represent virtual keys in the context of the current keyboard mapping.
Note that some keys do not correspond to any virtual key.
A Key is either one of the values below __or__ any unicode character.
Keys that produce characters appear as that character.
All others appear as one of these values:

`'&&'`, `'+/-'`, `'||'`, `'00'`, `'000'`, `'again'`, `'alt'`, `'altErase'`, `'back'`, `'backspace'`, `'binary'`, `'bookmarks'`, `'call'`, `'cancel'`, `'capsLock'`, `'channelDown'`, `'channelUp'`, `'clear'`, `'clear/again'`, `'clearEntry'`, `'close'`, `'command'`, `'compose'`, `'copy'`, `'crSel'`, `'ctrl'`, `'currencySubUnit'`, `'currencyUnit'`, `'cut'`, `'decimal'`, `'decimalSeparator'`, `'delete'`, `'down'`, `'eject'`, `'end'`, `'endCall'`, `'escape'`, `'execute'`, `'exit'`, `'exSel'`, `'f1'`, `'f2'`, `'f3'`, `'f4'`, `'f5'`, `'f6'`, `'f7'`, `'f8'`, `'f9'`, `'f10'`, `'f11'`, `'f12'`, `'f13'`, `'f14'`, `'f15'`, `'f16'`, `'f17'`, `'f18'`, `'f19'`, `'f20'`, `'f21'`, `'f22'`, `'f23'`, `'f24'`, `'find'`, `'forward'`, `'front'`, `'gui'`, `'help'`, `'hexadecimal'`, `'home'`, `'hyper'`, `'insert'`, `'international1'`, `'international2'`, `'international3'`, `'international4'`, `'international5'`, `'international6'`, `'international7'`, `'international8'`, `'international9'`, `'language1'`, `'language2'`, `'language3'`, `'language4'`, `'language5'`, `'language6'`, `'language7'`, `'language8'`, `'language9'`, `'left'`, `'leftTab'`, `'level5Shift'`, `'mediaFastForward'`, `'mediaPause'`, `'mediaPlay'`, `'mediaPlayPause'`, `'mediaRecord'`, `'mediaRewind'`, `'mediaSelect'`, `'mediaStop'`, `'mediaTrackNext'`, `'mediaTrackPrevious'`, `'memAdd'`, `'memClear'`, `'memDivide'`, `'memMultiply'`, `'memRecall'`, `'memStore'`, `'memSubtract'`, `'menu'`, `'meta'`, `'modeSwitch'`, `'mute'`, `'new'`, `'nonUsBackslash'`, `'numlock'`, `'octal'`, `'open'`, `'oper'`, `'option'`, `'out'`, `'pageDown'`, `'pageUp'`, `'paste'`, `'pause'`, `'power'`, `'print'`, `'printScreen'`, `'properties'`, `'refresh'`, `'return'`, `'right'`, `'save'`, `'scrollLock'`, `'search'`, `'select'`, `'separator'`, `'shift'`, `'sleep'`, `'softLeft'`, `'softRight'`, `'stop'`, `'sysReq'`, `'tab'`, `'thousandsSeparator'`, `'undo'`, `'up'`, `'volumeDown'`, `'volumeUp'`, `'wake'`, `'windows'`, `'xor'`.

The modifier keys use the platform's own names: the GUI keys are reported as `'windows'` on Windows and as `'command'` on macOS, and the Alt keys as `'option'` on macOS. Everywhere else they are `'gui'` and `'alt'`.

### Enum: SCANCODE

Represents physical keys on the keyboard.
The same key always produces the same scancode.
Values are based on the [USB usage page standard](https://www.usb.org/sites/default/files/documents/hut1_12v2.pdf).

<details>

  <summary>Click to expand table</summary>

  | Value                                      | Corresponding `SDL_Scancode`      | Comment                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
  | ---                                        | ---                               | ---                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
  | `sdl.keyboard.SCANCODE.A`                  | `SDL_SCANCODE_A`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.B`                  | `SDL_SCANCODE_B`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.C`                  | `SDL_SCANCODE_C`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.D`                  | `SDL_SCANCODE_D`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.E`                  | `SDL_SCANCODE_E`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.F`                  | `SDL_SCANCODE_F`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.G`                  | `SDL_SCANCODE_G`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.H`                  | `SDL_SCANCODE_H`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.I`                  | `SDL_SCANCODE_I`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.J`                  | `SDL_SCANCODE_J`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.K`                  | `SDL_SCANCODE_K`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.L`                  | `SDL_SCANCODE_L`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.M`                  | `SDL_SCANCODE_M`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.N`                  | `SDL_SCANCODE_N`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.O`                  | `SDL_SCANCODE_O`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.P`                  | `SDL_SCANCODE_P`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.Q`                  | `SDL_SCANCODE_Q`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.R`                  | `SDL_SCANCODE_R`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.S`                  | `SDL_SCANCODE_S`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.T`                  | `SDL_SCANCODE_T`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.U`                  | `SDL_SCANCODE_U`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.V`                  | `SDL_SCANCODE_V`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.W`                  | `SDL_SCANCODE_W`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.X`                  | `SDL_SCANCODE_X`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.Y`                  | `SDL_SCANCODE_Y`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.Z`                  | `SDL_SCANCODE_Z`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.1`                  | `SDL_SCANCODE_1`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.2`                  | `SDL_SCANCODE_2`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.3`                  | `SDL_SCANCODE_3`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.4`                  | `SDL_SCANCODE_4`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.5`                  | `SDL_SCANCODE_5`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.6`                  | `SDL_SCANCODE_6`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.7`                  | `SDL_SCANCODE_7`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.8`                  | `SDL_SCANCODE_8`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.9`                  | `SDL_SCANCODE_9`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.0`                  | `SDL_SCANCODE_0`                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.RETURN`             | `SDL_SCANCODE_RETURN`             |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.ESCAPE`             | `SDL_SCANCODE_ESCAPE`             |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.BACKSPACE`          | `SDL_SCANCODE_BACKSPACE`          |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.TAB`                | `SDL_SCANCODE_TAB`                |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.SPACE`              | `SDL_SCANCODE_SPACE`              |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.MINUS`              | `SDL_SCANCODE_MINUS`              |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.EQUALS`             | `SDL_SCANCODE_EQUALS`             |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.LEFTBRACKET`        | `SDL_SCANCODE_LEFTBRACKET`        |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.RIGHTBRACKET`       | `SDL_SCANCODE_RIGHTBRACKET`       |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.BACKSLASH`          | `SDL_SCANCODE_BACKSLASH`          | Located at the lower left of the return key on ISO keyboards and at the right end of the QWERTY row on ANSI keyboards. Produces REVERSE SOLIDUS (backslash) and VERTICAL LINE in a US layout, REVERSE SOLIDUS and VERTICAL LINE in a UK Mac layout, NUMBER SIGN and TILDE in a UK Windows layout, DOLLAR SIGN and POUND SIGN in a Swiss German layout, NUMBER SIGN and APOSTROPHE in a German layout, GRAVE ACCENT and POUND SIGN in a French Mac layout, and ASTERISK and MICRO SIGN in a French Windows layout.                                                                                                                                                                                                     |
  | `sdl.keyboard.SCANCODE.NONUSHASH`          | `SDL_SCANCODE_NONUSHASH`          | ISO USB keyboards actually use this code instead of 49 for the same key, but all OSes I've seen treat the two codes identically. So, as an implementor, unless your keyboard generates both of those codes and your OS treats them differently, you should generate SDL_SCANCODE_BACKSLASH instead of this code. As a user, you should not rely on this code because SDL will never generate it with most (all?) keyboards.                                                                                                                                                                                                                                                                                           |
  | `sdl.keyboard.SCANCODE.SEMICOLON`          | `SDL_SCANCODE_SEMICOLON`          |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.APOSTROPHE`         | `SDL_SCANCODE_APOSTROPHE`         |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.GRAVE`              | `SDL_SCANCODE_GRAVE`              | Located in the top left corner (on both ANSI and ISO keyboards). Produces GRAVE ACCENT and TILDE in a US Windows layout and in US and UK Mac layouts on ANSI keyboards, GRAVE ACCENT and NOT SIGN in a UK Windows layout, SECTION SIGN and PLUS-MINUS SIGN in US and UK Mac layouts on ISO keyboards, SECTION SIGN and DEGREE SIGN in a Swiss German layout (Mac: only on ISO keyboards), CIRCUMFLEX ACCENT and DEGREE SIGN in a German layout (Mac: only on ISO keyboards), SUPERSCRIPT TWO and TILDE in a French Windows layout, COMMERCIAL AT and NUMBER SIGN in a French Mac layout on ISO keyboards, and LESS-THAN SIGN and GREATER-THAN SIGN in a Swiss German, German, or French Mac layout on ANSI keyboards. |
  | `sdl.keyboard.SCANCODE.COMMA`              | `SDL_SCANCODE_COMMA`              |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.PERIOD`             | `SDL_SCANCODE_PERIOD`             |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.SLASH`              | `SDL_SCANCODE_SLASH`              |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.CAPSLOCK`           | `SDL_SCANCODE_CAPSLOCK`           |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.F1`                 | `SDL_SCANCODE_F1`                 |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.F2`                 | `SDL_SCANCODE_F2`                 |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.F3`                 | `SDL_SCANCODE_F3`                 |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.F4`                 | `SDL_SCANCODE_F4`                 |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.F5`                 | `SDL_SCANCODE_F5`                 |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.F6`                 | `SDL_SCANCODE_F6`                 |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.F7`                 | `SDL_SCANCODE_F7`                 |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.F8`                 | `SDL_SCANCODE_F8`                 |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.F9`                 | `SDL_SCANCODE_F9`                 |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.F10`                | `SDL_SCANCODE_F10`                |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.F11`                | `SDL_SCANCODE_F11`                |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.F12`                | `SDL_SCANCODE_F12`                |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.PRINTSCREEN`        | `SDL_SCANCODE_PRINTSCREEN`        |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.SCROLLLOCK`         | `SDL_SCANCODE_SCROLLLOCK`         |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.PAUSE`              | `SDL_SCANCODE_PAUSE`              |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.INSERT`             | `SDL_SCANCODE_INSERT`             | insert on PC, help on some Mac keyboards                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
  | `sdl.keyboard.SCANCODE.HOME`               | `SDL_SCANCODE_HOME`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.PAGEUP`             | `SDL_SCANCODE_PAGEUP`             |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.DELETE`             | `SDL_SCANCODE_DELETE`             |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.END`                | `SDL_SCANCODE_END`                |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.PAGEDOWN`           | `SDL_SCANCODE_PAGEDOWN`           |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.RIGHT`              | `SDL_SCANCODE_RIGHT`              |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.LEFT`               | `SDL_SCANCODE_LEFT`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.DOWN`               | `SDL_SCANCODE_DOWN`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.UP`                 | `SDL_SCANCODE_UP`                 |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.NUMLOCKCLEAR`       | `SDL_SCANCODE_NUMLOCKCLEAR`       | num lock on PC, clear on Mac keyboards                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
  | `sdl.keyboard.SCANCODE.KP_DIVIDE`          | `SDL_SCANCODE_KP_DIVIDE`          |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_MULTIPLY`        | `SDL_SCANCODE_KP_MULTIPLY`        |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_MINUS`           | `SDL_SCANCODE_KP_MINUS`           |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_PLUS`            | `SDL_SCANCODE_KP_PLUS`            |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_ENTER`           | `SDL_SCANCODE_KP_ENTER`           |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_1`               | `SDL_SCANCODE_KP_1`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_2`               | `SDL_SCANCODE_KP_2`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_3`               | `SDL_SCANCODE_KP_3`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_4`               | `SDL_SCANCODE_KP_4`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_5`               | `SDL_SCANCODE_KP_5`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_6`               | `SDL_SCANCODE_KP_6`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_7`               | `SDL_SCANCODE_KP_7`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_8`               | `SDL_SCANCODE_KP_8`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_9`               | `SDL_SCANCODE_KP_9`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_0`               | `SDL_SCANCODE_KP_0`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_PERIOD`          | `SDL_SCANCODE_KP_PERIOD`          |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.NONUSBACKSLASH`     | `SDL_SCANCODE_NONUSBACKSLASH`     | This is the additional key that ISO keyboards have over ANSI ones, located between left shift and Y. Produces GRAVE ACCENT and TILDE in a US or UK Mac layout, REVERSE SOLIDUS (backslash) and VERTICAL LINE in a US or UK Windows layout, and LESS-THAN SIGN and GREATER-THAN SIGN in a Swiss German, German, or French layout.                                                                                                                                                                                                                                                                                                                                                                                      |
  | `sdl.keyboard.SCANCODE.APPLICATION`        | `SDL_SCANCODE_APPLICATION`        | windows contextual menu, compose                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
  | `sdl.keyboard.SCANCODE.POWER`              | `SDL_SCANCODE_POWER`              | The USB document says this is a status flag, not a physical key - but some Mac keyboards do have a power key.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
  | `sdl.keyboard.SCANCODE.KP_EQUALS`          | `SDL_SCANCODE_KP_EQUALS`          |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.F13`                | `SDL_SCANCODE_F13`                |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.F14`                | `SDL_SCANCODE_F14`                |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.F15`                | `SDL_SCANCODE_F15`                |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.F16`                | `SDL_SCANCODE_F16`                |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.F17`                | `SDL_SCANCODE_F17`                |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.F18`                | `SDL_SCANCODE_F18`                |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.F19`                | `SDL_SCANCODE_F19`                |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.F20`                | `SDL_SCANCODE_F20`                |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.F21`                | `SDL_SCANCODE_F21`                |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.F22`                | `SDL_SCANCODE_F22`                |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.F23`                | `SDL_SCANCODE_F23`                |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.F24`                | `SDL_SCANCODE_F24`                |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.EXECUTE`            | `SDL_SCANCODE_EXECUTE`            |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.HELP`               | `SDL_SCANCODE_HELP`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.MENU`               | `SDL_SCANCODE_MENU`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.SELECT`             | `SDL_SCANCODE_SELECT`             |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.STOP`               | `SDL_SCANCODE_STOP`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.AGAIN`              | `SDL_SCANCODE_AGAIN`              | redo                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
  | `sdl.keyboard.SCANCODE.UNDO`               | `SDL_SCANCODE_UNDO`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.CUT`                | `SDL_SCANCODE_CUT`                |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.COPY`               | `SDL_SCANCODE_COPY`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.PASTE`              | `SDL_SCANCODE_PASTE`              |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.FIND`               | `SDL_SCANCODE_FIND`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.MUTE`               | `SDL_SCANCODE_MUTE`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.VOLUMEUP`           | `SDL_SCANCODE_VOLUMEUP`           |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.VOLUMEDOWN`         | `SDL_SCANCODE_VOLUMEDOWN`         |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_COMMA`           | `SDL_SCANCODE_KP_COMMA`           |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_EQUALSAS400`     | `SDL_SCANCODE_KP_EQUALSAS400`     |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.INTERNATIONAL1`     | `SDL_SCANCODE_INTERNATIONAL1`     | used on Asian keyboards, see footnotes in USB doc                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
  | `sdl.keyboard.SCANCODE.INTERNATIONAL2`     | `SDL_SCANCODE_INTERNATIONAL2`     |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.INTERNATIONAL3`     | `SDL_SCANCODE_INTERNATIONAL3`     | Yen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
  | `sdl.keyboard.SCANCODE.INTERNATIONAL4`     | `SDL_SCANCODE_INTERNATIONAL4`     |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.INTERNATIONAL5`     | `SDL_SCANCODE_INTERNATIONAL5`     |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.INTERNATIONAL6`     | `SDL_SCANCODE_INTERNATIONAL6`     |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.INTERNATIONAL7`     | `SDL_SCANCODE_INTERNATIONAL7`     |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.INTERNATIONAL8`     | `SDL_SCANCODE_INTERNATIONAL8`     |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.INTERNATIONAL9`     | `SDL_SCANCODE_INTERNATIONAL9`     |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.LANG1`              | `SDL_SCANCODE_LANG1`              | Hangul/English toggle                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
  | `sdl.keyboard.SCANCODE.LANG2`              | `SDL_SCANCODE_LANG2`              | Hanja conversion                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
  | `sdl.keyboard.SCANCODE.LANG3`              | `SDL_SCANCODE_LANG3`              | Katakana                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
  | `sdl.keyboard.SCANCODE.LANG4`              | `SDL_SCANCODE_LANG4`              | Hiragana                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
  | `sdl.keyboard.SCANCODE.LANG5`              | `SDL_SCANCODE_LANG5`              | Zenkaku/Hankaku                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.LANG6`              | `SDL_SCANCODE_LANG6`              |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.LANG7`              | `SDL_SCANCODE_LANG7`              |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.LANG8`              | `SDL_SCANCODE_LANG8`              |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.LANG9`              | `SDL_SCANCODE_LANG9`              |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.ALTERASE`           | `SDL_SCANCODE_ALTERASE`           | Erase-Eaze                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
  | `sdl.keyboard.SCANCODE.SYSREQ`             | `SDL_SCANCODE_SYSREQ`             |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.CANCEL`             | `SDL_SCANCODE_CANCEL`             |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.CLEAR`              | `SDL_SCANCODE_CLEAR`              |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.PRIOR`              | `SDL_SCANCODE_PRIOR`              |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.RETURN2`            | `SDL_SCANCODE_RETURN2`            |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.SEPARATOR`          | `SDL_SCANCODE_SEPARATOR`          |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.OUT`                | `SDL_SCANCODE_OUT`                |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.OPER`               | `SDL_SCANCODE_OPER`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.CLEARAGAIN`         | `SDL_SCANCODE_CLEARAGAIN`         |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.CRSEL`              | `SDL_SCANCODE_CRSEL`              |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.EXSEL`              | `SDL_SCANCODE_EXSEL`              |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.FRONT`              | `SDL_SCANCODE_FRONT`              |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_00`              | `SDL_SCANCODE_KP_00`              |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_000`             | `SDL_SCANCODE_KP_000`             |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.THOUSANDSSEPARATOR` | `SDL_SCANCODE_THOUSANDSSEPARATOR` |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.DECIMALSEPARATOR`   | `SDL_SCANCODE_DECIMALSEPARATOR`   |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.CURRENCYUNIT`       | `SDL_SCANCODE_CURRENCYUNIT`       |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.CURRENCYSUBUNIT`    | `SDL_SCANCODE_CURRENCYSUBUNIT`    |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_LEFTPAREN`       | `SDL_SCANCODE_KP_LEFTPAREN`       |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_RIGHTPAREN`      | `SDL_SCANCODE_KP_RIGHTPAREN`      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_LEFTBRACE`       | `SDL_SCANCODE_KP_LEFTBRACE`       |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_RIGHTBRACE`      | `SDL_SCANCODE_KP_RIGHTBRACE`      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_TAB`             | `SDL_SCANCODE_KP_TAB`             |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_BACKSPACE`       | `SDL_SCANCODE_KP_BACKSPACE`       |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_A`               | `SDL_SCANCODE_KP_A`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_B`               | `SDL_SCANCODE_KP_B`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_C`               | `SDL_SCANCODE_KP_C`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_D`               | `SDL_SCANCODE_KP_D`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_E`               | `SDL_SCANCODE_KP_E`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_F`               | `SDL_SCANCODE_KP_F`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_XOR`             | `SDL_SCANCODE_KP_XOR`             |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_POWER`           | `SDL_SCANCODE_KP_POWER`           |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_PERCENT`         | `SDL_SCANCODE_KP_PERCENT`         |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_LESS`            | `SDL_SCANCODE_KP_LESS`            |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_GREATER`         | `SDL_SCANCODE_KP_GREATER`         |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_AMPERSAND`       | `SDL_SCANCODE_KP_AMPERSAND`       |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_DBLAMPERSAND`    | `SDL_SCANCODE_KP_DBLAMPERSAND`    |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_VERTICALBAR`     | `SDL_SCANCODE_KP_VERTICALBAR`     |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_DBLVERTICALBAR`  | `SDL_SCANCODE_KP_DBLVERTICALBAR`  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_COLON`           | `SDL_SCANCODE_KP_COLON`           |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_HASH`            | `SDL_SCANCODE_KP_HASH`            |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_SPACE`           | `SDL_SCANCODE_KP_SPACE`           |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_AT`              | `SDL_SCANCODE_KP_AT`              |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_EXCLAM`          | `SDL_SCANCODE_KP_EXCLAM`          |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_MEMSTORE`        | `SDL_SCANCODE_KP_MEMSTORE`        |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_MEMRECALL`       | `SDL_SCANCODE_KP_MEMRECALL`       |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_MEMCLEAR`        | `SDL_SCANCODE_KP_MEMCLEAR`        |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_MEMADD`          | `SDL_SCANCODE_KP_MEMADD`          |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_MEMSUBTRACT`     | `SDL_SCANCODE_KP_MEMSUBTRACT`     |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_MEMMULTIPLY`     | `SDL_SCANCODE_KP_MEMMULTIPLY`     |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_MEMDIVIDE`       | `SDL_SCANCODE_KP_MEMDIVIDE`       |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_PLUSMINUS`       | `SDL_SCANCODE_KP_PLUSMINUS`       |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_CLEAR`           | `SDL_SCANCODE_KP_CLEAR`           |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_CLEARENTRY`      | `SDL_SCANCODE_KP_CLEARENTRY`      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_BINARY`          | `SDL_SCANCODE_KP_BINARY`          |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_OCTAL`           | `SDL_SCANCODE_KP_OCTAL`           |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_DECIMAL`         | `SDL_SCANCODE_KP_DECIMAL`         |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.KP_HEXADECIMAL`     | `SDL_SCANCODE_KP_HEXADECIMAL`     |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.LCTRL`              | `SDL_SCANCODE_LCTRL`              |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.LSHIFT`             | `SDL_SCANCODE_LSHIFT`             |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.LALT`               | `SDL_SCANCODE_LALT`               | alt, option                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
  | `sdl.keyboard.SCANCODE.LGUI`               | `SDL_SCANCODE_LGUI`               | windows, command (apple), meta                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
  | `sdl.keyboard.SCANCODE.RCTRL`              | `SDL_SCANCODE_RCTRL`              |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.RSHIFT`             | `SDL_SCANCODE_RSHIFT`             |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.RALT`               | `SDL_SCANCODE_RALT`               | alt gr, option                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
  | `sdl.keyboard.SCANCODE.RGUI`               | `SDL_SCANCODE_RGUI`               | windows, command (apple), meta                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
  | `sdl.keyboard.SCANCODE.MODE`               | `SDL_SCANCODE_MODE`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.MEDIA_NEXT_TRACK`  | `SDL_SCANCODE_MEDIA_NEXT_TRACK`          |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.MEDIA_PREVIOUS_TRACK` | `SDL_SCANCODE_MEDIA_PREVIOUS_TRACK`          |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.MEDIA_STOP`        | `SDL_SCANCODE_MEDIA_STOP`          |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.MEDIA_PLAY`        | `SDL_SCANCODE_MEDIA_PLAY`          |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.MEDIA_SELECT`      | `SDL_SCANCODE_MEDIA_SELECT`        |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.AC_SEARCH`          | `SDL_SCANCODE_AC_SEARCH`          |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.AC_HOME`            | `SDL_SCANCODE_AC_HOME`            |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.AC_BACK`            | `SDL_SCANCODE_AC_BACK`            |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.AC_FORWARD`         | `SDL_SCANCODE_AC_FORWARD`         |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.AC_STOP`            | `SDL_SCANCODE_AC_STOP`            |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.AC_REFRESH`         | `SDL_SCANCODE_AC_REFRESH`         |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.AC_BOOKMARKS`       | `SDL_SCANCODE_AC_BOOKMARKS`       |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.MEDIA_EJECT`       | `SDL_SCANCODE_MEDIA_EJECT`        |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.SLEEP`              | `SDL_SCANCODE_SLEEP`              |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.WAKE`               | `SDL_SCANCODE_WAKE`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.CHANNEL_INCREMENT`  | `SDL_SCANCODE_CHANNEL_INCREMENT`  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.CHANNEL_DECREMENT`  | `SDL_SCANCODE_CHANNEL_DECREMENT`  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.MEDIA_PAUSE`        | `SDL_SCANCODE_MEDIA_PAUSE`        |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.MEDIA_RECORD`       | `SDL_SCANCODE_MEDIA_RECORD`       |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.MEDIA_PLAY_PAUSE`   | `SDL_SCANCODE_MEDIA_PLAY_PAUSE`   |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.MEDIA_REWIND`      | `SDL_SCANCODE_MEDIA_REWIND`       |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.MEDIA_FAST_FORWARD` | `SDL_SCANCODE_MEDIA_FAST_FORWARD` |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.AC_NEW`             | `SDL_SCANCODE_AC_NEW`             |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.AC_OPEN`            | `SDL_SCANCODE_AC_OPEN`            |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.AC_CLOSE`           | `SDL_SCANCODE_AC_CLOSE`           |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.AC_EXIT`            | `SDL_SCANCODE_AC_EXIT`            |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.AC_SAVE`            | `SDL_SCANCODE_AC_SAVE`            |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.AC_PRINT`           | `SDL_SCANCODE_AC_PRINT`           |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.AC_PROPERTIES`      | `SDL_SCANCODE_AC_PROPERTIES`      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.SOFTLEFT`           | `SDL_SCANCODE_SOFTLEFT`           |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.SOFTRIGHT`          | `SDL_SCANCODE_SOFTRIGHT`          |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.CALL`               | `SDL_SCANCODE_CALL`               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
  | `sdl.keyboard.SCANCODE.ENDCALL`            | `SDL_SCANCODE_ENDCALL`            |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |

</details>

### Event: 'keymapChange'

Fired when a system event, such as a change of input language or keyboard layout, changes the keymap.
After this event, the correspondence between physical and logical keys might differ.
Assume that any earlier results from [`getKey()`](#sdlkeyboardgetkeyscancode) or [`getScancode()`](#sdlkeyboardgetscancodekey) are no longer valid.

### sdl.keyboard.isAvailable()

- Returns: `<boolean>` `true` if the video subsystem is available, `false` otherwise.

Tries to initialize the subsystem if that hasn't happened yet.
Returns `false` if the initialization fails, or if the subsystem can't be used from the current thread.

### sdl.keyboard.getKey(scancode)

- `scancode: `[`<Scancode>`](#enum-scancode)
- Returns: [`<Key>`](#virtual-keys)`|<null>`

Maps a scancode to the corresponding key based on the current keyboard mapping.
Returns `null` if the scancode corresponds to no key in the current mapping.

Throws if `scancode` is not an integer from `0` to `511`.

### sdl.keyboard.getScancode(key)

- `key: `[`<Key>`](#virtual-keys)
- Returns: [`<Scancode>`](#enum-scancode)`|<null>`

Maps a key to the corresponding scancode based on the current keyboard mapping.
Returns `null` if the key corresponds to no scancode in the current mapping.
If the key is typed together with a modifier, this returns the scancode of the key it is typed on, so on a US layout `getScancode('?')` is the scancode of `/` and `getKey(getScancode('?'))` is `'/'`.
If multiple physical keys produce the same virtual key, this returns only the first one.

Throws if `key` is not a valid [`Key`](#virtual-keys).

### sdl.keyboard.getState()

- Returns: `<Uint8Array>` an array representing the state of each key.

Index the returned array with [`Scancode`](#enum-scancode) values.
Each value is `1` if the corresponding key is pressed and `0` otherwise.

## sdl.mouse

### Enum: BUTTON

Represents the buttons on a mouse.
A mouse can have many buttons, but this enum covers the five most common ones.

| Value                     | Corresponding `SDL_BUTTON_*` |
| ---                       | ---                          |
| `sdl.mouse.BUTTON.LEFT`   | `SDL_BUTTON_LEFT`            |
| `sdl.mouse.BUTTON.MIDDLE` | `SDL_BUTTON_MIDDLE`          |
| `sdl.mouse.BUTTON.RIGHT`  | `SDL_BUTTON_RIGHT`           |
| `sdl.mouse.BUTTON.X1`     | `SDL_BUTTON_X1`              |
| `sdl.mouse.BUTTON.X2`     | `SDL_BUTTON_X2`              |

### sdl.mouse.isAvailable()

- Returns: `<boolean>` `true` if the video subsystem is available, `false` otherwise.

Tries to initialize the subsystem if that hasn't happened yet.
Returns `false` if the initialization fails, or if the subsystem can't be used from the current thread.

### sdl.mouse.getButton(button)

- `button: <number>` The index of the button, from `1` to `32`. Indices `1` to `3` correspond to the left, middle, and right buttons, and `4` and `5` to the X1 and X2 buttons.
- Returns: `<boolean>` Is `true` if the button is pressed.

Reports whether a single mouse button is pressed.

### sdl.mouse.position

- `<object>`
  - `x: <number>` The x position of the mouse in points, relative to the screen.
  - `y: <number>` The y position of the mouse in points, relative to the screen.

Reports where the mouse is on the screen.

### sdl.mouse.setPosition(x, y)

- `x: <number>` The new x position of the mouse in points, relative to the screen. Must fit in a 32-bit float. May be fractional.
- `y: <number>` The new y position of the mouse in points, relative to the screen. Must fit in a 32-bit float. May be fractional.

Moves the mouse to the given position.

### sdl.mouse.setCursor(cursor)

- `cursor: <MouseCursor>` The icon to use for the cursor.

Changes the icon that the mouse cursor shows.

Possible values for `cursor` are:

| Value          | Corresponding `SDL_SystemCursor`  | Description                                              |
| ---            | ---                               | ---                                                      |
| `'default'`    | `SDL_SYSTEM_CURSOR_DEFAULT`       | default cursor, usually an arrow                         |
| `'text'`       | `SDL_SYSTEM_CURSOR_TEXT`          | text selection, usually an i-beam                        |
| `'wait'`       | `SDL_SYSTEM_CURSOR_WAIT`          | wait                                                     |
| `'crosshair'`  | `SDL_SYSTEM_CURSOR_CROSSHAIR`     | crosshair                                                |
| `'progress'`   | `SDL_SYSTEM_CURSOR_PROGRESS`      | program is busy but still interactive, usually an arrow with a small wait cursor |
| `'nwseResize'` | `SDL_SYSTEM_CURSOR_NWSE_RESIZE`   | double arrow pointing northwest and southeast            |
| `'neswResize'` | `SDL_SYSTEM_CURSOR_NESW_RESIZE`   | double arrow pointing northeast and southwest            |
| `'ewResize'`   | `SDL_SYSTEM_CURSOR_EW_RESIZE`     | double arrow pointing west and east                      |
| `'nsResize'`   | `SDL_SYSTEM_CURSOR_NS_RESIZE`     | double arrow pointing north and south                    |
| `'move'`       | `SDL_SYSTEM_CURSOR_MOVE`          | four pointed arrow pointing north, south, east, and west |
| `'notAllowed'` | `SDL_SYSTEM_CURSOR_NOT_ALLOWED`   | slashed circle or crossbones                             |
| `'pointer'`    | `SDL_SYSTEM_CURSOR_POINTER`       | pointer that indicates a link, usually a hand            |
| `'nwResize'`   | `SDL_SYSTEM_CURSOR_NW_RESIZE`     | window resize, top-left                                  |
| `'nResize'`    | `SDL_SYSTEM_CURSOR_N_RESIZE`      | window resize, top                                       |
| `'neResize'`   | `SDL_SYSTEM_CURSOR_NE_RESIZE`     | window resize, top-right                                 |
| `'eResize'`    | `SDL_SYSTEM_CURSOR_E_RESIZE`      | window resize, right                                     |
| `'seResize'`   | `SDL_SYSTEM_CURSOR_SE_RESIZE`     | window resize, bottom-right                              |
| `'sResize'`    | `SDL_SYSTEM_CURSOR_S_RESIZE`      | window resize, bottom                                    |
| `'swResize'`   | `SDL_SYSTEM_CURSOR_SW_RESIZE`     | window resize, bottom-left                               |
| `'wResize'`    | `SDL_SYSTEM_CURSOR_W_RESIZE`      | window resize, left                                      |

### sdl.mouse.resetCursor()

Switches back to the default cursor.

### sdl.mouse.setCursorImage(width, height, stride, format, buffer, x, y)

- `width, height, stride, format, buffer: `[`<Image>`](#image-data) The image to use as a cursor.
- `x: <number>` The x position of the cursor image's hotspot in pixels. Must be an integer from `0` to `width - 1`.
- `y: <number>` The y position of the cursor image's hotspot in pixels. Must be an integer from `0` to `height - 1`.

Makes an image the mouse cursor.
The hotspot is the pixel that counts as being under the mouse, so `x` must be from `0` to `width - 1` and `y` from `0` to `height - 1`.

Accepts only RGB [pixel formats](#pixel-formats); YUV formats throw.

### sdl.mouse.showCursor([show])

- `show: <boolean>` If `true` then the mouse cursor is made visible. Default: `true`

Shows or hides the mouse cursor.

### sdl.mouse.hideCursor()

Equivalent to [`sdl.mouse.showCursor(false)`](#sdlmouseshowcursorshow).

### sdl.mouse.redrawCursor()

Forces the cursor to redraw.

### sdl.mouse.captured

- `<boolean>`

Is `true` if you have requested a mouse capture with [`sdl.mouse.capture()`](#sdlmousecapturecapture).
[`window.mouseCaptured`](#windowmousecaptured) reports whether a window currently holds the capture.

### sdl.mouse.capture([capture])

- `capture: <boolean>` If `true` requests that the mouse be captured, if `false` withdraws the request. Default: `true`

While the mouse is captured, you keep receiving mouse events even when the mouse is not over a window.
Use this for short-lived operations such as dragging.
SDL already captures the mouse while a button is held down over a window, so drags that last as long as a button is held need no explicit capture.
To lock the cursor to the window for FPS-style camera controls, use [`window.setRelativeMouseMode()`](#windowsetrelativemousemoderelative).

The request is global, not tied to a particular window.
It stays in effect until you call `sdl.mouse.capture(false)`, and meanwhile SDL captures the mouse for whichever window it is over.
If SDL releases the capture (see [`window.mouseCaptured`](#windowmousecaptured)) and the mouse later enters a different window, SDL captures that window instead.

The call throws if no window has keyboard focus, or if the video driver doesn't support mouse capture.

### sdl.mouse.uncapture()

Equivalent to [`sdl.mouse.capture(false)`](#sdlmousecapturecapture).

## sdl.touch

### sdl.touch.isAvailable()

- Returns: `<boolean>` `true` if the video subsystem is available, `false` otherwise.

Tries to initialize the subsystem if that hasn't happened yet.
Returns `false` if the initialization fails, or if the subsystem can't be used from the current thread.

### sdl.touch.devices

- `<object>[]`
  - `id: <bigint>` The unique id for the device.
  - `name: <string>|<null>` The name of the device, or `null` if it can't be determined.
  - `type: <TouchDeviceType>|<null>` The type of the device, or `null` if it can't be determined.

Lists all the detected touch devices.
On some platforms SDL only sees a touch device after someone has used it.
Therefore the list might be empty although devices are available.
Once you have used every device at least once, the list is complete.

Possible values for `type` are `null` if it is unknown, or one of:

| Value                | Corresponding `SDL_TouchDeviceType`  |
| ---                  | ---                                  |
| `'direct'`           | `SDL_TOUCH_DEVICE_DIRECT`            |
| `'indirectAbsolute'` | `SDL_TOUCH_DEVICE_INDIRECT_ABSOLUTE` |
| `'indirectRelative'` | `SDL_TOUCH_DEVICE_INDIRECT_RELATIVE` |

// TODO Sample output

## sdl.joystick

### Hat positions

String values that represent the positions of a joystick hat.

| Value         | Corresponding `SDL_HAT_*` |
| ---           | ---                       |
| `'centered'`  | `SDL_HAT_CENTERED`        |
| `'up'`        | `SDL_HAT_UP`              |
| `'right'`     | `SDL_HAT_RIGHT`           |
| `'down'`      | `SDL_HAT_DOWN`            |
| `'left'`      | `SDL_HAT_LEFT`            |
| `'rightUp'`   | `SDL_HAT_RIGHTUP`         |
| `'rightDown'` | `SDL_HAT_RIGHTDOWN`       |
| `'leftUp'`    | `SDL_HAT_LEFTUP`          |
| `'leftDown'`  | `SDL_HAT_LEFTDOWN`        |

<a id="joystick-event-deviceadd"></a>

### Event: 'deviceAdd'

- `device: <object>`: An object from [`sdl.joystick.devices`](#sdljoystickdevices) for the device that caused the event.

Fired when a new joystick device becomes available.
Read [`sdl.joystick.devices`](#sdljoystickdevices) to get the new list of joystick devices.

<a id="joystick-event-deviceremove"></a>

### Event: 'deviceRemove'

- `device: <object>`: An object from [`sdl.joystick.devices`](#sdljoystickdevices) for the device that caused the event.

Fired when the system removes a joystick device.
Read [`sdl.joystick.devices`](#sdljoystickdevices) to get the new list of joystick devices.
When this event fires, the library automatically closes all instances opened from the removed device.

### sdl.joystick.isAvailable()

- Returns: `<boolean>` `true` if the joystick subsystem is available, `false` otherwise.

Tries to initialize the subsystem if that hasn't happened yet.
Returns `false` if the initialization fails, or if the subsystem can't be used from the current thread.

### sdl.joystick.devices

- `<object>[]`
  - `id: <number>` The unique id for the device.
  - `name: <string>|<null>` The name of the device.
  - `path: <string>|<null>` The implementation dependent path of the device, or `null` if it can't be determined.
  - `type: <JoystickType>|<null>` The type of the device, or `null` if it can't be determined.
  - `guid: <string>|<null>` The GUID of the device, or `null` if it can't be determined.
  - `vendor: <number>|<null>` The USB vendor ID of the device, or `null` if it can't be determined.
  - `product: <number>|<null>` The USB product ID of the device, or `null` if it can't be determined.
  - `version: <number>|<null>` The USB product version of the device, or `null` if it can't be determined.
  - `player: <number>|<null>` The player index for the device, or `null` if it can't be determined.

Lists all the detected joystick devices.

Possible values for `type` are `null` if it is unknown, or one of:

| Value              | Corresponding `SDL_JoystickType`   |
| ---                | ---                                |
| `'gamepad'`        | `SDL_JOYSTICK_TYPE_GAMEPAD`        |
| `'wheel'`          | `SDL_JOYSTICK_TYPE_WHEEL`          |
| `'arcadeStick'`    | `SDL_JOYSTICK_TYPE_ARCADE_STICK`   |
| `'flightStick'`    | `SDL_JOYSTICK_TYPE_FLIGHT_STICK`   |
| `'dancePad'`       | `SDL_JOYSTICK_TYPE_DANCE_PAD`      |
| `'guitar'`         | `SDL_JOYSTICK_TYPE_GUITAR`         |
| `'drumKit'`        | `SDL_JOYSTICK_TYPE_DRUM_KIT`       |
| `'arcadePad'`      | `SDL_JOYSTICK_TYPE_ARCADE_PAD`     |
| `'throttle'`       | `SDL_JOYSTICK_TYPE_THROTTLE`       |

Sample output:

```js
[
  {
    id: 0,
    name: 'DragonRise Inc. Generic USB Joystick',
    path: '/dev/input/event21',
    guid: '03000000790000000600000010010000',
    type: 'gamepad',
    vendor: 121,
    product: 6,
    version: 272,
    player: 0,
  },
]
```

### sdl.joystick.openDevice(device)

- `device: <object>` An object from [`sdl.joystick.devices`](#sdljoystickdevices), or a copy of one.
- Returns: [`<joystickInstance>`](#class-joystickinstance) the opened joystick device instance.

Opens a joystick device and returns its instance.

## class JoystickInstance

The API does not expose the `JoystickInstance` class, so you can't (and shouldn't) use it with the `new` operator.
Instead, [`sdl.joystick.openDevice()`](#sdljoystickopendevicedevice) returns objects of type `JoystickInstance`.

<a id="joystick-instance-event-axismotion"></a>

### Event: 'axisMotion'

- `axis: <number>` The index of the axis that moved.
- `value: <number>` The new axis position, normalized in the range from `-1` to `+1`.

Fired when one of the joystick's axes moves.

### Event: 'ballMotion'

- `ball: <number>` The index of the ball that moved.
- `x: <number>` The new x position of the ball.
- `y: <number>` The new y position of the ball.
- `dx: <number>` The horizontal motion of the ball since the last event.
- `dy: <number>` The vertical motion of the ball since the last event.

Fired when one of the joystick's balls moves.
Trackballs only report relative motion, so positions are the accumulated motion since the instance was opened.

<a id="joystick-instance-event-buttondown"></a>

### Event: 'buttonDown'

- `button: <number>` The index of the button that was pressed.

Fired when one of the joystick's buttons is pressed.

<a id="joystick-instance-event-buttonup"></a>

### Event: 'buttonUp'

- `button: <number>` The index of the button that was released.

Fired when one of the joystick's buttons is released.

### Event: 'hatMotion'

- `hat: <number>` The index of the hat that was moved.
- `value: `[`<HatPosition>`](#hat-positions)`|<null>` The new hat position, or `null` if SDL reports a position that isn't one of the known ones.

Fired when one of the joystick's hats is moved.

<a id="joystick-instance-event-power-update"></a>

### Event: 'powerUpdate'

- `power: <object>` The new power info.
  - `state: <string>|<null>` One of `'noBattery'`, `'battery'`, `'charging'`, `'charged'`. Is `null` if it can't be determined.
  - `percent: <number>|<null>` Percentage of battery life left, or `null` if not running on battery or if it can't be determined.

Fired when the joystick's power info changes.

<a id="joystick-instance-event-close"></a>

### Event: 'close'

Fired once the instance closes.
Handle cleanup here.

### joystickInstance.device

- `<object>`

The [device](#sdljoystickdevices) from which the instance was opened.

### joystickInstance.firmwareVersion

- `<number>|<null>`

The joystick's firmware version, or `null` if it is not available.

### joystickInstance.serialNumber

- `<string>|<null>`

The joystick's serial number, or `null` if it is not available.

### joystickInstance.axes

- `<number>[]`

An array of values, each holding the position of one of the joystick's axes.
The values are normalized to the range from `-1` to `+1`.
You may need to apply tolerances to these values to absorb jitter.

### joystickInstance.balls

- `<object>[]`
  - `x: <number>` The horizontal position of the joystick's ball.
  - `y: <number>` The vertical position of the joystick's ball.

An array of values, each holding the position of one of the joystick's balls.
Trackballs only report relative motion, so positions start at `0` when the instance opens and accumulate the motion reported since.

### joystickInstance.buttons

- `<boolean>[]`

An array of values, each holding the state of one of the joystick's buttons.
Each value is `true` if the button is pressed and `false` otherwise.

### joystickInstance.hats

- [`<HatPosition>`](#hat-positions)`|<null>[]`

An array of values, each holding the position of one of the joystick's hats, or `null` if SDL reports a position that isn't one of the known ones.

### joystickInstance.power

- `<object>`
  - `state: <string>|<null>` One of `'noBattery'`, `'battery'`, `'charging'`, `'charged'`. Is `null` if it can't be determined.
  - `percent: <number>|<null>` Percentage of battery life left, or `null` if not running on battery or if it can't be determined.

The joystick device's current power info.

### joystickInstance.setPlayer(player)

- `player: <number>` The player index to assign to the joystick. Must be a non-negative 32-bit integer.

Sets the joystick's player index and updates `player` on the device's objects in both [`sdl.joystick.devices`](#sdljoystickdevices) and [`sdl.gamepad.devices`](#sdlgamepaddevices).

### joystickInstance.resetPlayer()

Clears the player assignment and the player LED.

### joystickInstance.hasLed

- `<boolean>`

Is `true` if the joystick has a LED light whose color or brightness can be controlled.
This can change while the instance is open, for example when SDL switches a controller into an enhanced mode.

### joystickInstance.setLed(red, green, blue)

- `red: <number>` The red component of the led color, from `0` to `1`.
- `green: <number>` The green component of the led color, from `0` to `1`.
- `blue: <number>` The blue component of the led color, from `0` to `1`.

Sets the color of the joystick's LED light.
If the LED only supports brightness, the brightest of the three components is used.

Throws if the joystick has no LED (see [`joystickInstance.hasLed`](#joystickinstancehasled)).

### joystickInstance.hasRumble

- `<boolean>`

Is `true` if the joystick has rumble motors.
This can change while the instance is open, for example when SDL switches a controller into an enhanced mode.

### joystickInstance.rumble([lowFreqRumble[, highFreqRumble[, duration]]])

- `lowFreqRumble: <number>` The intensity of the low frequency rumble motor, from `0` to `1`. Default: `1`
- `highFreqRumble: <number>` The intensity of the high frequency rumble motor, from `0` to `1`. Default: `1`
- `duration: <number>` The duration of the rumble, in ms. Must be a non-negative 32-bit integer; `0` stops the rumble. Default: until stopped

Makes the joystick rumble for a set `duration`, or until stopped.
Passing `0` for both intensities, or `0` for `duration`, stops the rumble.

Calling this function again before `duration` runs out overrides the previous call.
The motors belong to the device, not the instance, so a call on any open [`JoystickInstance`](#class-joystickinstance) or [`GamepadInstance`](#class-gamepadinstance) of the same device overrides it, and closing the last open instance of the device stops it.

Throws if the joystick has no rumble motors (see [`joystickInstance.hasRumble`](#joystickinstancehasrumble)).

### joystickInstance.stopRumble()

Stops the joystick rumbling.
Equivalent to [`joystickInstance.rumble(0, 0)`](#joystickinstancerumblelowfreqrumble-highfreqrumble-duration).

### joystickInstance.hasRumbleTriggers

- `<boolean>`

Is `true` if the joystick has rumble motors on the triggers.
This can change while the instance is open, for example when SDL switches a controller into an enhanced mode.

### joystickInstance.rumbleTriggers([leftRumble[, rightRumble[, duration]]])

- `leftRumble: <number>` The intensity of the left trigger rumble motor, from `0` to `1`. Default: `1`
- `rightRumble: <number>` The intensity of the right trigger rumble motor, from `0` to `1`. Default: `1`
- `duration: <number>` The duration of the rumble, in ms. Must be a non-negative 32-bit integer; `0` stops the rumble. Default: until stopped

Makes the joystick triggers rumble for a set `duration`, or until stopped.
Passing `0` for both intensities, or `0` for `duration`, stops the rumble.

Calling this function again before `duration` runs out overrides the previous call.
The motors belong to the device, not the instance, so a call on any open [`JoystickInstance`](#class-joystickinstance) or [`GamepadInstance`](#class-gamepadinstance) of the same device overrides it, and closing the last open instance of the device stops it.

Throws if the joystick has no trigger rumble motors (see [`joystickInstance.hasRumbleTriggers`](#joystickinstancehasrumbletriggers)).

### joystickInstance.stopRumbleTriggers()

Stops the joystick trigger rumbling.
Equivalent to [`joystickInstance.rumbleTriggers(0, 0)`](#joystickinstancerumbletriggersleftrumble-rightrumble-duration).

### joystickInstance.closed

- `<boolean>`

Is `true` if the instance is closed.
Do not use a closed instance object any further.

### joystickInstance.close()

Closes the instance.

## sdl.gamepad

An SDL gamepad is an abstraction over [`joysticks`](#sdljoystick) based on the layout of the xbox360 controller: a dpad, two analog sticks, 4 face buttons on the right, shoulder buttons (two of which might be axes) and 3 buttons in the middle ("Start", "Back" and usually some kind of logo-button called "Guide").
The gamepad abstraction names axes and buttons by their position on every supported device, including devices that have a similar layout but different button labels, like the Playstation DualShock controller.
For example, `gamepadInstance.axes.leftStickX` is always the x-axis of the left analog stick, and `gamepadInstance.buttons.east` is always the rightmost of the 4 face buttons.
This lets you provide consistent input bindings, like "press the east button to jump, move around with the left analog stick".
To show the user which physical button that is, read [`gamepadInstance.buttonLabels`](#gamepadinstancebuttonlabels), which tells you what each face button is labeled on the device.
A plain joystick instance can't tell you which axis or button matches which physical axis or button on the device.

Because gamepads are an abstraction over joysticks, they operate on the same set of devices: a joystick device and a gamepad device with the same id refer to the same physical device.
A joystick device needs a "mapping" to also work as a gamepad device.
A mapping is a string that holds the device's GUID, its name, and a series of pairings between each joystick axis or button and the matching gamepad axis or button name.
See the [sample output](#sdlgamepaddevices) for an example.
SDL has good default gamepad mappings, but if you need more, the community maintains a database at [mdqinc/SDL_GameControllerDB](https://github.com/mdqinc/SDL_GameControllerDB).
Add its mappings like this:

```js
const url = 'https://raw.githubusercontent.com/mdqinc/SDL_GameControllerDB/master/gamecontrollerdb.txt'
const result = await fetch(url)
const text = await result.text()
const mappings = text.split('\n').filter((line) => line && !line.startsWith('#'))
sdl.gamepad.addMappings(mappings)
```

<a id="gamepad-event-deviceadd"></a>

### Event: 'deviceAdd'

- `device: <object>`: An object from [`sdl.gamepad.devices`](#sdlgamepaddevices) for the device that caused the event.

Fired when a new gamepad device becomes available.
Read [`sdl.gamepad.devices`](#sdlgamepaddevices) to get the new list of gamepad devices.

<a id="gamepad-event-deviceremove"></a>

### Event: 'deviceRemove'

- `device: <object>`: An object from [`sdl.gamepad.devices`](#sdlgamepaddevices) for the device that caused the event.

Fired when the system removes a gamepad device.
Read [`sdl.gamepad.devices`](#sdlgamepaddevices) to get the new list of gamepad devices.
When this event fires, the library automatically closes all instances opened from the removed device.

### sdl.gamepad.addMappings(mappings)

- `mappings: <string>[]` An array of mappings to register.

Registers new mappings for gamepads.
This may [remap](#event-remap) gamepad instances that are already open.
Mappings with a `platform:` field for a different platform are skipped.
If one of the mappings is invalid, the mappings before it in the array stay registered.

### sdl.gamepad.isAvailable()

- Returns: `<boolean>` `true` if the gamepad subsystem is available, `false` otherwise.

Tries to initialize the subsystem if that hasn't happened yet.
Returns `false` if the initialization fails, or if the subsystem can't be used from the current thread.

### sdl.gamepad.devices

- `<object>[]`
  - `id: <number>` The unique id for the device.
  - `name: <string>|<null>` The name of the device.
  - `path: <string>|<null>` The implementation dependent path of the device, or `null` if it can't be determined.
  - `type: <GamepadType>|<null>` The type of the device, or `null` if it can't be determined.
  - `guid: <string>|<null>` The GUID of the device, or `null` if it can't be determined.
  - `vendor: <number>|<null>` The USB vendor ID of the device, or `null` if it can't be determined.
  - `product: <number>|<null>` The USB product ID of the device, or `null` if it can't be determined.
  - `version: <number>|<null>` The USB product version of the device, or `null` if it can't be determined.
  - `player: <number>|<null>` The player index for the device, or `null` if it can't be determined.
  - `mapping: <string>|<null>` The axis and button mapping for the device, or `null` if it can't be determined.

Lists all the detected gamepad devices.

Possible values for `type` are `null` if it is unknown, or one of:

| Value                         | Corresponding `SDL_GamepadType`               |
| ---                           | ---                                           |
| `'standard'`                  | SDL_GAMEPAD_TYPE_STANDARD                     |
| `'xbox360'`                   | SDL_GAMEPAD_TYPE_XBOX360                      |
| `'xboxOne'`                   | SDL_GAMEPAD_TYPE_XBOXONE                      |
| `'ps3'`                       | SDL_GAMEPAD_TYPE_PS3                          |
| `'ps4'`                       | SDL_GAMEPAD_TYPE_PS4                          |
| `'ps5'`                       | SDL_GAMEPAD_TYPE_PS5                          |
| `'nintendoSwitchPro'`         | SDL_GAMEPAD_TYPE_NINTENDO_SWITCH_PRO          |
| `'nintendoSwitchJoyconLeft'`  | SDL_GAMEPAD_TYPE_NINTENDO_SWITCH_JOYCON_LEFT  |
| `'nintendoSwitchJoyconRight'` | SDL_GAMEPAD_TYPE_NINTENDO_SWITCH_JOYCON_RIGHT |
| `'nintendoSwitchJoyconPair'`  | SDL_GAMEPAD_TYPE_NINTENDO_SWITCH_JOYCON_PAIR  |
| `'gamecube'`                  | SDL_GAMEPAD_TYPE_GAMECUBE                     |
| `'steam'`                     | SDL_GAMEPAD_TYPE_STEAM                        |

Sample output:

```js
[
  {
    id: 0,
    name: 'DragonRise Inc. Generic USB Joystick',
    path: '/dev/input/event21',
    guid: '03000000790000000600000010010000',
    type: null,
    vendor: 121,
    product: 6,
    version: 272,
    player: 0,
    mapping: '03000000790000000600000010010000,DragonRise Inc. Generic USB Joystick,a:b2,b:b1,back:b8,dpdown:h0.4,dpleft:h0.8,dpright:h0.2,dpup:h0.1,leftshoulder:b4,leftstick:b10,lefttrigger:b6,leftx:a0,lefty:a1,rightshoulder:b5,rightstick:b11,righttrigger:b7,rightx:a3,righty:a4,start:b9,x:b3,y:b0,',
  },
]
```

### sdl.gamepad.openDevice(device)

- `device: <object>` An object from [`sdl.gamepad.devices`](#sdlgamepaddevices), or a copy of one.
- Returns: [`<GamepadInstance>`](#class-gamepadinstance) the opened gamepad device instance.

Opens a gamepad device and returns its instance.

## class GamepadInstance

The API does not expose the `GamepadInstance` class, so you can't (and shouldn't) use it with the `new` operator.
Instead, [`sdl.gamepad.openDevice()`](#sdlgamepadopendevicedevice) returns objects of type `GamepadInstance`.

<a id="gamepad-instance-event-axismotion"></a>

### Event: 'axisMotion'

- `axis:`[`<Axis>`](#gamepadinstanceaxes) The axis that moved.
- `value: <number>` The new axis position, normalized as in [`gamepadInstance.axes`](#gamepadinstanceaxes).

Fired when one of the gamepad's axes moves.

<a id="gamepad-instance-event-buttondown"></a>

### Event: 'buttonDown'

- `button:`[`<Button>`](#gamepadinstancebuttons) The button that was pressed.

Fired when one of the gamepad's buttons is pressed.

<a id="gamepad-instance-event-buttonup"></a>

### Event: 'buttonUp'

- `button:`[`<Button>`](#gamepadinstancebuttons) The button that was released.

Fired when one of the gamepad's buttons is released.

<a id="gamepad-instance-event-power-update"></a>

### Event: 'powerUpdate'

- `power: <object>` The new power info.
  - `state: <string>|<null>` One of `'noBattery'`, `'battery'`, `'charging'`, `'charged'`. Is `null` if it can't be determined.
  - `percent: <number>|<null>` Percentage of battery life left, or `null` if not running on battery or if it can't be determined.

Fired when the gamepad's power info changes.

### Event: 'steamHandleUpdate'

- `steamHandle: <bigint>|<null>` The new steam handle.

Fired when the gamepad's [`steamHandle`](#gamepadinstancesteamhandle) changes.

### Event: 'remap'

Fired when the gamepad receives a new mapping, usually via [`sdl.gamepad.addMappings()`](#sdlgamepadaddmappingsmappings).
All of the gamepad's axes and buttons may acquire new values.

<a id="gamepad-instance-event-close"></a>

### Event: 'close'

Fired once the instance closes.
Handle cleanup here.

### gamepadInstance.device

- `<object>`

The [device](#sdlgamepaddevices) from which the instance was opened.

### gamepadInstance.firmwareVersion

- `<number>|<null>`

The gamepad's firmware version, or `null` if it is not available.

### gamepadInstance.serialNumber

- `<string>|<null>`

The gamepad's serial number, or `null` if it is not available.

### gamepadInstance.steamHandle

- `<bigint>|<null>`

The gamepad's steam handle, or `null` if it is not available.
It is the `InputHandle_t` for the gamepad, which you can use with the [Steam Input API](https://partner.steamgames.com/doc/api/ISteamInput).
It is a 64-bit value, which a JS `number` can't always represent exactly.

### gamepadInstance.axes

- `<object>`
  - `leftStickX: <number>` Left stick horizontal position, from `-1` to `+1`
  - `leftStickY: <number>` Left stick vertical position, from `-1` to `+1`
  - `rightStickX: <number>` Right stick horizontal position, from `-1` to `+1`
  - `rightStickY: <number>` Right stick vertical position, from `-1` to `+1`
  - `leftTrigger: <number>` Left trigger position, from `0` (released) to `1` (fully pressed)
  - `rightTrigger: <number>` Right trigger position, from `0` (released) to `1` (fully pressed)

An object that maps each of the gamepad's axes to its position.
The stick axes are normalized to the range from `-1` to `+1`, and the triggers to the range from `0` to `1`.
You may need to apply tolerances to these values to absorb jitter.

### gamepadInstance.buttons

- `<object>`
  - `dpadLeft: <boolean>` D-Pad left pressed
  - `dpadRight: <boolean>`  D-Pad right pressed
  - `dpadUp: <boolean>`  D-Pad up pressed
  - `dpadDown: <boolean>`  D-Pad down pressed
  - `south: <boolean>` Bottom face button pressed (A on Xbox, Cross on Playstation)
  - `east: <boolean>` Right face button pressed (B on Xbox, Circle on Playstation)
  - `west: <boolean>` Left face button pressed (X on Xbox, Square on Playstation)
  - `north: <boolean>` Top face button pressed (Y on Xbox, Triangle on Playstation)
  - `guide: <boolean>` Middle button pressed
  - `back: <boolean>` Back button pressed
  - `start: <boolean>` Start button pressed
  - `leftStick: <boolean>` Left stick pressed
  - `rightStick: <boolean>` Right stick pressed
  - `leftShoulder: <boolean>` Left shoulder button pressed
  - `rightShoulder: <boolean>` Right shoulder button pressed
  - `rightPaddle1: <boolean>` Upper right paddle pressed (Xbox Elite P1)
  - `leftPaddle1: <boolean>` Upper left paddle pressed (Xbox Elite P3)
  - `rightPaddle2: <boolean>` Lower right paddle pressed (Xbox Elite P2)
  - `leftPaddle2: <boolean>` Lower left paddle pressed (Xbox Elite P4)
  - `misc1: <boolean>` Miscellaneous button pressed (Xbox Series X share button, PS5 microphone button, Nintendo Switch Pro capture button, Amazon Luna microphone button)
  - `misc2: <boolean>` Additional button pressed
  - `misc3: <boolean>` Additional button pressed
  - `misc4: <boolean>` Additional button pressed
  - `misc5: <boolean>` Additional button pressed
  - `misc6: <boolean>` Additional button pressed
  - `touchpad: <boolean>` Touchpad pressed (PS4/PS5 controllers)

An object that maps each of the gamepad's buttons to a boolean value.
Each value is `true` if the button is pressed and `false` otherwise.
Buttons are named after their position on the gamepad, not their label, so the same name always refers to the same physical position on every device.

### gamepadInstance.buttonLabels

- `<object>`
  - `south: <string>|<null>` The label of the bottom face button.
  - `east: <string>|<null>` The label of the right face button.
  - `west: <string>|<null>` The label of the left face button.
  - `north: <string>|<null>` The label of the top face button.

An object that maps each of the gamepad's face buttons to the label printed on it, so you can show hints to the user.
Possible values are `null` if the label is unknown, or one of:

| Value          | Corresponding `SDL_GamepadButtonLabel` |
| ---            | ---                                    |
| `'a'`          | `SDL_GAMEPAD_BUTTON_LABEL_A`           |
| `'b'`          | `SDL_GAMEPAD_BUTTON_LABEL_B`           |
| `'x'`          | `SDL_GAMEPAD_BUTTON_LABEL_X`           |
| `'y'`          | `SDL_GAMEPAD_BUTTON_LABEL_Y`           |
| `'cross'`      | `SDL_GAMEPAD_BUTTON_LABEL_CROSS`       |
| `'circle'`     | `SDL_GAMEPAD_BUTTON_LABEL_CIRCLE`      |
| `'square'`     | `SDL_GAMEPAD_BUTTON_LABEL_SQUARE`      |
| `'triangle'`   | `SDL_GAMEPAD_BUTTON_LABEL_TRIANGLE`    |

### gamepadInstance.power

- `<object>`
  - `state: <string>|<null>` One of `'noBattery'`, `'battery'`, `'charging'`, `'charged'`. Is `null` if it can't be determined.
  - `percent: <number>|<null>` Percentage of battery life left, or `null` if not running on battery or if it can't be determined.

The gamepad device's current power info.

### gamepadInstance.setPlayer(player)

- `player: <number>` The player index to assign to the gamepad. Must be a non-negative 32-bit integer.

Sets the gamepad's player index and updates `player` on the device's objects in both [`sdl.joystick.devices`](#sdljoystickdevices) and [`sdl.gamepad.devices`](#sdlgamepaddevices).

### gamepadInstance.resetPlayer()

Clears the player assignment and the player LED.

### gamepadInstance.hasLed

- `<boolean>`

Is `true` if the gamepad has a LED light whose color or brightness can be controlled.
This can change while the instance is open, for example when SDL switches a controller into an enhanced mode.

### gamepadInstance.setLed(red, green, blue)

- `red: <number>` The red component of the led color, from `0` to `1`.
- `green: <number>` The green component of the led color, from `0` to `1`.
- `blue: <number>` The blue component of the led color, from `0` to `1`.

Sets the color of the gamepad's LED light.
If the LED only supports brightness, the brightest of the three components is used.

Throws if the gamepad has no LED (see [`gamepadInstance.hasLed`](#gamepadinstancehasled)).

### gamepadInstance.hasRumble

- `<boolean>`

Is `true` if the gamepad has rumble motors.
This can change while the instance is open, for example when SDL switches a controller into an enhanced mode.

### gamepadInstance.rumble([lowFreqRumble[, highFreqRumble[, duration]]])

- `lowFreqRumble: <number>` The intensity of the low frequency rumble motor, from `0` to `1`. Default: `1`
- `highFreqRumble: <number>` The intensity of the high frequency rumble motor, from `0` to `1`. Default: `1`
- `duration: <number>` The duration of the rumble, in ms. Must be a non-negative 32-bit integer; `0` stops the rumble. Default: until stopped

Makes the gamepad rumble for a set `duration`, or until stopped.
Passing `0` for both intensities, or `0` for `duration`, stops the rumble.

Calling this function again before `duration` runs out overrides the previous call.
The motors belong to the device, not the instance, so a call on any open [`JoystickInstance`](#class-joystickinstance) or [`GamepadInstance`](#class-gamepadinstance) of the same device overrides it, and closing the last open instance of the device stops it.

Throws if the gamepad has no rumble motors (see [`gamepadInstance.hasRumble`](#gamepadinstancehasrumble)).

### gamepadInstance.stopRumble()

Stops the gamepad rumbling.
Equivalent to [`gamepadInstance.rumble(0, 0)`](#gamepadinstancerumblelowfreqrumble-highfreqrumble-duration).

### gamepadInstance.hasRumbleTriggers

- `<boolean>`

Is `true` if the gamepad has rumble motors on the triggers.
This can change while the instance is open, for example when SDL switches a controller into an enhanced mode.

### gamepadInstance.rumbleTriggers([leftRumble[, rightRumble[, duration]]])

- `leftRumble: <number>` The intensity of the left trigger rumble motor, from `0` to `1`. Default: `1`
- `rightRumble: <number>` The intensity of the right trigger rumble motor, from `0` to `1`. Default: `1`
- `duration: <number>` The duration of the rumble, in ms. Must be a non-negative 32-bit integer; `0` stops the rumble. Default: until stopped

Makes the gamepad triggers rumble for a set `duration`, or until stopped.
Passing `0` for both intensities, or `0` for `duration`, stops the rumble.

Calling this function again before `duration` runs out overrides the previous call.
The motors belong to the device, not the instance, so a call on any open [`JoystickInstance`](#class-joystickinstance) or [`GamepadInstance`](#class-gamepadinstance) of the same device overrides it, and closing the last open instance of the device stops it.

Throws if the gamepad has no trigger rumble motors (see [`gamepadInstance.hasRumbleTriggers`](#gamepadinstancehasrumbletriggers)).

### gamepadInstance.stopRumbleTriggers()

Stops the gamepad trigger rumbling.
Equivalent to [`gamepadInstance.rumbleTriggers(0, 0)`](#gamepadinstancerumbletriggersleftrumble-rightrumble-duration).

### gamepadInstance.closed

- `<boolean>`

Is `true` if the instance is closed.
Do not use a closed instance object any further.

### gamepadInstance.close()

Closes the instance.

## sdl.sensor

### sdl.sensor.STANDARD_GRAVITY

- `<number>`

Gravity affects accelerometers:
even when the device is completely at rest, they still indicate an acceleration of magnitude [`sdl.sensor.STANDARD_GRAVITY`](#sdlsensorstandard_gravity) away from the center of the earth.
If your application needs to correct for gravitational acceleration, use the `sdl.sensor.STANDARD_GRAVITY` constant.

### sdl.sensor.isAvailable()

- Returns: `<boolean>` `true` if the sensor subsystem is available, `false` otherwise.

Tries to initialize the subsystem if that hasn't happened yet.
Returns `false` if the initialization fails, or if the subsystem can't be used from the current thread.

### sdl.sensor.devices

- `<object>[]`
  - `id: <number>` The unique id of the device.
  - `name: <string>|<null>` The name of the device. Is `null` if it can't be determined.
  - `type: <string>|<null>` Either `'accelerometer'` or `'gyroscope'`. Is `null` if it can't be determined.
  - `side: <string>|<null>` Either `'left'` or `'right'`. Is `null` if the sensor does not have a side, or the value can't be determined.

Lists all the detected sensor devices.

Some sensors, such as those on the Joy-Con controller, have a `side`.
For most other sensors `side` is `null`.

Sample output:

// TODO

### sdl.sensor.openDevice(device)

- `device: <object>` An object from [`sdl.sensor.devices`](#sdlsensordevices), or a copy of one.
- Returns: [`<SensorInstance>`](#class-sensorinstance) the opened sensor device instance.

Opens a sensor device and returns an instance for it.

## class SensorInstance

The API does not expose the `SensorInstance` class, so you can't (and shouldn't) use it with the `new` operator.
Instead, [`sdl.sensor.openDevice()`](#sdlsensoropendevicedevice) returns objects of type `SensorInstance`.

<a id="sensor-instance-event-update"></a>

### Event: 'update'

- `x: <number>` The reading along the x axis at the time of the event.
- `y: <number>` The reading along the y axis at the time of the event.
- `z: <number>` The reading along the z axis at the time of the event.
- `timestamp: <bigint>` The time of the reading in nanoseconds, as reported by the sensor, or `0n` if the sensor doesn't report one.

Fired when the sensor's data changes.

<a id="sensor-instance-event-close"></a>

### Event: 'close'

Fired once the instance closes.
Handle cleanup here.

### sensorInstance.device

- `<object>`

The [device](#sdlsensordevices) from which the `sensorInstance` was opened.

### sensorInstance.data

- `<object>`
  - `x: <number>` X axis value.
  - `y: <number>` Y axis value.
  - `z: <number>` Z axis value.

The latest measurement from the sensor.

For accelerometers, the `x`, `y`, and `z` values give the current acceleration in meters per second squared.
Keep in mind that gravity affects accelerometers:
even when the device is completely at rest, they still indicate an acceleration of magnitude [`sdl.sensor.STANDARD_GRAVITY`](#sdlsensorstandard_gravity) away from the center of the earth.

For gyroscopes, the `x`, `y`, and `z` values give the current rate of rotation in radians per second.
Rotation is positive in the counter-clockwise direction: an observer looking from a positive location on an axis sees positive rotation on that axis when it appears to rotate counter-clockwise.

For phones held in portrait mode and game controllers held in front of you, the axes are defined as follows:

- -X ... +X : left ... right
- -Y ... +Y : bottom ... top
- -Z ... +Z : farther ... closer

### sensorInstance.closed

- `<boolean>`

Is `true` if the instance is closed.
Do not use a closed instance object any further.

### sensorInstance.close()

Closes the instance.

## sdl.audio

### Audio data

The [`playbackStream.putData()`](#playbackstreamputdatabuffer-bytes) function takes a buffer of audio data as input, and the [`recordingStream.getData()`](#recordingstreamgetdatabuffer-bytes) function fills a buffer with audio data as output.
The format of the data in these buffers depends on the options you passed to [`openDevice()`](#sdlaudioplaybackopendevicedevice-options) when you opened the stream.

An audio buffer is a sequence of frames, and each frame is a sequence of samples.
A _sample_ is a single number that gives the intensity of an audio channel at a point in time.
For audio with multiple channels, each point in time has one sample per channel, and these samples together make up a _frame_.
A frame arranges its samples as follows:

- For 1 channel (mono) a frame holds just one sample.
- For 2 channels (stereo) the frame contains two samples and the layout is: front-left, front-right. The first sample belongs to the left channel and the second to the right channel.
- For 3 channels (2.1) the layout is front-left, front-right, low-frequency.
- For 4 channels (quad) the layout is front-left, front-right, back-left, back-right.
- For 5 channels (4.1) the layout is front-left, front-right, low-frequency, back-left, back-right.
- For 6 channels (5.1) the layout is front-left, front-right, front-center, low-frequency, back-left, back-right. The last two can also be side-left, side-right.
- For 7 channels (6.1) the layout is front-left, front-right, front-center, low-frequency, back-center, side-left, side-right.
- For 8 channels (7.1) the layout is front-left, front-right, front-center, low-frequency, back-left, back-right, side-left, side-right.

For example, to play 3 seconds of a 440Hz sine wave, you could do:

```js
const TWO_PI = 2 * Math.PI

const {
  channels,
  frequency,
  bytesPerSample,
  minSampleValue,
  maxSampleValue,
  zeroSampleValue,
} = playbackStream

const range = maxSampleValue - minSampleValue
const amplitude = range / 2

const sineAmplitude = 0.3 * amplitude
const sineNote = 440
const sinePeriod = 1 / sineNote

const duration = 3
const numFrames = duration * frequency
const numSamples = numFrames * channels
const numBytes = numSamples * bytesPerSample
const buffer = Buffer.alloc(numBytes)

let offset = 0
for (let i = 0; i < numFrames; i++) {
  const time = i / frequency
  const angle = time / sinePeriod * TWO_PI
  const sample = zeroSampleValue + Math.sin(angle) * sineAmplitude
  for (let j = 0; j < channels; j++) {
    offset = playbackStream.writeSample(buffer, sample, offset)
  }
}

playbackStream.putData(buffer)
playbackStream.play()
```

### Sample formats

String values that name how a Buffer stores audio samples.

| Value      | Corresponding `SDL_AudioFormat` | Comment                                                   |
| ---        | ---                             | ---                                                       |
| `'s8'`     | `SDL_AUDIO_S8`                  | signed 8-bit samples                                      |
| `'u8'`     | `SDL_AUDIO_U8`                  | unsigned 8-bit samples                                    |
| `'s16le'`  | `SDL_AUDIO_S16LE`               | signed 16-bit samples in little-endian byte order         |
| `'s16be'`  | `SDL_AUDIO_S16BE`               | signed 16-bit samples in big-endian byte order            |
| `'s16'`    | `SDL_AUDIO_S16`                 | signed 16-bit samples in native byte order                |
| `'s32le'`  | `SDL_AUDIO_S32LE`               | 32-bit integer samples in little-endian byte order        |
| `'s32be'`  | `SDL_AUDIO_S32BE`               | 32-bit integer samples in big-endian byte order           |
| `'s32'`    | `SDL_AUDIO_S32`                 | 32-bit integer samples in native byte order               |
| `'f32le'`  | `SDL_AUDIO_F32LE`               | 32-bit floating point samples in little-endian byte order |
| `'f32be'`  | `SDL_AUDIO_F32BE`               | 32-bit floating point samples in big-endian byte order    |
| `'f32'`    | `SDL_AUDIO_F32`                 | 32-bit floating point samples in native byte order        |

The native byte order formats (`'s16'`, `'s32'`, and `'f32'`) are accepted wherever you pass a sample format in, as a convenience.
Every sample format the library reports, such as a stream's or a device's `format`, is one of the explicit little-endian or big-endian names.

### sdl.audio.bytesPerSample(format)

- `format: `[`<SampleFormat>`](#sample-formats): The desired sample format.
- Returns: `<number>` The number of bytes.

Helper function that maps each sample format to the number of bytes its samples take up.

### sdl.audio.minSampleValue(format)

- `format: `[`<SampleFormat>`](#sample-formats): The desired sample format.
- Returns: `<number>` The minimum sample value.

Helper function that maps each sample format to the minimum value its samples can take.

### sdl.audio.maxSampleValue(format)

- `format: `[`<SampleFormat>`](#sample-formats): The desired sample format.
- Returns: `<number>` The maximum sample value.

Helper function that maps each sample format to the maximum value its samples can take.

### sdl.audio.zeroSampleValue(format)

- `format: `[`<SampleFormat>`](#sample-formats): The desired sample format.
- Returns: `<number>` The zero sample value.

Helper function that maps each sample format to the sample value for silence.

### sdl.audio.readSample(format, buffer[, offset])

- `format: `[`<SampleFormat>`](#sample-formats): The desired sample format.
- `buffer: <Buffer>` The buffer to read the sample from.
- `offset: <number>` The position from which to read the sample. Default: `0`
- Returns: `<number>` The value of the sample read.

Helper function that calls the `read*` method of `Buffer` that matches the format argument.
For example, `sdl.audio.readSample('f32le', buffer, offset)` is equivalent to `buffer.readFloatLE(offset)`.

The native byte order formats (`'s16'`, `'s32'`, and `'f32'`) use the little-endian or big-endian method matching the byte order of the machine.

### sdl.audio.writeSample(format, buffer, value[, offset])

- `format: `[`<SampleFormat>`](#sample-formats): The desired sample format.
- `buffer: <Buffer>` The buffer to write the sample to.
- `value: <number>` The value of the sample to write.
- `offset: <number>` The position at which to write the sample. Default: `0`
- Returns: `<number>` The updated `offset`.

Helper function that calls the `write*` method of `Buffer` that matches the format argument.
For example, `sdl.audio.writeSample('f32le', buffer, value, offset)` is equivalent to `buffer.writeFloatLE(value, offset)`.
The native byte order formats (`'s16'`, `'s32'`, and `'f32'`) use the little-endian or big-endian method matching the byte order of the machine.

### sdl.audio.convert(srcSpec, srcData, dstSpec[, dstData])

- `srcSpec: <object>` The layout of `srcData`.
  - `format: `[`<SampleFormat>`](#sample-formats): Default: `'f32'`
  - `channels: <number>`: An integer from `1` to `8`. Default: `1`
  - `frequency: <number>`: The sampling frequency in frames per second. Must be a positive 32-bit integer. Default: `48e3`
- `srcData: <Buffer>` The audio data to convert. Its length must be a whole number of sample frames in the `srcSpec` layout, and smaller than 2 GiB.
- `dstSpec: <object>` The layout of the result, with the same fields and defaults as `srcSpec`. The converted data must also be smaller than 2 GiB.
- `dstData: <Buffer>` The buffer to write the result into. If omitted, the function allocates a buffer that is large enough.
- Returns: `<Buffer>` | `<number>` If `dstData` was omitted, a new buffer that holds exactly the converted data. Otherwise, the number of bytes written to `dstData`.

Converts audio data between sample formats, channel layouts, and sampling frequencies using SDL's converter and resampler.
Changing the number of channels follows SDL's channel layouts, see [audio data](#audio-data).
The conversion happens in one call, so the output contains the whole resampled signal without the delay that a streaming resampler adds.
If `dstData` is too small to hold the result, the function throws and writes nothing.
SDL writes the result straight into `dstData`, so there is no intermediate copy.

### sdl.audio.isAvailable()

- Returns: `<boolean>` `true` if the audio subsystem is available, `false` otherwise.

Tries to initialize the subsystem if that hasn't happened yet.
Returns `false` if the initialization fails, or if the subsystem can't be used from the current thread.

### sdl.audio.drivers

- `<object>`
  - `all: <string>[]` A list of all the audio drivers SDL supports on this platform.
  - `current: <string>` The audio driver SDL is using.

To make SDL use a driver other than the default one, set the `SDL_AUDIO_DRIVER` [environment variable](https://wiki.libsdl.org/SDL3/FAQUsingSDL) before importing the library.

Sample data for Linux:

```js
{
  all: [ 'pipewire', 'pulseaudio', 'alsa', 'sndio', 'jack', 'disk', 'dummy' ],
  current: 'pipewire',
}
```

### sdl.audio.playback

`sdl.audio.playback` and `sdl.audio.recording` manage playback and recording devices separately.
Both have the same shape: a list of devices, an `openDevice()` function, and `deviceAdd`/`deviceRemove` events.

<a id="audio-playback-event-deviceadd"></a>

### Event: 'deviceAdd'

- `device: <object>`: An object from [`sdl.audio.playback.devices`](#sdlaudioplaybackdevices) for the device that caused the event.

Fired when a new playback device becomes available.
Read [`sdl.audio.playback.devices`](#sdlaudioplaybackdevices) to get the new list of devices.

<a id="audio-playback-event-deviceremove"></a>

### Event: 'deviceRemove'

- `device: <object>`: An object from [`sdl.audio.playback.devices`](#sdlaudioplaybackdevices) for the device that caused the event.

Fired when the system removes a playback device.
Read [`sdl.audio.playback.devices`](#sdlaudioplaybackdevices) to get the new list of devices.
When this event fires, the library automatically closes all streams opened from the removed device.

### sdl.audio.playback.devices

- `<object>[]`
  - `id: <number>|<null>` The unique id of the device, or `null` for the default device.
  - `name: <string>|<null>` The name of the device, or `null` for the default device.
  - `format: `[`<SampleFormat>`](#sample-formats)`|<null>` The device's sample format, or `null` if SDL can't report it.
  - `channels: <number>|<null>` The device's number of channels, or `null` if SDL can't report it.
  - `frequency: <number>|<null>` The device's sampling frequency in frames per second, or `null` if SDL can't report it.
  - `buffered: <number>|<null>` The size of the device's buffer in frames, `0` if SDL doesn't know it yet, or `null` if SDL can't report it.

Lists all the detected playback devices.

Sample output for PulseAudio:

```js
[
  {
    id: null,
    name: null,
    format: 's16le',
    channels: 2,
    frequency: 48000,
    buffered: 1024
  },
  {
    id: 15,
    name: 'Built-in Audio Analog Stereo',
    format: 's16le',
    channels: 2,
    frequency: 48000,
    buffered: 1024
  },
]
```

The first entry is always the default device, whose `id` is `null`.
It represents letting the system choose for you which audio device to open.
You can often open the default device even when the list shows no other devices:

```js
const playbackStream = sdl.audio.playback.openDevice()
```

The `format`, `channels`, `frequency`, and `buffered` fields describe the device itself, which may differ from the streams opened on it: SDL converts between each stream's format and the device's.
For a device without open streams they show the format the device prefers, which is what SDL opens it with by default, so you can pick a stream `frequency` that matches the hardware and SDL doesn't have to resample.
For a device with open streams they show the format the device is running at.

The device counts `buffered` in frames at its `frequency`, so `buffered` adds a delay of `buffered / frequency` seconds.

### sdl.audio.playback.openDevice([device[, options]])

- `device: <object>|<null>` An object from [`sdl.audio.playback.devices`](#sdlaudioplaybackdevices), or a copy of one. Passing `null` selects the default device, the list's first entry. Default: `null`
- `options: <object>`
  - `channels: <number>`: Number of audio channels. Must be an integer from `1` to `8`, see [audio data](#audio-data) for the layouts. Default: `1`
  - `frequency: <number>`: The sampling frequency in frames per second. Must be a positive 32-bit integer. Default: `48e3`
  - `format: `[`<SampleFormat>`](#sample-formats): The binary format for each sample. Default: `'f32'`
  - `buffered: <number>`: Number of frames buffered by the driver. Must be a positive 32-bit integer. Default: `4096`
  - `gain: <number>`: The initial [`gain`](#audiostreamgain). Must be a non-negative number that fits in a 32-bit float. Default: `1`
  - `frequencyRatio: <number>`: The initial [`frequencyRatio`](#audiostreamfrequencyratio). Must be between `0.01` and `100`. Default: `1`
- Returns: [`<AudioPlaybackStream>`](#class-audioplaybackstream-extends-audiostream) the opened stream.

Opens a playback device and returns a stream bound to it.

Together, the `channels`, `frequency` and `format` options define how the data is laid out in the `Buffer` objects that you write to the stream.
See also the section on [audio data](#audio-data).

The `buffered` option sets the "delay" between the application and the audio driver.
Smaller values give smaller delays, but you must write data more frequently.
Applications that play audio in reaction to user input, such as virtual instruments, should set `buffered` to a lower value.
SDL sizes the driver's buffer when it first opens the device, so the option has no effect on a device that already has streams open, and the driver may pick a different size anyway.
To find the size in effect, read `buffered` on the stream's [`device`](#audiostreamdevice).

### sdl.audio.recording

`sdl.audio.playback` and `sdl.audio.recording` manage playback and recording devices separately.
Both have the same shape: a list of devices, an `openDevice()` function, and `deviceAdd`/`deviceRemove` events.

<a id="audio-recording-event-deviceadd"></a>

### Event: 'deviceAdd'

- `device: <object>`: An object from [`sdl.audio.recording.devices`](#sdlaudiorecordingdevices) for the device that caused the event.

Fired when a new recording device becomes available.
Read [`sdl.audio.recording.devices`](#sdlaudiorecordingdevices) to get the new list of devices.

<a id="audio-recording-event-deviceremove"></a>

### Event: 'deviceRemove'

- `device: <object>`: An object from [`sdl.audio.recording.devices`](#sdlaudiorecordingdevices) for the device that caused the event.

Fired when the system removes a recording device.
Read [`sdl.audio.recording.devices`](#sdlaudiorecordingdevices) to get the new list of devices.
When this event fires, the library automatically closes all streams opened from the removed device.

### sdl.audio.recording.devices

- `<object>[]`
  - `id: <number>|<null>` The unique id of the device, or `null` for the default device.
  - `name: <string>|<null>` The name of the device, or `null` for the default device.
  - `format: `[`<SampleFormat>`](#sample-formats)`|<null>` The device's sample format, or `null` if SDL can't report it.
  - `channels: <number>|<null>` The device's number of channels, or `null` if SDL can't report it.
  - `frequency: <number>|<null>` The device's sampling frequency in frames per second, or `null` if SDL can't report it.
  - `buffered: <number>|<null>` The size of the device's buffer in frames, `0` if SDL doesn't know it yet, or `null` if SDL can't report it.

Lists all the detected recording devices.

Sample output for PulseAudio:

```js
[
  {
    id: null,
    name: null,
    format: 's16le',
    channels: 2,
    frequency: 48000,
    buffered: 1024
  },
  {
    id: 18,
    name: 'Built-in Audio Analog Stereo',
    format: 's16le',
    channels: 2,
    frequency: 48000,
    buffered: 1024
  },
]
```

The first entry is always the default device, whose `id` is `null`.
It represents letting the system choose for you which audio device to open.
You can often open the default device even when the list shows no other devices:

```js
const recordingStream = sdl.audio.recording.openDevice()
```

The `format`, `channels`, `frequency`, and `buffered` fields describe the device itself, which may differ from the streams opened on it: SDL converts between each stream's format and the device's.
For a device without open streams they show the format the device prefers, which is what SDL opens it with by default, so you can pick a stream `frequency` that matches the hardware and SDL doesn't have to resample.
For a device with open streams they show the format the device is running at.

The device counts `buffered` in frames at its `frequency`, so `buffered` adds a delay of `buffered / frequency` seconds.

### sdl.audio.recording.openDevice([device[, options]])

- `device: <object>|<null>` An object from [`sdl.audio.recording.devices`](#sdlaudiorecordingdevices), or a copy of one. Passing `null` selects the default device, the list's first entry. Default: `null`
- `options: <object>`
  - `channels: <number>`: Number of audio channels. Must be an integer from `1` to `8`, see [audio data](#audio-data) for the layouts. Default: `1`
  - `frequency: <number>`: The sampling frequency in frames per second. Must be a positive 32-bit integer. Default: `48e3`
  - `format: `[`<SampleFormat>`](#sample-formats): The binary format for each sample. Default: `'f32'`
  - `buffered: <number>`: Number of frames buffered by the driver. Must be a positive 32-bit integer. Default: `4096`
  - `gain: <number>`: The initial [`gain`](#audiostreamgain). Must be a non-negative number that fits in a 32-bit float. Default: `1`
  - `frequencyRatio: <number>`: The initial [`frequencyRatio`](#audiostreamfrequencyratio). Must be between `0.01` and `100`. Default: `1`
- Returns: [`<AudioRecordingStream>`](#class-audiorecordingstream-extends-audiostream) the opened stream.

Opens a recording device and returns a stream bound to it.

Together, the `channels`, `frequency` and `format` options define how the data is laid out in the `Buffer` objects that you read from the stream.
See also the section on [audio data](#audio-data).

The `buffered` option sets the "delay" between the application and the audio driver.
Smaller values give smaller delays, but you must read data more frequently.
Applications that must react quickly to recorded audio, such as voice chat or live audio processing, should set `buffered` to a lower value.
SDL sizes the driver's buffer when it first opens the device, so the option has no effect on a device that already has streams open, and the driver may pick a different size anyway.
To find the size in effect, read `buffered` on the stream's [`device`](#audiostreamdevice).

## class AudioStream

The API does not expose the `AudioStream` class, so you can't (and shouldn't) use it with the `new` operator.
It only serves as the base class for [`AudioPlaybackStream`](#class-audioplaybackstream-extends-audiostream) and [`AudioRecordingStream`](#class-audiorecordingstream-extends-audiostream).

<a id="audio-stream-event-close"></a>

### Event: 'close'

Fired once the stream has closed.
Handle cleanup here.

### audioStream.id

- `<number>`

The unique id of the stream.

### audioStream.device

- `<object>`

The object from the devices list that the stream opened on.
For streams opened without a device, this is the default device, the list's first entry.

### audioStream.channels

- `<number>`

The number of channels the stream opened with.

### audioStream.frequency

- `<number>`

The sampling frequency, in frames per second, that the stream opened with.

### audioStream.format

- [`<SampleFormat>`](#sample-formats)

The audio sample format that the stream opened with.
This is always an explicit little-endian or big-endian name: a stream opened with `'f32'` reports `'f32le'` or `'f32be'`, depending on the machine's byte order.

### audioStream.bytesPerSample

- `<number>`

The number of bytes in a single audio sample, based on the format that the stream opened with.

### audioStream.minSampleValue

- `<number>`

The minimum value a sample can take, based on the format that the stream opened with.

### audioStream.maxSampleValue

- `<number>`

The maximum value a sample can take, based on the format that the stream opened with.

### audioStream.zeroSampleValue

- `<number>`

The sample value for silence, based on the format that the stream opened with.

### audioStream.readSample(buffer[, offset])

- `buffer: <Buffer>` The buffer to read the sample from.
- `offset: <number>` The position from which to read the sample. Default: `0`
- Returns: `<number>` The value of the sample read.

Helper function that calls the `read*` method of `Buffer` that matches the format that the stream opened with.
For example, for a stream opened with the `'f32le'` sample format, `audioStream.readSample(buffer, offset)` is equivalent to `buffer.readFloatLE(offset)`.

### audioStream.writeSample(buffer, value[, offset])

- `buffer: <Buffer>` The buffer to write the sample to.
- `value: <number>` The value of the sample to write.
- `offset: <number>` The position at which to write the sample. Default: `0`
- Returns: `<number>` The updated `offset`.

Helper function that calls the `write*` method of `Buffer` that matches the format that the stream opened with.
For example, for a stream opened with the `'f32le'` sample format, `audioStream.writeSample(buffer, value, offset)` is equivalent to `buffer.writeFloatLE(value, offset)`.

### audioStream.playing

- `<boolean>`

Is `true` if the stream is running.

### audioStream.play([play])

- `play: <boolean>` Set to `true` to start the stream, `false` to stop. Default: `true`

Starts or stops the stream.

### audioStream.pause()

Equivalent to [`audioStream.play(false)`](#audiostreamplayplay)

### audioStream.gain

- `<number>`

A volume multiplier that SDL applies to the stream's data, after you write it for playback or before you read it from a recording.
`1` leaves the data unchanged, `0` silences it.

### audioStream.setGain(gain)

- `gain: <number>`: The new gain. Must be a non-negative number that fits in a 32-bit float.

Changes the stream's [`gain`](#audiostreamgain).

### audioStream.frequencyRatio

- `<number>`

Changes the speed of the stream relative to its `frequency`, which also changes the pitch.
SDL resamples the data so that a ratio of `2` plays it twice as fast, and `0.5` at half speed.

### audioStream.setFrequencyRatio(frequencyRatio)

- `frequencyRatio: <number>`: The new ratio. Must be between `0.01` and `100`.

Changes the stream's [`frequencyRatio`](#audiostreamfrequencyratio).

### audioStream.clear()

Discards all data buffered in the stream: playback data that is queued but not yet played, or recorded data that you have not yet read.

### audioStream.closed

- `<boolean>`

Is `true` if the stream is closed.
Do not use a closed stream any further.

### audioStream.close()

Closes the stream.

## class AudioPlaybackStream extends AudioStream

The API does not expose the `AudioPlaybackStream` class, so you can't (and shouldn't) use it with the `new` operator.
Instead, [`sdl.audio.playback.openDevice()`](#sdlaudioplaybackopendevicedevice-options) returns objects of type `AudioPlaybackStream`.

<a id="audio-playback-stream-event-drain"></a>

### Event: 'drain'

- `underruns: <number>` The number of times since the previous `'drain'` event that the device pulled audio from the stream and the stream had less queued than the device asked for.
- `missing: <number>` The total number of bytes, in the stream's format, that the device asked for and the stream didn't have, summed over those `underruns`.

Fired each time the device has pulled audio from the stream.
Check [`playbackStream.queued`](#playbackstreamqueued) to determine how close the stream is to running out of data and refill it by calling [`playbackStream.putData()`](#playbackstreamputdatabuffer-bytes) to keep playback going without gaps.
SDL plays silence for any shortfall, which `underruns` and `missing` report.

### playbackStream.queued

- `<number>`

The number of bytes that you have written to the stream and the device has not yet consumed.

### playbackStream.putData(buffer[, bytes])

- `buffer: <Buffer>` The buffer to read data from.
- `bytes: <number>` The number of bytes to read from the buffer. Must be a non-negative 32-bit integer that doesn't exceed `buffer.length`, and a whole number of sample frames (a multiple of `channels * bytesPerSample`). Default: `buffer.length`

Takes the audio data that you have written to the buffer and queues it on the stream, which then plays it back as audio.

## class AudioRecordingStream extends AudioStream

The API does not expose the `AudioRecordingStream` class, so you can't (and shouldn't) use it with the `new` operator.
Instead, [`sdl.audio.recording.openDevice()`](#sdlaudiorecordingopendevicedevice-options) returns objects of type `AudioRecordingStream`.

<a id="audio-recording-stream-event-readable"></a>

### Event: 'readable'

- `available: <number>` The number of bytes, in the stream's format, that waited on the stream to be read when the device last recorded into it.

Fired when the device has recorded new audio into the stream.
Call [`recordingStream.getData()`](#recordingstreamgetdatabuffer-bytes) to retrieve and process it.
SDL never discards recorded audio, so if you read it slower than the device records it, `available` keeps growing and so does the stream's memory use.

### recordingStream.available

- `<number>`

The number of bytes of recorded audio that wait on the stream for you to read.

### recordingStream.getData(buffer[, bytes])

- `buffer: <Buffer>` The buffer to write data to.
- `bytes: <number>` The number of bytes to write to the buffer. Must be a non-negative 32-bit integer that doesn't exceed `buffer.length`. Default: `buffer.length`
- Returns: `<number>` The actual number of bytes read.

Takes the recorded audio data that waits on the stream and writes it to the provided buffer.
Only whole sample frames are read, so if `bytes` is not a multiple of `channels * bytesPerSample` it is rounded down to one, and the return value is always a multiple of it.

## sdl.clipboard

<a id="clipboard-event-update"></a>

### Event: 'update'

Fired when the contents of the clipboard change.
Read the new contents from [`sdl.clipboard.text`](#sdlclipboardtext).

### sdl.clipboard.isAvailable()

- Returns: `<boolean>` `true` if the video subsystem is available, `false` otherwise.

Tries to initialize the subsystem if that hasn't happened yet.
Returns `false` if the initialization fails, or if the subsystem can't be used from the current thread.

### sdl.clipboard.text

- `<string>`

The current text value on the clipboard.

### sdl.clipboard.setText(text)

- `text: <string>` The new value to save on the clipboard.

Replaces the text contents of the clipboard.

## sdl.power

### sdl.power.info

- `<object>`
  - `state: <string>|<null>` One of `'noBattery'`, `'battery'`, `'charging'`, `'charged'`. Is `null` if it can't be determined.
  - `seconds: <number>|<null>` Seconds of battery life left, or `null` if not running on battery or if it can't be determined.
  - `percent: <number>|<null>` Percentage of battery life left, or `null` if not running on battery or if it can't be determined.

The current power information of the device.

## Worker threads

`@kmamal/sdl` can be imported from [worker threads](https://nodejs.org/api/worker_threads.html), and the same module works the same way everywhere.
The exception is everything that depends on SDL's video subsystem, which SDL restricts to the main thread of the process: `sdl.video`, `sdl.keyboard`, `sdl.mouse`, `sdl.touch`, and `sdl.clipboard`.
In a worker, their functions, properties, and event listeners throw.
Only the helpers that don't touch SDL state work anywhere: `sdl.video.convert()`, `sdl.video.bytesPerPixel()`, `sdl.video.isYuv()`, `sdl.video.isPlanarYuv()`, `sdl.video.minStride()`, `sdl.video.minBufferSize()`, `sdl.keyboard.SCANCODE`, and `sdl.mouse.BUTTON`.
Everything else, including `sdl.joystick`, `sdl.gamepad`, `sdl.sensor`, `sdl.audio`, and `sdl.power`, behaves the same in a worker as on the main thread.

SDL itself must be initialized on the main thread, which has to import `@kmamal/sdl` for the library to work anywhere.
SDL is restricted to the main thread on some platforms (on macOS it refuses to initialize video, and only notices joystick hotplug, on the thread that initialized it), and there is no way for a worker to run code on the main thread unless the main thread has loaded the library.
Importing `@kmamal/sdl` in the main thread initializes SDL and starts polling for events, which the main thread forwards to every other thread.
A worker can import `@kmamal/sdl` before the main thread does, but until the main thread imports it, anything in the worker that needs an SDL subsystem throws `@kmamal/sdl must be imported on the main thread before it can be used in a worker`.
For a program that uses SDL only from workers, a single `import '@kmamal/sdl'` in the main script is enough, or start Node with `node -r @kmamal/sdl main.js`.

Listeners in a worker never keep the main thread alive.
