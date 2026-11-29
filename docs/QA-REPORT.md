# QA Report: Internlytic Cyber Awareness Training Portal

Date: 28 Nov 2026. Method: automated tests in real headless Chromium 158 (puppeteer) and jsdom, plus manual code review and visual inspection of screenshots. Nothing is listed as passed unless it was run.

## Passed
| Area | What was verified |
|---|---|
| Layout | No horizontal overflow on any of the 6 pages at 1440, 1024, 920, 768, 390 and 320 px; page titles not hidden under the sticky header (18 checks) |
| Console and network | 0 console errors or warnings, 0 failed requests, 0 CSP violations (served with the `vercel.json` headers) |
| Accessibility (axe-core) | 0 violations on all 6 pages at desktop and phone width (12 scans) |
| Navigation | All nav links, aria-current, document titles, unknown hash falls back to Home, browser back, skip link, mobile menu open/close/Escape |
| Learn | Tab switching, section chips scroll, mark complete / undo, focus kept, progress bar and nav % update |
| Quiz | All 30 answer options (jsdom), 60 full runs (all-right, all-wrong, fixed and random), real click and keyboard runs; score, feedback, results, retake, review of misses |
| Dashboard | Attempts, latest, best, correct/incorrect, review with the learner's own answers, achievements, overall %, all matched the quiz and checklist state; reset works |
| Checklist | 8 items expand, tick, progress bar, persistence |
| Password analyzer | 17 classifications correct; parts always sum to the score; 3,000 random strings with no rule violation; show/hide; Clear; cleared on leaving the page and on page hide; idle timer (2 min, simulated clock) |
| Privacy | After typing passwords the password was absent from localStorage, sessionStorage, cookies, page text, title, URL and console; 0 network requests while typing; code contains no fetch/XHR/beacon/WebSocket/console/sessionStorage/innerHTML assignment |
| Persistence and edge cases | Reload keeps progress; works with storage blocked; invalid or corrupted stored data is ignored; older saved format loads |

## Failed during testing (all fixed)
| # | Issue | Fix |
|---|---|---|
| 1 | Learn page overflowed sideways on phones (scroll width 705 px at 390 px) | Grid column made shrinkable |
| 2 | Menu button stuck out 3 px at 320 px | Brand text hidden on very small screens |
| 3 | "Skip to content" link changed the hash and switched the page to Home | Link now only moves focus |
| 4 | On page load focus was placed in main, so Tab skipped the skip link and navigation | Focus only moves on navigation |
| 5 | Moving focus scrolled page titles under the sticky header | preventScroll plus scroll padding |
| 6 | Password page skipped a heading level (axe: heading-order) | Section labels changed to h2 |
| 7 | Small touch targets (chips, summary, brand link) | Minimum heights added |
| 8 | Focus lost after switching module tab, marking complete, Next, Retake and finishing the quiz | Focus restored to a sensible element |
| 9 | Whole quiz box was a live region (noisy for screen readers) | Only the feedback is announced |
| 10 | Quiz Q8 and the Links lesson explained "domain" inconsistently | Both now teach the same rule (read right to left; last two parts name the owner) |
| 11 | Password page said its policy blocks network requests, which is only true when deployed | Wording corrected |
| 12 | Dashboard "Correct/Incorrect answers" did not say they refer to the latest attempt | Labels clarified |
| 13 | No favicon (would cause a 404 on Vercel) | Inline icon added |
| 14 | Selected module tab hid its status badge; empty password checks showed a red cross | Styling fixed |
| 15 | (Earlier) 20 repeated letters scored Medium | Very few unique characters always Weak |

## Remaining limitations
- Not tested: Safari, Firefox, real phones or tablets, screen readers, or the live Vercel site.
- Checkboxes in the checklist are inside collapsed items, so each item must be opened before ticking (intentional).
- Progress is per browser and not shared across devices.
- The password score is an estimate and cannot detect leaked or reused passwords.
- README links for the live demo and repository must be filled in after deployment.

## Final completion audit (28 Nov 2026)
- 52 requirement and static checks against the assignment PDF (modules, quiz data, checklist items, password levels, links, assets, duplicate ids, README sections and counts, `vercel.json`, CSP) passed.
- Re-ran every suite: 55 of 55 real-browser interaction checks, 30 answer paths, 60 quiz runs, 17 password cases, 3,000 fuzz strings, 6-viewport layout scan, 12 axe scans, header-overlap check (3 stable runs).
- Found and fixed: page changes scrolled smoothly (now instant), and the quiz results summary ran together (separators added).
- Generated 10 screenshots into `docs/screenshots/` (visually inspected: Learn, quiz feedback, results).
- Still open (cannot be done from here): live Vercel URL and GitHub URL in the README, LinkedIn offer-letter post, and testing on Safari, Firefox, real phones and screen readers.
