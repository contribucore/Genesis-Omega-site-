# Command Center Stage 1 — Verification Test Plan
**Status:** Test plan written; tests not yet executed in a real browser.  
**Target:** `command-center-prototype/index.html`  
**Data warning:** Use synthetic records only. This prototype is not secure storage.

## Test environment record
For each run, record date/time, browser and version, operating system/device, repository commit, screen size, and result. Do not record personal data.

## Functional tests
1. **First visit:** clear only test browser storage; open the prototype; confirm empty project/task/idea counts and no JavaScript errors.
2. **Create project:** add a project with all fields; confirm it appears, count increments, and it remains after page refresh.
3. **Create task:** add a task linked to that project; confirm project name and priority appear.
4. **Complete task:** toggle completion; confirm open-action count decrements and state survives refresh.
5. **Create research item:** add a synthetic note for each allowed status; confirm text and status display.
6. **HTML safety:** enter strings such as `<img src=x onerror=alert(1)>` and quotes in text fields; confirm they display as text and no script runs.
7. **Export:** export a backup; confirm a JSON file downloads and contains format, version 1, export timestamp, and data arrays.
8. **Valid import:** import a separate valid backup; confirm merge and retained existing records.
9. **Duplicate IDs:** import a backup with an ID already present; confirm rejection and no data changes.
10. **Malformed shapes:** try missing arrays, null records, arrays where objects are expected, invalid types, oversized strings, invalid priority/status/department, duplicate IDs, and tasks linked to nonexistent projects; each must be rejected without changing current data.
11. **Unsupported version:** import a backup with version 2; confirm rejection.
12. **Oversized file:** import a file larger than 5 MB; confirm rejection without parsing or mutation.
13. **Storage unavailable/full:** simulate blocked localStorage or quota failure; confirm visible warning and export guidance.
14. **Corrupt saved data:** place malformed JSON or malformed records under the app storage key; reload; confirm warning and raw recovery copy if browser storage permits.
15. **Second-device restore:** export on device A, import on device B, compare counts and record contents. This proves manual portability only, not synchronization.
16. **Mobile layout and accessibility:** test narrow viewport, zoom, keyboard focus, labels, headings, contrast, screen-reader announcements, and touch target usability.

## Import validation rules
- Maximum 500 records per collection and 5 MB per import file.
- IDs must be non-empty strings no longer than 80 characters and unique within their collection.
- Project names max 100 characters; milestone max 160.
- Task names max 160; priority must be High, Normal, or Later; done must be boolean; project references must be blank or reference an imported/current project.
- Research text max 1,200; status must match the four supported evidence states.
- All date fields must be strings no longer than 80 characters.
- Import is merge-only; duplicate IDs reject the whole import. Existing records remain unchanged on validation failure.

## Release gate
Do not mark Stage 1 verified until all applicable tests pass in at least one desktop browser and one mobile browser, with a second-device restore test and recorded evidence. A successful static-site deployment does not satisfy these tests.
