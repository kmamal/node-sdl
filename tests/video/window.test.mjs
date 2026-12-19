import T from '@kmamal/testing'
import sdl from '../../src/javascript/index.js'
import { waitFor } from '../helpers/wait.mjs'

T.test("sdl::window", async (t) => {
	t.timeout(10e3)

	t.ok(Array.isArray(sdl.video.windows))
	const before = sdl.video.windows.length

	t.equal(typeof sdl.video.createWindow, 'function')

	const window1 = sdl.video.createWindow()
	let window2 = null
	try {
		t.equal(sdl.video.windows.length, before + 1)
		t.equal(sdl.video.windows.at(-1), window1)

		window2 = sdl.video.createWindow({
			title: 'test2',
			x: 12,
			y: 23,
			width: 67,
			height: 78,
			visible: false,
			resizable: true,
			alwaysOnTop: true,
			utility: true,
			accelerated: false,
			vsync: 0,
		})

		t.equal(sdl.video.windows.length, before + 2)
		t.equal(sdl.video.windows.at(-2), window1)
		t.equal(sdl.video.windows.at(-1), window2)

		t.equal(typeof window1.id, 'number')
		t.equal(typeof window2.id, 'number')
		t.notEqual(window1.id, window2.id)

		t.equal(window1.title, '')
		t.equal(window2.title, 'test2')
		window1.setTitle('test1')
		t.equal(window1.title, 'test1')

		t.equal(typeof window1.x, 'number')
		t.equal(typeof window1.y, 'number')
		t.equal(window2.x, 12)
		t.equal(window2.y, 23)
		window1.setPosition(34, 56)
		t.ok(await waitFor(() => window1.x === 34 && window1.y === 56))

		t.equal(typeof window1.width, 'number')
		t.equal(typeof window1.height, 'number')
		t.equal(window2.width, 67)
		t.equal(window2.height, 78)
		window1.setSize(89, 90)
		t.ok(await waitFor(() => window1.width === 89 && window1.height === 90))

		t.equal(typeof window1.pixelWidth, 'number')
		t.equal(typeof window1.pixelHeight, 'number')

		t.equal(window1.visible, true)
		t.equal(window2.visible, false)
		window1.hide()
		t.ok(await waitFor(() => !window1.visible))
		window1.show()
		t.ok(await waitFor(() => window1.visible))
		window1.show(false)
		t.ok(await waitFor(() => !window1.visible))
		window1.show(true)
		t.ok(await waitFor(() => window1.visible))

		t.equal(window1.fullscreen, false)
		{
			const window3 = sdl.video.createWindow({ fullscreen: true })
			try { t.ok(await waitFor(() => window3.fullscreen)) }
			finally { window3.destroy() }
		}
		window1.setFullscreen(true)
		t.ok(await waitFor(() => window1.fullscreen))
		window1.setFullscreen(false)
		t.ok(await waitFor(() => !window1.fullscreen))

		t.equal(window1.fullscreenMode, null)
		{
			const mode = window1.display?.modes.at(-1)
			if (mode) {
				window1.setFullscreenMode(mode)
				t.equal(window1.fullscreenMode, mode)
				t.ok(window1.fullscreenMode === mode)
				window1.setFullscreenMode({ ...mode })
				t.ok(window1.fullscreenMode === mode)

				const { width, height } = mode
				t.throws(() => { window1.setFullscreenMode({ ...mode, display: { id: -1 } }) })
				t.throws(() => { window1.setFullscreenMode({ ...mode, width: width + 100000 }) })
				t.throwsWith(() => { window1.setFullscreenMode({ width, height }) }, (error) => {
					t.equal(error.message, "mode is missing display, pixelDensity, frequency, format")
				})
				t.equal(window1.fullscreenMode, mode)
			}
			window1.setFullscreenMode(null)
			t.equal(window1.fullscreenMode, null)
			if (mode) {
				const window3 = sdl.video.createWindow({ visible: false, fullscreenMode: mode })
				try { t.equal(window3.fullscreenMode, mode) }
				finally { window3.destroy() }
			}
		}

		t.equal(window1.resizable, false)
		t.equal(window2.resizable, true)
		window1.setResizable(true)
		t.equal(window1.resizable, true)
		window1.setResizable(false)
		t.equal(window1.resizable, false)

		t.equal(window1.borderless, false)
		{
			const window3 = sdl.video.createWindow({ borderless: true })
			try { t.equal(window3.borderless, true) }
			finally { window3.destroy() }
		}
		window1.setBorderless(true)
		t.equal(window1.borderless, true)
		window1.setResizable(true)
		t.equal(window1.resizable, true)
		t.equal(window1.borderless, true)
		window1.setResizable(false)
		window1.setBorderless(false)
		t.equal(window1.borderless, false)
		window2.setBorderless(true)
		t.equal(window2.borderless, true)
		t.equal(window2.resizable, true)
		window2.setBorderless(false)
		t.equal(window2.resizable, true)
		t.equal(window2.borderless, false)

		t.equal(window1.alwaysOnTop, false)
		t.equal(window2.alwaysOnTop, true)

		t.equal(window1.utility, false)
		t.equal(window2.utility, true)

		t.equal(window1.accelerated, true)
		t.equal(window2.accelerated, false)
		window1.setAccelerated(false)
		t.equal(window1.accelerated, false)
		window1.setAccelerated(true)
		t.equal(window1.accelerated, true)

		t.equal(window1.vsync, 1)
		window1.setVsync(0)
		t.equal(window1.vsync, 0)
		window1.setVsync(1)
		t.equal(window1.vsync, 1)
		t.throws(() => { window1.setVsync(true) })
		t.throws(() => { window1.setVsync(1.5) })
		t.throws(() => { window1.setVsync(-2) })
		t.throws(() => { sdl.video.createWindow({ visible: false, vsync: false }) })

		t.equal(window1.opengl, false)
		t.equal(window1.webgpu, false)
		t.ok(Buffer.isBuffer(window1.native.handle))
		if (process.platform === 'linux') {
			t.ok([ 'x11', 'wayland' ].includes(window1.native.subsystem))
		}

		t.equal(window1.maximized, false)
		t.equal(window1.minimized, false)
		window1.setResizable(true)
		window1.maximize()
		if (await waitFor(() => window1.maximized)) {
			t.equal(window1.minimized, false)
			window1.restore()
			t.ok(await waitFor(() => !window1.maximized))
			t.equal(window1.minimized, false)
		}
		else {
			console.warn("WINDOW MANAGER IGNORED MAXIMIZE")
		}
		window1.setResizable(false)
		window1.minimize()
		if (await waitFor(() => window1.minimized)) {
			t.equal(window1.maximized, false)
			window1.restore()
			t.ok(await waitFor(() => !window1.minimized))
			t.equal(window1.maximized, false)
		}
		else {
			console.warn("WINDOW MANAGER IGNORED MINIMIZE")
		}

		t.equal(window2.focused, false)
		window1.focus()
		if (await waitFor(() => window1.focused)) {
			t.equal(window2.focused, false)
			t.equal(sdl.video.focused, window1)
			window2.show()
			window2.focus()
			t.ok(await waitFor(() => window2.focused))
			t.equal(window1.focused, false)
			t.equal(sdl.video.focused, window2)
			window1.focus()
			t.ok(await waitFor(() => window1.focused))
			window2.hide()
		}
		else {
			console.warn("WINDOW MANAGER IGNORED FOCUS")
		}

		t.equal(typeof window1.hovered, 'boolean')

		t.equal(typeof window1.render, 'function')

		t.equal(typeof window1.setIcon, 'function')

		t.equal(typeof window1.flash, 'function')
		t.equal(typeof window1.stopFlashing, 'function')

		t.equal(window1.display, sdl.video.displays[0])
		t.equal(window2.display, sdl.video.displays[0])

		t.equal(window1.destroyed, false)
		t.equal(window2.destroyed, false)
		window1.destroy()
		t.equal(window1.destroyed, true)
		t.equal(window2.destroyed, false)

		t.equal(sdl.video.windows.length, before + 1)
		t.equal(sdl.video.windows.at(-1), window2)
		t.ok(!sdl.video.windows.includes(window1))
		t.equal(window2.focused, false)
		t.notEqual(sdl.video.focused, window1)

		window2.destroy()
		t.equal(window1.destroyed, true)
		t.equal(window2.destroyed, true)

		t.equal(sdl.video.windows.length, before)
		t.ok(!sdl.video.windows.includes(window2))
	}
	finally {
		if (!window1.destroyed) { window1.destroy() }
		if (window2 && !window2.destroyed) { window2.destroy() }
	}
})

T.test("sdl::window parent", (t) => {
	const parent = sdl.video.createWindow({ visible: false })
	try {
		const child = sdl.video.createWindow({ visible: false, parent })
		const grandchild = sdl.video.createWindow({ visible: false, parent: child })
		const other = sdl.video.createWindow({ visible: false, parent })
		const closed = []
		for (const window of [ child, grandchild, other ]) {
			window.on('close', () => closed.push(window))
		}

		t.equal(child.parent, parent)
		t.equal(grandchild.parent, child)

		other.destroy()
		t.equal(parent.destroyed, false)

		parent.destroy()
		t.equal(child.destroyed, true)
		t.equal(grandchild.destroyed, true)
		t.equal(closed, [ other, grandchild, child ])
	}
	finally {
		if (!parent.destroyed) { parent.destroy() }
	}
})

T.test("sdl::window close listener of a child can destroy an ancestor", (t) => {
	for (const depth of [ 1, 2 ]) {
		const windows = [ sdl.video.createWindow({ visible: false }) ]
		try {
			for (let i = 0; i < depth; i++) {
				windows.push(sdl.video.createWindow({ visible: false, parent: windows.at(-1) }))
			}
			const sibling = sdl.video.createWindow({ visible: false, parent: windows[0] })
			const all = [ ...windows, sibling ]
			const closes = all.map(() => 0)
			for (const [ index, window ] of all.entries()) {
				window.on('close', () => { closes[index]++ })
			}
			windows.at(-1).on('close', () => { windows[0].destroy() })

			windows[0].destroy()
			t.equal(closes, all.map(() => 1))
			t.equal(all.map((w) => w.destroyed), all.map(() => true))
		}
		finally {
			if (!windows[0].destroyed) { windows[0].destroy() }
		}
	}
})

T.test("sdl::window setParent", (t) => {
	const first = sdl.video.createWindow({ visible: false })
	const second = sdl.video.createWindow({ visible: false })
	const window = sdl.video.createWindow({ visible: false })
	try {
		window.setParent(first)
		t.equal(window.parent, first)
		window.setParent(first)
		t.equal(window.parent, first)

		window.setParent(second)
		t.equal(window.parent, second)
		first.destroy()
		t.equal(window.destroyed, false)

		window.setParent(null)
		t.equal(window.parent, null)
		second.destroy()
		t.equal(window.destroyed, false)

		window.setParent(sdl.video.createWindow({ visible: false }))
		window.parent.destroy()
		t.equal(window.destroyed, true)
	}
	finally {
		for (const w of [ first, second, window ]) {
			if (!w.destroyed) { w.destroy() }
		}
	}
})

T.test("sdl::window has no listeners of its own", (t) => {
	const window = sdl.video.createWindow({ visible: false })
	try {
		t.equal(window.listenerCount('close'), 0)
		t.equal(window.listeners('close'), [])
		window.on('close', () => {})
		window.removeAllListeners('close')
		t.equal(window.listenerCount('close'), 0)
	}
	finally {
		window.destroy()
	}
})
