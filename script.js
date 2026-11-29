'use strict';
/* Internlytic Cyber Awareness Training Portal
   Security notes: no innerHTML (DOM built with textContent), no network calls,
   passwords are never stored/logged/sent, localStorage keeps only scores and ticks. */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
function el(tag, props = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'class') n.className = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v);
  }
  n.append(...kids);
  return n;
}

/* ---------- Content ---------- */
const MODULES = [
  { id: 'phishing', title: 'Phishing awareness',
    intro: 'Learn how scammers pretend to be someone you trust, and how to respond safely.',
    objectives: ['Explain what phishing is and why it works', 'Recognize the most common warning signs', 'Respond safely to a suspicious message'],
    explain: ['Phishing is a scam where an attacker pretends to be someone you trust, such as a bank, courier, employer or friend, to trick you into giving away information, money or access.',
      'It works because it targets people, not technology. Messages create pressure (urgency, fear or excitement) so you act before you think. Phishing arrives by email, text message, phone call and social media.',
      'A successful attack can lead to stolen accounts, financial loss or malware on your device.'],
    indicators: [{ t: 'Urgency or threats', d: '"Act within 1 hour or your account will be closed."' }, { t: 'Unexpected rewards', d: 'Prizes, refunds or gifts you never asked for.' },
      { t: 'Mismatched sender or link', d: 'The display name looks right, but the address or domain is different.' }, { t: 'Requests for secrets', d: 'Real companies do not ask for your password or one-time codes.' },
      { t: 'Unexpected attachments', d: 'Invoices, zip files or documents you were not expecting.' }, { t: 'Unusual requests from "bosses"', d: 'Gift cards, secrecy or changed payment details.' }],
    example: { label: 'Fictional email from "Example Bank Security"', parts: ['Your account is locked. ', { m: 'Verify within 1 hour' }, ' at ', { m: 'http://secure-examplebank-login.example.test' }, ' or it will be closed.'],
      gives: ['Fear plus a one-hour deadline pushes you to act fast.', 'The link is a look-alike address, not the bank\'s real website.', 'It asks you to sign in through a link in a message.'] },
    prevent: ['Pause. Urgency is a warning sign, not a reason to hurry.', 'Do not click. Open the official app or type the address yourself.', 'Never share passwords or one-time codes.', 'Confirm with the sender using a contact method you already trust.', 'Report the message, then delete it.'],
    takeaways: ['Phishing exploits emotion, not technology.', 'Verify through a second, trusted channel.', 'Reporting a scam protects other people too.'],
    practice: { href: '#quiz', label: 'Practice in the quiz' } },
  { id: 'password', title: 'Password safety',
    intro: 'Understand why long, unique passwords and multi-factor authentication protect you.',
    objectives: ['Explain why password length and uniqueness matter', 'Create a strong passphrase', 'Describe how password managers and multi-factor authentication help'],
    explain: ['Attackers rarely guess passwords by hand. Software tries millions of common passwords, and passwords leaked from one website are tried on other websites (called credential stuffing).',
      'That is why a long, unique password is safer than a short, complicated one. Every extra character makes guessing much harder, and a unique password means one leak cannot unlock your other accounts.',
      'Multi-factor authentication (MFA) adds a second proof, such as a code from an app, so a stolen password alone is not enough.'],
    indicators: [{ t: 'Short passwords', d: 'Under 12 characters can be guessed quickly.' }, { t: 'Personal details', d: 'Names, birthdays and phone numbers are easy to find out.' },
      { t: 'Common words and patterns', d: '"password", "qwerty" and "123456" are tried first.' }, { t: 'Reused passwords', d: 'One leak exposes every account that shares it.' },
      { t: 'Unsafe storage', d: 'Passwords in sticky notes, screenshots or shared chats.' }],
    example: { label: 'Fictional comparison (never reuse these)', parts: ['Weak:    ', { m: 'Pakistan123' }, '\nBetter:  correct-lamp-river-orbit-47\nBest:    a unique password made and stored by a password manager'],
      gives: ['A common word plus a simple number is guessed quickly.', 'A passphrase of unrelated words is long yet easy to remember.', 'A password manager lets every account have its own strong password.'] },
    prevent: ['Use at least 12 characters. Longer is better.', 'Use a different password for every account.', 'Use a password manager to remember them.', 'Turn on multi-factor authentication, starting with email and banking.', 'Change a password right away if a service reports a breach.'],
    takeaways: ['Length and uniqueness beat clever tricks.', 'A password manager removes the need to memorize many passwords.', 'MFA protects you even if a password leaks.'],
    practice: { href: '#password', label: 'Try the password checker' } },
  { id: 'links', title: 'Suspicious links',
    intro: 'Find the real destination of a link before you click it.',
    objectives: ['Identify the real domain in a web address', 'Spot look-alike and misleading links', 'Decide safely whether to open a link'],
    explain: ['A link can show one thing and open another. In emails and texts the visible words can say anything, so the real destination is in the address itself.',
      'The part of the address between https:// and the first single slash shows who owns the page. Read it from right to left: the last two parts (usually) name the owner. In https://examplebank.com.secure-check.example.net/login the site belongs to example.net. The words "examplebank.com" at the start are only labels placed there to fool you.',
      'The padlock and "https" only mean the connection is encrypted. They do not prove a site is trustworthy. Shortened links and QR codes hide the destination completely, so treat them with extra care.'],
    indicators: [{ t: 'Look-alike spelling', d: '"examp1e" with a number, or "rn" instead of "m".' }, { t: 'Brand name in a subdomain', d: 'The real domain comes after the brand name.' },
      { t: 'Odd domain for the sender', d: 'A courier or bank using an unrelated website name.' }, { t: 'Shortened links and QR codes', d: 'You cannot see where they lead.' },
      { t: 'Sign-in requests in messages', d: 'Links that ask you to log in or "confirm" details.' }],
    example: { label: 'Fictional text message', parts: ['Your parcel is waiting. Confirm delivery: ', { m: 'https://parcel-example.delivery-check.example.net/confirm' }],
      gives: ['You were not expecting a parcel and the sender is unknown.', 'The real domain is example.net, not a courier company.', 'It wants you to act on the link instead of using the courier\'s app.'] },
    prevent: ['Hover over a link (or long-press on a phone) to preview its real address.', 'Read the address from right to left, stopping at the first single slash. The last two parts usually name the owner.', 'Type the address yourself or use a saved bookmark for banks and shops.', 'Be careful with shortened links and unexpected QR codes.', 'If you already clicked, enter nothing, close the page, and change your password if you did.'],
    takeaways: ['The domain tells you who owns the page.', 'HTTPS means encrypted, not trustworthy.', 'When in doubt, go to the site yourself.'],
    practice: { href: '#quiz', label: 'Practice in the quiz' } }
];

const QUIZ = [
  { from: 'SMS from "Prize Center"', text: 'Congratulations! You won a free phone. Click http://free-prize.example.test/claim immediately to claim your prize.', unsafe: true,
    why: 'A surprise reward plus urgency is a classic phishing tactic. Never claim prizes you did not enter for.',
    o: ['Unsafe: a surprise prize with an urgent link is a classic scam', ['Safe: free prizes are common promotions', 'You never entered a contest, and real promotions do not rush you to click.'], ['Safe, as long as I do not type a password', 'Simply opening a suspicious link can load fake forms or malware.']] },
  { from: 'Email from "Example Bank Security"', text: 'Your account is locked. Verify now at http://secure-examplebank-login.example.test or it will be closed in 1 hour.', unsafe: true,
    why: 'Fear, a tight deadline and a link on a look-alike domain. Open your banking app directly instead.',
    o: ['Unsafe: fear, a deadline and a look-alike link', ['Safe: banks send lock notices like this', 'Banks do not ask you to fix a problem through a link with a one-hour limit.'], ['Unsafe only because the email has no logo', 'Logos are easy to copy. Judge the pressure and the link address instead.']] },
  { from: 'Email from a coworker (you expected it)', text: 'Hi team, the meeting moved to 3 PM in Room 204. The agenda is in the calendar invite. Thanks, Sara', unsafe: false,
    why: 'Expected sender, no link or attachment, no pressure, and nothing sensitive is requested.',
    o: ['Safe: expected sender, nothing sensitive asked, no pressure', ['Unsafe: any email about a meeting is suspicious', 'Ordinary messages exist. This one has no link, attachment or request for secrets.'], ['Unsafe: it should have asked me to confirm by link', 'Safe messages do not need links. Being asked to click would be the warning sign.']] },
  { from: 'Email from "IT Helpdesk"', text: 'Your password expires today. Reply to this email with your current password to keep your access.', unsafe: true,
    why: 'Legitimate IT teams never ask for your password. Replying hands it to the attacker.',
    o: ['Unsafe: IT teams never ask you to send your password', ['Safe: it came from IT so it must be official', 'Names are easy to fake. Real IT staff never need your password.'], ['Safe, if I only reply with part of the password', 'Any part of a password you share helps an attacker.']] },
  { from: 'SMS from ExampleApp (you just tapped "Sign in")', text: 'Your sign-in code is 482913. Do not share this code with anyone.', unsafe: false,
    why: 'You requested it, it has no link, and it warns you not to share. It is safe as long as you never give the code to anyone.',
    o: ['Safe: I requested it and will not share it with anyone', ['Unsafe: it contains a code', 'One-time codes are normal when you asked for them. Only sharing the code is risky.'], ['Safe, and I can give the code to anyone who asks', 'Never share codes. Anyone asking for one is trying to take over your account.']] },
  { from: 'Email from "Accounts"', text: 'Invoice attached. Open invoice_2026.zip and click "Enable macros" to view the details.', unsafe: true,
    why: 'Unexpected zip files and "enable macros" requests are common malware delivery methods.',
    o: ['Unsafe: an unexpected zip file asking me to enable macros', ['Safe: invoices are normal business messages', 'Invoices are normal, but unexpected ones asking for macros are a common malware method.'], ['Safe if my antivirus is running', 'Antivirus is one layer, not permission. Do not open unexpected attachments.']] },
  { from: 'Notification from ExampleShop (you ordered today)', text: 'Your order #10482 has shipped. Track it by opening the ExampleShop app on your phone.', unsafe: false,
    why: 'It points you to an app you already trust instead of a link, and nothing is demanded.',
    o: ['Safe: it points to an app I already use and has no link', ['Unsafe: every shipping message is a scam', 'Shipping updates are legitimate when you ordered. This one has no link or demand.'], ['Unsafe: it should include a tracking link', 'A link is not needed, and links in messages are what scammers rely on.']] },
  { from: 'Email from "Example Bank Alerts"', text: 'Security alert: review recent activity at https://examplebank.com.account-review.example.test/login', unsafe: true,
    why: 'The address ends in example.test, so that is who owns the site. "examplebank.com" is only a label placed at the start to fool you.',
    o: ['Unsafe: the real domain is not examplebank.com', ['Safe: the address contains "examplebank.com"', 'The brand name is only a subdomain. The real site is the domain before the first single slash.'], ['Safe: it uses https', 'https only means the connection is encrypted. It does not prove the site is trustworthy.']] },
  { from: 'Message from your "manager"', text: 'I am in a meeting and cannot talk. Buy 5 gift cards for a client and send me the codes. Keep this between us.', unsafe: true,
    why: 'Impersonating a boss, secrecy and gift-card payments are signs of a scam. Confirm by calling them on a known number.',
    o: ['Unsafe: secrecy and gift cards are signs of a scam', ['Safe: my manager is busy so this is normal', 'Scammers impersonate managers on purpose. Confirm on a number you already know.'], ['Safe if I buy only one card first', 'Paying with gift cards on the request of an unverified message is always a scam pattern.']] },
  { from: 'SMS from your dentist (appointment you booked)', text: 'Reminder: your appointment is tomorrow at 10 AM. To reschedule, call the clinic number on your appointment card.', unsafe: false,
    why: 'It matches something you did, has no suspicious link, and tells you to use a number you already have.',
    o: ['Safe: no link, matches my booking, uses a number I already have', ['Unsafe: it mentions an appointment', 'Appointment reminders are legitimate when you booked one.'], ['Unsafe: it asks me to call', 'Calling a number you already have is the safe response, not a risk.']] }
];

const CODING = [
  { id: 'input', title: 'Validate user input',
    why: 'Treat all input as untrusted. Check type, length and format on the server, and use parameterized queries to prevent injection.',
    bad: 'db.query("SELECT * FROM users WHERE id=" + req.query.id);',
    good: 'const id = Number.parseInt(req.query.id, 10);\nif (!Number.isInteger(id)) return res.status(400).send("Invalid request");\ndb.query("SELECT * FROM users WHERE id = ?", [id]);' },
  { id: 'hash', title: 'Hash passwords with a secure algorithm',
    why: 'Never store plain text or fast hashes like MD5/SHA-1. Use a slow, salted algorithm: bcrypt, scrypt or Argon2.',
    bad: 'user.password = md5(password);',
    good: 'const hash = await bcrypt.hash(password, 12);\nuser.passwordHash = hash;\n// later: await bcrypt.compare(input, user.passwordHash)' },
  { id: 'errors', title: 'Never expose sensitive information in error messages',
    why: 'Stack traces, SQL errors and "user not found" vs "wrong password" help attackers. Show generic messages and log details privately.',
    bad: 'res.status(500).send(err.stack);\nres.send("No account with that email");',
    good: 'logger.error(err);               // private log\nres.status(500).send("Something went wrong. Please try again.");\nres.status(401).send("Invalid email or password");' },
  { id: 'injection', title: 'Protect against common injection vulnerabilities',
    why: 'Injection happens when untrusted input becomes part of a command or page. Use parameterized queries, avoid building commands from input, and escape or use textContent when showing user data (prevents XSS).',
    bad: 'element.innerHTML = userComment;\nexec("ping " + host);',
    good: 'element.textContent = userComment;\nexecFile("ping", ["-c", "1", validatedHost]);' },
  { id: 'sensitive', title: 'Handle sensitive information securely',
    why: 'Collect only what you need, send it over HTTPS, never log secrets, passwords or tokens, and never put them in URLs or localStorage.',
    bad: 'console.log("login", email, password);\nlocalStorage.setItem("token", token);',
    good: 'logger.info("login attempt");   // no secrets in logs\n// use HTTPS and short-lived, HttpOnly cookies' },
  { id: 'secrets', title: 'Avoid hardcoded credentials',
    why: 'Keys committed to GitHub get stolen within minutes. Keep secrets in environment variables or a secrets manager and add .env to .gitignore.',
    bad: 'const API_KEY = "sk_live_123456789";',
    good: 'const API_KEY = process.env.API_KEY;\nif (!API_KEY) throw new Error("Missing configuration");' },
  { id: 'basics', title: 'Follow basic security best practices',
    why: 'Use least privilege, keep dependencies updated, enable HTTPS and security headers, and review code for security before release.',
    bad: 'app.use(cors({ origin: "*" }));   // everything open\n// outdated, unreviewed dependencies',
    good: 'app.use(cors({ origin: "https://app.example.test" }));\n// npm audit, least privilege, security headers (CSP)' },
  { id: 'handling', title: 'Handle errors securely',
    why: 'Fail closed: if a check errors out, deny access. Catch exceptions, release resources and never continue in a half-valid state.',
    bad: 'try { verifyToken(t); } catch (e) { /* ignore */ }\ngrantAccess();',
    good: 'try {\n  verifyToken(t);\n  grantAccess();\n} catch (e) {\n  logger.warn("auth failed");\n  return deny();\n}' }
];

const COMMON = ['password','123456','12345678','123456789','qwerty','abc123','letmein','welcome','admin','iloveyou','monkey','dragon','football','login','princess','sunshine','master','pakistan','111111','000000','changeme','passw0rd','p@ssw0rd','qwertyuiop'];

/* ---------- Storage (scores and ticks only) ---------- */
const KEY = 'icatp.v1';
const fresh = () => ({ modules: {}, checklist: {}, pwUsed: false, quiz: null, attempts: 0, best: 0 });
let state = fresh();
try {
  const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
  if (raw && typeof raw === 'object') {
    state.modules = Object.fromEntries(MODULES.map(m => [m.id, raw.modules?.[m.id] === true]));
    state.checklist = Object.fromEntries(CODING.map(c => [c.id, raw.checklist?.[c.id] === true]));
    state.pwUsed = raw.pwUsed === true;
    const q = raw.quiz;
    if (q && Array.isArray(q.answers) && q.answers.length === QUIZ.length && q.answers.every(a => typeof a === 'boolean')) state.quiz = { answers: q.answers, picks: Array.isArray(q.picks) && q.picks.length === QUIZ.length && q.picks.every(p => Number.isInteger(p) && p >= 0 && p < 3) ? q.picks : null };
    state.best = Number.isInteger(raw.best) && raw.best >= 0 && raw.best <= QUIZ.length ? raw.best : (state.quiz ? state.quiz.answers.filter(Boolean).length : 0);
    state.attempts = Number.isInteger(raw.attempts) && raw.attempts >= 0 && raw.attempts < 1e6 ? raw.attempts : (state.quiz ? 1 : 0);
  }
} catch (e) { state = fresh(); }
function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage unavailable: progress lasts this visit only */ } }

const total = () => MODULES.length + 1 + 1 + CODING.length;
function done() {
  return MODULES.filter(m => state.modules[m.id]).length + (state.quiz ? 1 : 0) + (state.pwUsed ? 1 : 0) + CODING.filter(c => state.checklist[c.id]).length;
}
const pct = () => Math.round((done() / total()) * 100);
const quizScore = () => state.quiz ? state.quiz.answers.filter(Boolean).length : 0;

/* ---------- Learn ---------- */
let activeModule = null;
const SECTIONS = [['objectives', 'Objectives'], ['explain', 'Explanation'], ['signs', 'Indicators'], ['example', 'Example'], ['prevent', 'Prevention'], ['take', 'Takeaways']];
const readMins = m => Math.max(2, Math.ceil([m.intro, ...m.objectives, ...m.explain, ...m.indicators.flatMap(i => [i.t, i.d]), ...m.prevent, ...m.takeaways].join(' ').split(/\s+/).length / 180));
function renderModules() {
  const box = $('#modules'); box.replaceChildren();
  if (!activeModule) activeModule = (MODULES.find(x => !state.modules[x.id]) || MODULES[0]).id;
  const idx = MODULES.findIndex(x => x.id === activeModule), m = MODULES[idx];
  const n = MODULES.filter(x => state.modules[x.id]).length;
  const open = id => { activeModule = id; renderModules(); $('#modules').scrollIntoView({ block: 'start' }); const t = $('.mtab.on'); if (t) t.focus({ preventScroll: true }); };
  const sec = (id, title, ...kids) => el('section', { class: 'msec', id: 'ms-' + id }, el('h3', {}, title), ...kids);
  const li = t => el('li', {}, t);
  const toggle = el('button', { class: 'btn' + (state.modules[m.id] ? '' : ' primary'), type: 'button', id: 'modToggle', 'aria-pressed': String(!!state.modules[m.id]) }, state.modules[m.id] ? 'Completed. Undo' : 'Mark module as complete');
  toggle.addEventListener('click', () => { state.modules[m.id] = !state.modules[m.id]; save(); renderModules(); updateNav(); $('#modToggle').focus({ preventScroll: true }); });
  const prev = el('button', { class: 'btn', type: 'button', onclick: () => open(MODULES[idx - 1].id) }, 'Previous module');
  const next = el('button', { class: 'btn', type: 'button', onclick: () => open(MODULES[idx + 1].id) }, 'Next module');
  prev.disabled = idx === 0; next.disabled = idx === MODULES.length - 1;
  box.append(
    el('div', { class: 'card ov' }, el('div', { class: 'ovhead' }, el('strong', {}, n + ' of ' + MODULES.length + ' modules completed'), el('span', { class: 'muted' }, Math.round(n / MODULES.length * 100) + '%')),
      el('progress', { max: String(MODULES.length), value: String(n), 'aria-label': 'Learning modules completed' })),
    el('div', { class: 'mtabs', role: 'group', 'aria-label': 'Choose a module' }, ...MODULES.map((x, i) => el('button', { class: 'mtab' + (x.id === m.id ? ' on' : ''), type: 'button', 'aria-pressed': String(x.id === m.id), onclick: () => open(x.id) },
      el('small', {}, 'Module ' + (i + 1) + ' \u2022 ' + readMins(x) + ' min read'), el('strong', {}, x.title), el('span', { class: 'tag' + (state.modules[x.id] ? ' ok' : '') }, state.modules[x.id] ? 'Completed' : 'Not completed')))),
    el('article', { class: 'card mart' },
      el('header', {}, el('h2', {}, m.title), el('p', { class: 'lead' }, m.intro)),
      el('div', { class: 'toc', role: 'group', 'aria-label': 'Jump to a section' }, ...SECTIONS.map(([id, t]) => el('button', { class: 'chip', type: 'button', onclick: () => $('#ms-' + id).scrollIntoView({ behavior: 'smooth', block: 'start' }) }, t))),
      sec('objectives', 'Learning objectives', el('p', { class: 'muted' }, 'By the end of this module you will be able to:'), el('ul', { class: 'obj' }, ...m.objectives.map(li))),
      sec('explain', 'Understanding it', ...m.explain.map(t => el('p', { class: 'body' }, t))),
      sec('signs', 'Common attack indicators', el('div', { class: 'ind' }, ...m.indicators.map(i => el('div', {}, el('strong', {}, i.t), el('span', {}, i.d))))),
      sec('example', 'Fictional example', el('div', { class: 'ex' }, el('small', {}, m.example.label), el('p', { class: 'exmsg' }, ...m.example.parts.map(p => typeof p === 'string' ? p : el('mark', {}, p.m)))),
        el('p', { class: 'muted' }, 'What gives it away:'), el('ul', { class: 'gives' }, ...m.example.gives.map(li))),
      sec('prevent', 'Recommended preventive measures', el('ul', { class: 'prev' }, ...m.prevent.map(li))),
      sec('take', 'Key takeaways', el('ul', { class: 'tk' }, ...m.takeaways.map(li))),
      el('footer', { class: 'mfoot' }, el('div', { class: 'row' }, prev, next), el('div', { class: 'row' }, el('a', { class: 'btn', href: m.practice.href }, m.practice.label), toggle))));
}

/* ---------- Quiz ---------- */
const LETTERS = ['A', 'B', 'C'];
// Correct option position rotates with the question number (A, B, C, A...), deterministic so it can be tested.
const orderOf = (q, i) => { const rest = q.o.slice(1).map(([t, x]) => ({ t, ok: false, x })); rest.splice(i % 3, 0, { t: q.o[0], ok: true, x: q.why }); return rest; };
let qi = 0, answers = [], picks = [], answered = false;
function startQuiz() { qi = 0; answers = []; picks = []; answered = false; renderQuiz(); }
function renderQuiz() {
  const box = $('#quizBox'); box.replaceChildren();
  if (qi >= QUIZ.length) return renderResult(box);
  const q = QUIZ[qi], opts = orderOf(q, qi); answered = false;
  const steps = el('div', { class: 'steps', role: 'img', 'aria-label': 'Quiz progress: question ' + (qi + 1) + ' of ' + QUIZ.length }, ...QUIZ.map((_, i) => el('i', { class: i < qi ? (answers[i] ? 'ok' : 'bad') : i === qi ? 'cur' : '' })));
  const fb = el('div', { role: 'status' });
  const next = el('button', { class: 'btn primary', type: 'button', hidden: '' }, qi === QUIZ.length - 1 ? 'See results' : 'Next question');
  const btns = opts.map((o, k) => el('button', { class: 'opt', type: 'button', 'data-opt': String(k), onclick: () => pick(k) }, el('b', {}, LETTERS[k]), o.t));
  const pick = k => {
    if (answered) return; answered = true;
    const o = opts[k]; answers.push(o.ok); picks.push(k); steps.children[qi].className = o.ok ? 'ok' : 'bad';
    btns.forEach((b, j) => { b.disabled = true; if (opts[j].ok) b.classList.add('right'); else if (j === k) b.classList.add('wrong'); });
    fb.replaceChildren(el('div', { class: 'fb ' + (o.ok ? 'good' : 'wrong') },
      el('strong', {}, (o.ok ? 'Correct. ' : 'Incorrect. ') + 'This message is ' + (q.unsafe ? 'unsafe' : 'safe') + '.'), el('br'),
      ...(o.ok ? [q.why] : [o.x, el('br'), 'Correct reasoning: ' + q.why])));
    next.hidden = false; next.focus();
  };
  next.addEventListener('click', () => {
    qi++;
    if (qi >= QUIZ.length) { const s = answers.filter(Boolean).length; state.quiz = { answers: [...answers], picks: [...picks] }; state.attempts++; state.best = Math.max(state.best, s); save(); updateNav(); }
    renderQuiz();
    const f = $('#quizBox .opt'); if (f) f.focus();
  });
  box.append(
    el('p', { class: 'muted' }, 'Question ' + (qi + 1) + ' of ' + QUIZ.length + '  \u2022  ' + answers.filter(Boolean).length + ' correct so far'), steps,
    el('p', { class: 'qp' }, 'Read the message, then choose the best answer.'),
    el('div', { class: 'msg' }, el('small', {}, q.from), q.text),
    el('div', { role: 'group', 'aria-label': 'Answer choices' }, ...btns), fb, next);
}
function renderResult(box) {
  const s = answers.filter(Boolean).length, n = QUIZ.length;
  const lv = s >= 9 ? ['Excellent', 'You spot threats like a pro.'] : s >= 7 ? ['Strong', 'Solid instincts. Review the ones you missed.'] : s >= 5 ? ['Developing', 'You catch the obvious scams. Revisit the learning modules for the rest.'] : ['Needs practice', 'Read the learning modules, then retake the quiz.'];
  const ring = el('div', { class: 'ring', role: 'img', 'aria-label': 'Score ' + s + ' out of ' + n }, el('span', {}, s + '/' + n)); ring.style.setProperty('--p', String(Math.round(s / n * 100)));
  const missed = QUIZ.map((q, i) => [q, i]).filter(([, i]) => !answers[i]);
  const hd = el('h2', { class: 'score', tabindex: '-1' }, 'Your score: ' + s + ' / ' + n);
  box.append(
    el('div', { class: 'dash' }, ring, el('div', {}, hd, el('p', { class: 'lead' }, lv[0] + '. ' + lv[1]),
      el('p', { class: 'muted' }, 'Correct: ' + s + '  \u2022  Incorrect: ' + (n - s) + '  \u2022  Attempt ' + state.attempts + '  \u2022  Best: ' + state.best + ' / ' + n))),
    el('div', { class: 'steps big', role: 'img', 'aria-label': 'Result for each question' }, ...answers.map((a, i) => el('i', { class: a ? 'ok' : 'bad', title: 'Question ' + (i + 1) }))),
    missed.length ? el('div', {}, el('h3', {}, 'Review what you missed'), ...missed.map(([q, i]) => el('div', { class: 'rv' },
      el('strong', {}, 'Question ' + (i + 1) + ': '), el('span', { class: 'tag bad' }, 'Incorrect'), el('p', {}, q.text),
      el('p', { class: 'muted' }, 'Correct answer: ' + q.o[0]), el('p', { class: 'muted' }, q.why)))) : el('div', { class: 'fb good' }, 'Perfect score. There is nothing to review.'),
    el('div', { class: 'row' }, el('button', { class: 'btn primary', type: 'button', onclick: () => { startQuiz(); const f = $('#quizBox .opt'); if (f) f.focus(); } }, 'Retake quiz'),
      el('a', { class: 'btn', href: '#progress' }, 'View dashboard'), el('a', { class: 'btn', href: '#learn' }, 'Review lessons')));
  hd.focus();
}

/* ---------- Password checker (local only) ----------
   Transparent score 0-100 = Length (0-40) + Variety (0-20, bonus only) + Predictability (0-40, starts full, penalties apply).
   The password lives only in the input element: never stored, logged, or sent anywhere. */
const WORDS = ['password', 'qwerty', 'admin', 'welcome', 'letmein', 'iloveyou', 'dragon', 'monkey', 'football', 'pakistan', 'master', 'sunshine', 'princess', 'changeme', 'login'];
const LEET = { 0: 'o', 1: 'l', 3: 'e', 4: 'a', 5: 's', 7: 't', '@': 'a', $: 's', '!': 'i' };
const unleet = x => x.replace(/[013457@$!]/g, c => LEET[c]);
function hasRun(p) {
  const c = [...p.toLowerCase()].map(ch => ch.charCodeAt(0));
  for (let i = 0; i + 2 < c.length; i++) { const a = c[i + 1] - c[i], b = c[i + 2] - c[i + 1]; if ((a === 1 && b === 1) || (a === -1 && b === -1)) return true; }
  return /qwe|asd|zxc/i.test(p);
}
function evaluate(p) {
  const L = p.length, low = p.toLowerCase();
  const core = unleet(low.replace(/[^a-z]+$/, ''));
  const common = COMMON.includes(low) || COMMON.includes(core);
  const word = common ? null : (WORDS.find(w => core.includes(w)) || null);
  const kinds = { lower: /[a-z]/.test(p), upper: /[A-Z]/.test(p), digit: /\d/.test(p), symbol: /[^A-Za-z0-9]/.test(p) };
  const run = hasRun(p), repeat = /(.)\1{2,}/.test(p), year = /(19|20)\d{2}[^a-z0-9]?$/i.test(p), few = new Set(p).size < Math.max(5, L / 3);
  const lenPts = Math.min(L, 20) * 2, varPts = Object.values(kinds).filter(Boolean).length * 5;
  const pen = (common ? 40 : word ? 15 : 0) + (run ? 10 : 0) + (repeat ? 10 : 0) + (year ? 10 : 0) + (few ? 20 : 0);
  const predPts = Math.max(0, 40 - pen), score = L ? lenPts + varPts + predPts : 0;
  let level = score >= 75 ? 'strong' : score >= 50 ? 'medium' : 'weak';
  if (level === 'strong' && (L < 12 || word)) level = 'medium';
  if (L < 8 || common || few) level = 'weak';
  return { L, score, level, kinds, common, word, run, repeat, year, few, lenPts, varPts, predPts };
}
function suggestions(e) {
  const t = [];
  if (e.L < 12) t.push('Make it longer. Length matters most: aim for 12 or more characters, for example a passphrase of 4 or more unrelated words.');
  if (e.common) t.push('This is a very common password that attackers try first. Choose something unrelated to it.');
  if (e.word) t.push('It contains a common word ("' + e.word + '"). Avoid dictionary words that are easy to guess.');
  if (e.run) t.push('Avoid runs such as "abc", "123" or "qwe". They are some of the first patterns attackers try.');
  if (e.repeat) t.push('Avoid repeating the same character several times in a row.');
  if (e.year) t.push('Avoid ending with a year. Adding a year or a small number is a very common habit.');
  if (e.few) t.push('Use more different characters. Very few unique characters make guessing easier.');
  if (e.L >= 12 && Object.values(e.kinds).filter(Boolean).length < 3) t.push('Mixing character types helps a little, but length and unpredictability help more.');
  t.push(e.level === 'strong' ? 'Good result. Use it for one account only, keep it in a password manager and turn on multi-factor authentication.' : 'Use a different password for every account and turn on multi-factor authentication.');
  return t;
}
let pwTimer = null;
const PW_IDLE_MS = 120000;
function checkPw() {
  const p = $('#pw').value, e = p ? evaluate(p) : null;
  $('#meter').dataset.level = e ? e.level : 'none';
  $('#meter .bar i').style.width = e ? e.score + '%' : '0%';
  $('#pwLabel').textContent = e ? { weak: 'Weak', medium: 'Medium', strong: 'Strong' }[e.level] : 'Enter a password to begin';
  $('#pwScore').textContent = e ? 'Score ' + e.score + ' / 100' : '';
  $('#pwLen').textContent = e ? 'Length: ' + e.L + ' characters' + (e.L >= 12 ? '' : ' (aim for 12 or more)') : '';
  const brk = $('#pwBreak'); brk.replaceChildren();
  [['Length', e ? e.lenPts : 0, 40], ['Character variety (bonus)', e ? e.varPts : 0, 20], ['Predictability', e ? e.predPts : 0, 40]].forEach(([l, v, m]) =>
    brk.append(el('div', { class: 'brkrow' }, el('span', {}, l), el('progress', { max: String(m), value: String(v), 'aria-label': l }), el('b', {}, v + '/' + m))));
  const checks = e ? [['12 or more characters', e.L >= 12], ['Lowercase letter (bonus)', e.kinds.lower], ['Uppercase letter (bonus)', e.kinds.upper], ['Number (bonus)', e.kinds.digit], ['Symbol (bonus)', e.kinds.symbol],
    ['Not a common password or word', !e.common && !e.word], ['No runs like abc, 123, qwe', !e.run], ['No repeated characters', !e.repeat]] : [];
  const ul = $('#pwRules'); ul.replaceChildren(); (checks.length ? checks : [['Waiting for input', null]]).forEach(([t, ok]) => ul.append(el('li', { class: ok ? 'pass' : ok === null ? 'idle' : '' }, t)));
  const tips = $('#pwTips'); tips.replaceChildren(); (e ? suggestions(e) : ['Type a demo password to see suggestions.']).forEach(t => tips.append(el('li', {}, t)));
  clearTimeout(pwTimer);
  if (p) { $('#pwNote').textContent = ''; pwTimer = setTimeout(() => { clearPw(); $('#pwNote').textContent = 'Cleared after 2 minutes of inactivity.'; }, PW_IDLE_MS); }
  if (p && !state.pwUsed) { state.pwUsed = true; save(); updateNav(); }
}
function clearPw() {
  const i = $('#pw'); i.value = ''; i.type = 'password';
  $('#pwToggle').textContent = 'Show'; $('#pwToggle').setAttribute('aria-pressed', 'false'); checkPw();
}
function setupPw() {
  $('#pw').addEventListener('input', checkPw);
  $('#pwToggle').addEventListener('click', e => {
    const i = $('#pw'), show = i.type === 'password'; i.type = show ? 'text' : 'password';
    e.currentTarget.textContent = show ? 'Hide' : 'Show'; e.currentTarget.setAttribute('aria-pressed', String(show));
  });
  $('#pwClear').addEventListener('click', () => { clearPw(); $('#pw').focus(); });
  checkPw();
}

/* ---------- Secure coding checklist ---------- */
function renderChecklist() {
  const box = $('#checklist'); box.replaceChildren();
  CODING.forEach(c => {
    const cb = el('input', { type: 'checkbox', id: 'cl-' + c.id });
    cb.checked = !!state.checklist[c.id];
    cb.addEventListener('change', () => { cb.closest('details').classList.toggle('done', cb.checked); state.checklist[c.id] = cb.checked; save(); updateNav(); clProgress(); });
    box.append(el('details', { class: 'item' + (state.checklist[c.id] ? ' done' : '') },
      el('summary', {}, c.title),
      el('p', {}, c.why),
      el('span', { class: 'tag bad' }, 'Unsafe'), el('pre', {}, el('code', {}, c.bad)),
      el('span', { class: 'tag ok' }, 'Safer'), el('pre', {}, el('code', {}, c.good)),
      el('label', { for: 'cl-' + c.id }, cb, 'I understand this practice')));
  });
}

function clProgress() {
  const n = CODING.filter(c => state.checklist[c.id]).length;
  $('#clText').textContent = n + ' of ' + CODING.length + ' practices completed';
  $('#clBar').max = CODING.length; $('#clBar').value = n;
}

/* ---------- Home (all numbers come from real app data) ---------- */
function renderHome() {
  const st = (v, l) => el('div', { class: 'stat' }, el('b', {}, v), l);
  const s = $('#homeStats'), p = $('#homePreview'); s.replaceChildren(); p.replaceChildren();
  s.append(st(String(MODULES.length), 'Learning modules'), st(String(QUIZ.length), 'Quiz scenarios'), st(String(CODING.length), 'Checklist practices'),
    st(state.quiz ? quizScore() + ' / ' + QUIZ.length : 'No attempts yet', 'Your latest quiz score'), st(pct() + '%', 'Your overall progress'));
  MODULES.forEach(m => p.append(el('a', { class: 'tile', href: '#learn', onclick: () => { activeModule = m.id; renderModules(); } }, el('h3', {}, m.title), el('p', {}, m.intro),
    el('span', { class: 'tag' + (state.modules[m.id] ? ' ok' : '') }, state.modules[m.id] ? 'Completed' : 'Not started'))));
}

/* ---------- Progress ---------- */
function renderProgress() {
  const box = $('#progressBox'); box.replaceChildren();
  const s = quizScore(), n = QUIZ.length, mods = MODULES.filter(m => state.modules[m.id]).length, cl = CODING.filter(c => state.checklist[c.id]).length;
  const ring = el('div', { class: 'ring', role: 'img', 'aria-label': 'Overall progress ' + pct() + ' percent' }, el('span', {}, pct() + '%')); ring.style.setProperty('--p', String(pct()));
  const stat = (v, l) => el('div', { class: 'stat' }, el('b', {}, v), l);
  box.append(
    el('div', { class: 'card dash' }, ring, el('div', {}, el('h2', {}, 'Overall learning progress'), el('p', { class: 'muted' }, done() + ' of ' + total() + ' activities completed: modules, quiz, password checker and checklist.'))),
    el('div', { class: 'stats' },
      stat(String(state.attempts), 'Quiz attempts'),
      stat(state.quiz ? s + ' / ' + n : 'Not taken', 'Latest quiz score'),
      stat(state.attempts ? state.best + ' / ' + n : 'Not taken', 'Best quiz score'),
      stat(state.quiz ? String(s) : '-', 'Correct (latest attempt)'),
      stat(state.quiz ? String(n - s) : '-', 'Incorrect (latest attempt)'),
      stat(mods + ' / ' + MODULES.length, 'Learning modules read'),
      stat(state.pwUsed ? 'Done' : 'Not yet', 'Password checker used'),
      stat(cl + ' / ' + CODING.length, 'Checklist items')));
  const earned = [
    ['Module reader', 'Complete all learning modules', mods === MODULES.length],
    ['Phish spotter', 'Score 9 or more in the quiz', state.quiz && s >= 9],
    ['Password tester', 'Try the password checker', state.pwUsed],
    ['Secure coder', 'Complete every checklist item', cl === CODING.length],
    ['Course complete', 'Reach 100% progress', pct() === 100]];
  box.append(el('div', { class: 'card' }, el('h2', {}, 'Achievements'),
    el('div', { class: 'ach' }, ...earned.map(([t, d, ok]) => el('div', { class: ok ? 'on' : '' }, el('strong', {}, (ok ? 'Earned: ' : 'Locked: ') + t), d)))));
  const rv = el('div', { class: 'card' }, el('h2', {}, 'Quiz review'));
  rv.classList.add('rv-card');
  if (!state.quiz) rv.append(el('p', { class: 'muted' }, 'Take the quiz to see your answers and explanations here.'), el('a', { class: 'btn primary', href: '#quiz' }, 'Start the quiz'));
  else QUIZ.forEach((q, i) => rv.append(el('div', { class: 'rv' },
    el('strong', {}, 'Q' + (i + 1) + ': '), el('span', { class: 'tag ' + (state.quiz.answers[i] ? 'ok' : 'bad') }, state.quiz.answers[i] ? 'Correct' : 'Incorrect'),
    el('p', {}, q.text), ...(state.quiz.picks ? [el('p', { class: 'muted' }, 'Your answer: ' + orderOf(q, i)[state.quiz.picks[i]].t)] : []), el('p', { class: 'muted' }, 'Correct: ' + q.o[0] + '. ' + q.why))));
  box.append(rv, el('p', {}, el('button', { class: 'btn', type: 'button', onclick: () => { if (confirm('Reset all scores and progress?')) { state = fresh(); save(); renderModules(); renderChecklist(); startQuiz(); updateNav(); renderProgress(); clProgress(); } } }, 'Reset progress')));
}

/* ---------- Router ---------- */
const PAGES = ['home', 'learn', 'quiz', 'password', 'coding', 'progress'];
let current = null;
function updateNav() { $('#navPct').textContent = pct() + '%'; renderHome(); }
function route(init) {
  const id = PAGES.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home';
  if (current === 'password' && id !== 'password') clearPw();
  current = id;
  $('#mainNav').classList.remove('open'); $('#menuBtn').setAttribute('aria-expanded', 'false');
  $$('[data-page]').forEach(s => s.hidden = s.id !== id);
  $$('[data-nav]').forEach(a => a.dataset.nav === id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (id === 'progress') renderProgress();
  document.title = (id === 'home' ? '' : id[0].toUpperCase() + id.slice(1) + ' | ') + 'Internlytic Cyber Awareness';
  if (!init) { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); $('#main').focus({ preventScroll: true }); }
}

document.addEventListener('DOMContentLoaded', () => {
  renderModules(); renderChecklist(); setupPw(); startQuiz(); updateNav(); route(true);
  $('.skip').addEventListener('click', e => { e.preventDefault(); $('#main').focus({ preventScroll: true }); });
  window.addEventListener('hashchange', () => route());
  clProgress();
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#mainNav').classList.contains('open')) { $('#mainNav').classList.remove('open'); $('#menuBtn').setAttribute('aria-expanded', 'false'); $('#menuBtn').focus(); } });
  $('#menuBtn').addEventListener('click', e => { const o = $('#mainNav').classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', String(o)); });
  window.addEventListener('pagehide', clearPw);
});
