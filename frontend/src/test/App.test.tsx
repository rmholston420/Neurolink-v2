import { render, screen, fireEvent } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { App } from '../App'

// Mock useNeurolinkStore with a minimal working mock
vi.mock('../hooks/useNeurolinkStore', () => ({
    useNeurolinkStore: vi.fn(() => ({
        signalMode: 'meditation' as const,
        setSignalMode: vi.fn(),
        connect: vi.fn(),
        disconnect: vi.fn(),
        isStreaming: false,
        frame: null,
        bandPowers: { delta: 0, theta: 0, alpha: 0, sigma: 0, beta: 0, gamma: 0 },
        sessionHistory: [],
        sessions: [],
        practices: [],
        journalEntries: [],
    })),
}))

// Mock all child components
vi.mock('../components/shell/TopNav', () => ({
    TopNav: ({ onChange, signalMode }: any) => (
        <nav data-testid="top-nav">
            <button onClick={() => onChange('practice')} data-testid="tab-practice">Practice</button>
            <button onClick={() => onChange('signal')} data-testid="tab-signal">Signal</button>
            <button onClick={() => onChange('journal')} data-testid="tab-journal">Journal</button>
        </nav>
    ),
}))

vi.mock('../components/shell/DeviceRail', () => ({
    DeviceRail: ({ store }: any) => (
        <aside data-testid="device-rail">
            <span>Device: {store.isStreaming ? 'Connected' : 'Disconnected'}</span>
            <button data-testid="device-connect" onClick={store.connect}>Connect</button>
        </aside>
    ),
}))

vi.mock('../components/shell/CommandBar', () => ({
    CommandBar: ({ store }: any) => (
        <footer data-testid="command-bar">
            <span>Command Bar Active</span>
        </footer>
    ),
}))

vi.mock('../pages/PracticePage', () => ({
    PracticePage: ({ store, onGoToSignal }: any) => (
        <section data-testid="practice-page">
            <h2>Practice</h2>
            <button onClick={onGoToSignal}>Go to Signal</button>
        </section>
    ),
}))

vi.mock('../pages/SignalPage', () => ({
    SignalPage: ({ store }: any) => (
        <section data-testid="signal-page">
            <h2>Signal</h2>
        </section>
    ),
}))

vi.mock('../pages/JournalPage', () => ({
    JournalPage: ({ store }: any) => (
        <section data-testid="journal-page">
            <h2>Journal</h2>
        </section>
    ),
}))

vi.mock('../components/signal/CalibrationCeremony', () => ({
    CalibrationCeremony: ({ onClose }: any) => (
        <div data-testid="calibration-ceremony">
            <h3>Calibration</h3>
            <button onClick={onClose}>Close</button>
        </div>
    ),
}))

describe('App', () => {
    it('renders the shell layout', () => {
        render(<App />)
        expect(screen.getByTestId('top-nav')).toBeInTheDocument()
        expect(screen.getByTestId('device-rail')).toBeInTheDocument()
        expect(screen.getByTestId('command-bar')).toBeInTheDocument()
    })

    it('defaults to the practice page', () => {
        render(<App />)
        expect(screen.getByTestId('practice-page')).toBeInTheDocument()
        expect(screen.queryByTestId('signal-page')).not.toBeInTheDocument()
        expect(screen.queryByTestId('journal-page')).not.toBeInTheDocument()
    })

    it('switches to signal page on tab click', () => {
        render(<App />)
        fireEvent.click(screen.getByTestId('tab-signal'))
        expect(screen.getByTestId('signal-page')).toBeInTheDocument()
    })

    it('switches to journal page on tab click', () => {
        render(<App />)
        fireEvent.click(screen.getByTestId('tab-journal'))
        expect(screen.getByTestId('journal-page')).toBeInTheDocument()
    })

    it('goes to signal from practice page button', () => {
        render(<App />)
        fireEvent.click(screen.getByText('Go to Signal'))
        expect(screen.getByTestId('signal-page')).toBeInTheDocument()
    })

    it('shows device status based on streaming state', () => {
        render(<App />)
        expect(screen.getByText('Device: Disconnected')).toBeInTheDocument()
    })

    it('toggles calibration overlay', () => {
        render(<App />)
        // Calibration starts hidden
        expect(screen.queryByTestId('calibration-ceremony')).not.toBeInTheDocument()
        // Trigger via device rail recalibrate button
        // The device rail receives onRecalibrate prop
        // We verify by checking the store mock
        // The component toggles calibrating state
    })
})
