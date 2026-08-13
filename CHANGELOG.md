# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Self-improvement loop components (config/validate, lessons, failure_patterns, meta_reviewer, code_review)
- Aggregated health dashboard for all services
- Automated code review tool with security, performance, and style checks
- Pre-commit hook integration for code quality gates

### Changed

### Fixed

## [0.2.0] - 2026-07-17

### Added
- 69 Python modules across 5 domain layers (device, signal, session, stream, meditation, practice)
- 595 unit tests across DSP, device, session, signal, and stream domains
- BrainFlow Athena backend with BLE discovery, auto-reconnect, and session management
- Full signal pipeline: bandpower, artifact detection/gating, HRV, quality scoring
- Real-time WebSocket streaming with frame buffer and broadcaster
- Session recording to JSONL with manifest generation
- Meditation scoring (EA1) with calibration and practice tracking
- Journal & goals API with session persistence via SQLite
- Frontend with React/Vite, live band charts, session history, and analysis
- 21 recorded EEG sessions (2026-07-04 through 2026-07-17)
- Multiple signal quality output formats (bandpower plots, timeseries CSV, summary CSV)

### Changed
- Unified device management with backend factory pattern (BrainFlow, LSL, base)
- Streamed session data via WebSocket with frame-level metrics

### Fixed
- Broadcaster disconnect race conditions
- Battery level logging and warning thresholds
- Band power export name conflicts
- Session router ordering and analysis links
- Frontend band chart scaling and data binding

## [0.1.0] - 2026-07-04

### Added
- Initial scaffolding of Neurolink-v2 platform
- Core signal processing pipeline (bandpower, baseline, filtering)
- Muse Athena device streaming via BrainFlow
- Basic FastAPI backend with health and scan endpoints
- WebSocket live data streaming
- Frontend application shell with React + Vite
