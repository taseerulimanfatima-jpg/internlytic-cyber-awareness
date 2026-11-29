# Internlytic Cyber Awareness Training Portal

Phase 3 Internship Task: Cyber Security & Secure Coding (Internlytic Technologies).
An educational, frontend-only platform that teaches users to recognize cyber threats, build safer passwords and write more secure code.

**Live demo:** https://internlytic-cyber-awareness.vercel.app/
**GitHub repository:** https://github.com/taseerulimanfatima-jpg/internlytic-cyber-awareness

## Objectives
- Teach phishing, password safety and suspicious-link awareness.
- Let learners practice with fictional scenarios and get instant feedback.
- Demonstrate secure coding practices, and practice them in the project itself.
- Track real learning progress without collecting any personal data.

## Features
| Module | What it does |
|---|---|
| Home | Hero, feature cards, module previews, at-a-glance stats from real app data, safety disclaimer |
| Learning center | 3 beginner modules (phishing, passwords, links), each with objectives, explanation, attack indicators, a fictional example, preventive measures, key takeaways, section navigation, read time, completion tracking and an overall progress bar |
| Quiz | 10 fictional emails, SMS and notifications (6 unsafe, 4 safe). Each has 3 multiple-choice answers that name the verdict and the reason, a progress bar, correct/incorrect feedback with an explanation of why, a results screen (score ring, level, per-question summary, review of missed questions) and retake. Results feed the dashboard (latest, best, attempts, answer review, achievements) |
| Password analyzer | Local-only evaluation with a transparent 0 to 100 score (Length 40, Variety 20, Predictability 40), Weak / Medium / Strong levels, a live strength bar, score breakdown, checks, contextual suggestions, show/hide, Clear, auto-clear after 2 minutes, and a privacy panel. Variety is a small bonus only, and the tool states that a score is not a guarantee |
| Secure coding checklist | 8 practices (validation, hashing, error handling, injection, sensitive data, hardcoded credentials, best practices, secure error handling) with unsafe vs safer code and a completion bar |
| Progress dashboard | Modules completed, quiz attempts, latest score, correct/incorrect, quiz review with explanations, checklist completion, achievements, overall %, reset |

Responsive layout with a mobile menu, keyboard navigation, visible focus states and reduced-motion support.

## Design system
Dark navy surfaces with teal for actions and success, blue as the secondary accent and red reserved for risk. Pill navigation, segmented quiz progress, a progress ring on the dashboard, and a consistent card, button and focus style across every page.

## Screenshots
Captured from the app in a headless browser during a demo session (3 modules completed, a quiz with 2 mistakes, a demo password, 5 checklist items ticked). Replace them with screenshots of your live site before submitting if you prefer.

| Home | Learning module | Quiz with feedback |
|---|---|---|
| ![Home](docs/screenshots/01-home.png) | ![Module](docs/screenshots/03-learning-module-links.png) | ![Quiz](docs/screenshots/04-quiz-question-feedback.png) |

| Quiz results | Password analyzer | Secure coding checklist |
|---|---|---|
| ![Results](docs/screenshots/05-quiz-results.png) | ![Password](docs/screenshots/06-password-analyzer-strong.png) | ![Checklist](docs/screenshots/07-secure-coding-checklist.png) |

More: [phishing module](docs/screenshots/02-learning-module-phishing.png), [progress dashboard](docs/screenshots/08-progress-dashboard.png), [mobile home](docs/screenshots/09-mobile-home.png), [mobile quiz](docs/screenshots/10-mobile-quiz.png).

## Technology stack
HTML5, CSS3, vanilla JavaScript. No frameworks, build step, backend or database. Hosted on Vercel as a static site.

## Project structure
```
internlytic-cyber-awareness/
├── index.html          Page structure (6 sections, hash navigation)
├── style.css           Design system (dark navy, teal and blue)
├── script.js           Content, quiz, password meter, checklist, progress
├── vercel.json         Security headers (CSP, X-Frame-Options, etc.)
├── .gitignore
├── README.md
└── docs/screenshots/   Project screenshots for submission
```

## Run locally
Open `index.html` in a browser, or use the VS Code **Live Server** extension. No installation is required. (The security headers in `vercel.json` only take effect once deployed on Vercel.)

## Deploy (GitHub + Vercel)
1. Create a public GitHub repository and upload all files (`index.html` must be at the top level).
2. On vercel.com choose **Add New, Project**, import the repository, keep the defaults and click **Deploy**.
3. Add the live URL to this README.

## Security concepts demonstrated
- **Phishing awareness:** urgency, rewards, impersonation, look-alike domains, unexpected attachments.
- **Password safety:** length, character variety, common passwords, passphrases, multi-factor authentication.
- **XSS prevention:** the app never uses `innerHTML`; all text is inserted with `textContent`.
- **Content Security Policy:** `vercel.json` allows only same-origin scripts and styles and blocks all network requests, so data cannot be sent out.
- **Privacy by design:** no backend, cookies, analytics or login. The password field has `autocomplete="off"`, is never stored, logged or transmitted, and is cleared when you leave the page, click Clear, or close the tab.
- **Minimal storage:** `localStorage` (key `icatp.v1`) holds only module completion, quiz answers, attempts and checklist ticks, validated when loaded.

## Safe testing boundaries
- All messages, brands, domains and links are fictional (reserved `.test` and `example` names) and appear as text only.
- Test the password meter with demo passwords only, never real ones.
- The project contains no exploit, scanning, phishing-campaign or attack code. Do not use these techniques against real people, accounts or systems.
- This is an educational project, not a complete security audit.

## Testing performed
Final QA details are in [`docs/QA-REPORT.md`](docs/QA-REPORT.md). Summary:
- **Real browser (headless Chromium 158):** 55 interaction checks (navigation, mobile menu, Learn, full quiz via clicks and keyboard, dashboard sync, checklist, persistence, reset, password privacy, blocked or corrupted storage), layout checks at 6 viewport sizes (320 to 1440 px), console and network monitoring, and an automated accessibility scan (axe-core) of every page on desktop and phone.
- **Simulated browser (jsdom):** all 30 quiz answer options, 60 full quiz runs, 17 password classifications plus 3,000 random password strings, and the password idle-timer.
- **Not tested:** Safari, Firefox, real phones or tablets, screen readers, the live Vercel deployment.

## Known limitations
- Live demo and repository links must be added after you deploy.
- The security headers in `vercel.json` only apply on Vercel, not when opening `index.html` directly.
- Progress is stored per browser (localStorage), so it does not follow the learner to another device.
- The password score is an educational estimate. It cannot know whether a password was leaked or reused.

## Author
Taseer, BS Cyber Security and Digital Forensics, IUB. Built for the Internlytic Technologies internship.
