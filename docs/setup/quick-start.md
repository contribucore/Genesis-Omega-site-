# Quick Setup

This guide offers a beginner path and a developer path. You do not need to install special software just to read the project.

## Beginner path — read and understand

1. Open the repository README.
2. Open the [project status](../PROJECT-STATUS.md) to see what is proposed and what still needs work.
3. Read the [architecture overview](../architecture/overview.md).
4. Read the [contributor guide](../../CONTRIBUTING.md) before proposing changes.
5. Choose one small documentation, research, accessibility, or test task.

## Developer path — Chromebook/Linux or another computer

1. Use a supported browser and sign in to GitHub.
2. If working locally, install Git using your Linux distribution's package manager.
3. Clone the repository:
   ```bash
   git clone https://github.com/contribucore/Genesis-Omega-site-.git
   cd Genesis-Omega-site-
   ```
4. Inspect the files before editing. Create a separate branch for a focused change:
   ```bash
   git switch -c docs/describe-your-change
   ```
5. Preview `index.html` in a browser. The initial site is static HTML and needs no build system.
6. Check links and spelling, review the diff, and ensure no secrets or private information are included:
   ```bash
   git status
   git diff --check
   git diff
   ```
7. Commit and push only after reviewing the change:
   ```bash
   git add README.md index.html docs CONTRIBUTING.md
   git commit -m "Describe the focused change"
   git push -u origin docs/describe-your-change
   ```
8. Open a pull request and explain purpose, evidence, tests, and risks.

If you are not comfortable with Git commands, use GitHub's web interface to edit a file or create a branch. Never paste passwords, tokens, or recovery codes into chat or repository files.

## Hardware path — safety first

Do not begin wiring from a generic diagram. First photograph or transcribe the exact board labels and module markings, identify the board revision, and obtain its pinout from a reliable manufacturer or board source. Confirm logic voltage and power requirements. The classic ESP32 and ESP32D are separate devices until proven otherwise. Disconnect power before changing connections.

The MPU-6050 wiring and test plan must be checked against the exact breakout board and ESP32 pin assignment before connection. Avoid powering motors, relays, or other loads directly from GPIO pins.

## First useful tasks

- Correct a documentation typo with a focused change.
- Test a navigation link and report the result.
- Review the page with keyboard-only navigation.
- Add a dated source to a research note.
- Write a test plan before changing firmware.

## Troubleshooting

- **Clone or push denied:** verify repository access and branch permissions in GitHub; do not share access tokens.
- **Page not updating:** check the branch and commit shown by GitHub; a static page may need the repository's Pages settings configured before it is publicly hosted.
- **Hardware does not respond:** disconnect power, re-check board identity, pinout, voltage, wiring, and firmware before retrying.
