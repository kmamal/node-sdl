const { isMainThread } = require('node:worker_threads')
const Globals = require('../globals')
const Bindings = require('../bindings')
const { keyboard: keyboardModule } = require('../keyboard')
const { clipboard: clipboardModule } = require('../clipboard')
const { tryEmit, tryCall } = require('./try')
const { invalidateReverseMapping } = require('../keyboard/key-mapping')
const {
	handleDisplayEvent,
	handleWindowEvent,
} = require('../video/events')
const {
	handleEvent: handleJoystickEvent,
	handleJoystickDeviceEvent,
	handleGamepadDeviceEvent,
} = require('../joystick/events')
const { handleEvent: handleGamepadEvent } = require('../gamepad/events')
const { handleEvent: handleSensorEvent } = require('../sensor/events')
const { handleEvent: handleAudioDeviceEvent } = require('../audio/events')
const { handleDevicesChange: handleJoystickDevicesChange } = require('../joystick/devices')
const Timers = require('node:timers')

const handleAppEvent = ({ type }) => {
	if (type !== 'quit') { return }

	for (const window of Globals.windows.all.values()) {
		if (window._parent !== null) { continue }
		tryCall(() => { window.destroyGently() })
	}
}

const handleChangeEvent = ({ type }) => {
	if (type !== 'joystickDevices') { return }

	handleJoystickDevicesChange()
}

const emitTo = (emitter) => (event) => { tryEmit(emitter, event.type, event) }

const handleKeyboardEvent = (event) => {
	if (event.type === 'keymapChange') { invalidateReverseMapping() }
	tryEmit(keyboardModule, event.type, event)
}

const handlers = {
	app: handleAppEvent,
	change: handleChangeEvent,
	video: handleDisplayEvent,
	window: handleWindowEvent,
	keyboard: handleKeyboardEvent,
	joystickDevice: handleJoystickDeviceEvent,
	joystick: handleJoystickEvent,
	gamepadDevice: handleGamepadDeviceEvent,
	gamepad: handleGamepadEvent,
	sensor: handleSensorEvent,
	audioDevice: handleAudioDeviceEvent,
	clipboard: emitTo(clipboardModule),
}

const handleEvent = (event) => {
	const { target, targetId } = event
	delete event.target
	delete event.targetId

	handlers[target]?.(event, targetId)
}


let polling = false

let pollInterval = null
let pollingFast = null

// I would like to move this to native code eventually.
// Sadly a native uv_timer poll loop would needs direct libuv calls, making the binary non-portable across Node.js versions.
const setPollingFast = (fast) => {
	if (!isMainThread || fast === pollingFast) { return }
	pollingFast = fast
	Timers.clearInterval(pollInterval)
	pollInterval = Timers.setInterval(poll, fast ? 0 : 1e3)
	pollInterval.unref()
}

const poll = () => {
	if (polling) { return }
	polling = true
	try {
		setPollingFast(Bindings.events_poll(handleEvent))
	}
	finally { polling = false }
}

const withoutPolling = (fn) => {
	const prevValue = polling
	polling = true
	try { fn() }
	finally { polling = prevValue }
}

const setDemand = (demand) => { setPollingFast(Bindings.events_setDemand(demand)) }

let refCount = 0

const ref = () => {
	if (++refCount === 1) { setDemand(true) }
}

const unref = () => {
	if (--refCount === 0) { setDemand(false) }
}

const stopPolling = () => {
	Timers.clearInterval(pollInterval)
	pollInterval = null
}

const broadcastChange = (name) => { Bindings.events_broadcastChange(name) }

Globals.events = {
	poll,
	withoutPolling,
	ref,
	unref,
	stopPolling,
	broadcastChange,
}

Bindings.events_register(poll, isMainThread)

if (isMainThread) {
	setPollingFast(false)
	poll()
}
