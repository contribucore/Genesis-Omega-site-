# Genesis Omega Website Experience and Release Standard

**Status:** BLUE — acceptance standard. Browser and real-device tests remain outstanding.

## Product promise

The website should feel like a clear doorway into ContribuCore and Genesis Omega—not a maze of technical pages. A new visitor should understand the mission and find a useful next step quickly. The owner should be able to operate the private command experience by voice, visuals, or simple text.

## Information architecture

### Public experience
1. **Home:** what ContribuCore and Genesis Omega are, why they exist, and the next step.
2. **Explore:** projects, products, research, and programs, each with honest readiness labels.
3. **Build:** roadmap, demonstrations, prototypes, and contribution paths.
4. **Research:** evidence, comparisons, test records, and source links.
5. **Opportunity:** practical services, learning, and ways to participate.
6. **About / Trust:** ownership, governance, privacy, accessibility, contact, and disclosures.

### Private command experience (separate authenticated application)
1. **Talk to Genesis:** voice capture, transcript, read-back, and conversational help.
2. **My Work:** projects, tasks, approvals, milestones.
3. **AI Bridge:** provider status, model choice, comparison, cost/usage, and disconnect controls.
4. **Create Studio:** image, 3D, CAD, video, audio, diagrams, code, and hardware workflows.
5. **Research & Tools:** tool discovery, evidence records, and capability registry.
6. **Knowledge Vault:** searchable, versioned, exportable user-owned records.
7. **Permissions & Activity:** connection scopes, approvals, audit log, and recovery.

Public project pages must never expose private command data or provider credentials.

## Interaction principles

- Mobile-first and usable on a narrow phone screen.
- Large touch targets, clear labels, generous spacing, readable contrast.
- One primary action per screen; secondary actions visually quieter.
- Plain language first; technical details available on demand.
- Use visual previews and examples instead of requiring long written instructions.
- Keep voice optional and always provide a keyboard/accessibility alternative.
- Show listening, processing, connected, disconnected, and error states clearly.
- Preserve navigation position and work context when moving between sections.
- Avoid dead ends: every page has a clear route home and a next step.
- Never hide important status or safety information behind decorative animation.
- Support reduced motion, zoom, keyboard navigation, captions, screen readers, and high-contrast needs.

## Visual direction

Use the approved ContribuCore visual identity as the brand anchor: metallic teal emblem and wordmark, with the futuristic cityscape/tagline artwork reserved for hero/editorial contexts. Keep the interface futuristic but calm: deep navy/teal base, restrained cyan highlights, subtle depth, clean typography, purposeful motion, and real product imagery or clearly labeled concept art. Do not invent fake product photos or imply concept renders are working hardware.

## Content and status labels

Use consistent evidence/readiness labels:
- **GREEN — Tested:** reproducible test and recorded result.
- **BLUE — Built/documented:** artifact exists; full validation is pending.
- **YELLOW — Research/testing:** feasibility or evidence is incomplete.
- **RED — Blocked/unsafe/disproven:** do not proceed until resolved.

Avoid marketing language that overstates functionality, AI autonomy, security, availability, performance, or readiness.

## Navigation and quality gates

- Every navigation item resolves to a real page or section.
- Every page has a consistent header, title, context, and route back.
- No placeholder buttons, dead links, empty forms, or misleading connection badges.
- Forms explain what is collected, where it goes, and whether submission actually occurred.
- External links are labeled when they leave the site.
- Links and controls have visible keyboard focus and meaningful accessible names.
- Check small-screen layout at 320 px, 375 px, 430 px, tablet, and desktop.
- Test portrait and landscape where useful.
- Check browser console, missing assets, broken images, 404s, and relative paths.
- Review metadata, page titles, descriptions, and social previews.
- Run accessibility checks and manual keyboard/screen-reader review.
- Scan public repository and build output for secrets and private data.
- Test forms with non-sensitive dummy data; verify no false success message.

## Release gates

A site is **available for preview** when the build succeeds and the preview URL is accessible.

A site is **publicly released** only after route/link checks, content review, mobile review, accessibility review, privacy/security review, and contact-path verification.

A private command center is **ready for owner use** only after authentication, authorization, secure provider credentials, backup/recovery, and device tests are complete.

## Current known boundary

The existing public GitHub Pages site and the new voice-first interface concept are separate from a production private command center. The voice concept is not yet integrated into the public home navigation, and its browser behavior has not yet been tested on the owner's iPhone and Chromebook. Do not imply the full Genesis Omega system is complete or connected.
