import '@testing-library/jest-dom'

// Mock WebSocket for tests
globalThis.WebSocket = class WebSocket {
    constructor(url) {
        this.url = url
        this.readyState = 1
        this.onopen = null
        this.onmessage = null
        this.onclose = null
        this.onerror = null
    }
    send() {}
    close() { this.readyState = 3; if (this.onclose) this.onclose({}) }
}

// Mock navigator.mediaDevices for EEG hardware access
Object.defineProperty(globalThis.navigator, 'mediaDevices', {
    value: { getUserMedia: () => Promise.resolve(new MediaStream()) },
    writable: true,
})
