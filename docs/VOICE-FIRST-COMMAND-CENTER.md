# Genesis Omega Voice-First Command Center

**Status:** BLUE — interface concept built; not connected to live Genesis services or AI providers.  
**Branch:** `genesis-platform-shell`  
**Page:** `voice-command-center.html`

## Product decision

Genesis Omega should be voice-first and visual-first. Users must be able to speak naturally, see a readable transcript, hear text read aloud, and navigate with large, plain-language controls. Typing remains optional, not mandatory.

## Experience principles

1. **Speak naturally:** no command syntax or technical vocabulary required.
2. **Show what was heard:** display the transcript before any action.
3. **Read it back:** provide optional text-to-speech.
4. **One clear next step:** avoid crowded menus and unexplained technical settings.
5. **Human approval:** consequential actions require a clear preview and explicit approval.
6. **Accessible fallback:** if browser speech capture is unavailable, explain how to use the device keyboard microphone or type.
7. **User control:** microphone use must be initiated by the user; show listening state and stop control.
8. **Honest capability labels:** distinguish a visual prototype from a live AI connection, backend, memory store, or automation.

## Prototype behavior

- Uses browser SpeechRecognition / webkitSpeechRecognition when present.
- Uses browser speechSynthesis for read-aloud when present.
- Provides six large navigation-intent tiles, transcript display, copy and clear controls, and optional text entry.
- Does not transmit audio or text to Genesis servers or AI providers.
- Does not execute actions, connect accounts, save user data, or authenticate users.
- Browser speech recognition may rely on device/browser services; availability and privacy behavior vary by browser and operating system.

## Required production stages

### Stage A — Usability validation
- Test on iPhone Safari and Chromebook Chrome.
- Verify microphone permission prompts, start/stop, interim/final transcript, errors, and keyboard-microphone fallback.
- Test screen readers, keyboard navigation, zoom, contrast, reduced motion, and large touch targets.
- Ask the user to complete common tasks without technical instructions; record friction and improve.

### Stage B — Voice interaction service
- Add authenticated, encrypted session handling.
- Define consent, recording/transcript retention, deletion, and provider disclosure.
- Add speech-to-text and text-to-speech adapters with provider-independent interfaces.
- Never store raw audio by default; retention must be explicit and user-controlled.
- Show transcript and intended action before execution.

### Stage C — Genesis AI Gateway
- Create provider adapters for OpenAI, Anthropic Claude, Google Gemini, and compatible local models.
- Store provider credentials server-side in a secrets manager; never in public HTML or browser JavaScript.
- Show connection status, model/provider identity, cost/usage where available, and failure state.
- Support single-provider mode, user-selected routing, and side-by-side comparison.
- Preserve exportable user-owned project memory separately from provider conversation history.
- Add timeouts, rate limits, retries, data minimization, and provider-specific privacy controls.

### Stage D — Safe orchestration
- Separate read-only research from actions that change external systems.
- Require explicit human approval for publishing, purchases, messages, account changes, deletion, or other consequential actions.
- Keep an audit trail of what was requested, what the system proposed, what was approved, and what happened.
- Provide cancel, undo/compensation where possible, and clear failure recovery.

## Acceptance criteria

Do not mark voice-first interaction production-ready until both target devices are tested, user tasks are completed successfully, accessibility checks are recorded, privacy behavior is documented, and the AI gateway is authenticated and independently security-reviewed.
