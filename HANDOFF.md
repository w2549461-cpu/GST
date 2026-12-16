HANDOFF NOTES FOR A NEW CLAUDE CHAT
Read this first. It explains the website, how it works, and what is still to do.

ABOUT THE OWNER
- Name: Tope (brand "Top Design"). Developer and graphic designer who builds practical web tools for OAU students.
- He deploys from his PHONE: he uploads files to GitHub (Add file, Upload files, Commit), and Vercel redeploys on its own.
- He edits some files directly on GitHub (questions.js, premium-codes.js, notices.js), so keep those files easy to edit and tell him exactly which lines to change.
- Preferences: honest, unembellished feedback. Do NOT send or present files until he asks for them (when he does ask, send them). Keep replies short, plain and mobile friendly. Test everything and make no errors.

WHAT THE SITE IS
A static website (no server) for CBT practice for OAU students. Plain HTML, CSS and JavaScript. Mobile first.
Courses today: GST 111 (Use of English) and LIB 001 (Library Instruction Programme).
Current build: "App version 33" (shown at the bottom of the Profile tab). Service worker cache name is gst-cbt-v33. When you change the site, bump BOTH (sw.js and the "App version" text in index.html).

FILES (all at the root, they are what gets uploaded to GitHub)
- index.html: the whole app (styles, markup and script in one file).
- questions.js: settings (CFG) at the top, then the FREE courses: GST 111 (275 questions) and LIB 001 (208 questions).
- premium-questions.js: GST premium questions (225), loaded only after Premium is unlocked. Course name: "GST 111 Premium".
- premium-library.js: Library premium questions (166), loaded after unlock. Course name: "LIB 001 Premium".
- premium-codes.js: the premium codes, stored only as scrambled SHA-256 hashes. GST_CODES = codes that can unlock; GST_REVOKED = codes that must stop working for everyone. Lines 17 to 36 are the 20 student codes and line 37 is the owner's own unlimited code. The real codes are NOT in this project (the owner has them).
- notices.js: notices for the bell and pop-ups (popup: true pops up once per student).
- faculties.js: faculty list for the sign-in form.
- sw.js: service worker (offline cache, network-first for the .js data files).
- manifest.webmanifest, logo.png, icon-192.png, icon-512.png: install icons and manifest.
- tools/check-questions.js: run "node tools/check-questions.js" before uploading. It checks all question files. tools/make-codes.js makes new codes and their hashes.
- SETUP.md: short setup notes.
- _pending/: things waiting to be done (see below).

QUESTION FORMAT (same in every file)
{ q: "Question?", topic: "Topic name", options: ["A","B","C","D"], answer: 0, explain: "Why it is correct." }
answer is the position of the correct option, starting at 0. True/False questions have two options. Every question needs a topic and an explanation. The question text must be unique because it is used as the key for the revision list.

HOW IT BEHAVES
- Sign in: name, phone, faculty, department. The details are sent silently to the owner's Google Form (CFG.signupForm).
- Layout: navy header (bell, gold Premium button, three-dot menu) and a bottom tab bar: Home, Courses, Progress, Profile. Premium has its own page.
- Free students: 30 practice questions a day, chosen as 10, 20 or 30 (CFG.freeDailyQuestions). The limit is shared by all free courses. No topic choice, no revision sessions, no explanations (CFG.freeExplanations is false).
- Premium (unlocked by a code, stored on the phone, works offline after the first unlock): no daily limit, the "Premium" courses, topic dropdown, explanations, revision sessions (questions answered wrongly are collected and replayed).
- Removing a code line from GST_CODES stops NEW people using it; students who already unlocked keep Premium. Use GST_REVOKED to cut off everyone.
- Question totals are never shown to students.
- Modes: Timed exam (1 minute per question), Practice (no timer), Revision (premium).
- After the FIRST finished test or practice the student sees the WhatsApp channel invitation (auto-opens the channel after 5 seconds). After every later finished test free students see the Premium offer. Home also has a permanent Join channel card.
- Streak, share button (native share or WhatsApp), notification bell with pop-up notices, motion (all switched off for people who prefer reduced motion).

HOW TO TEST
Serve the folder with "python3 -m http.server" and test with Playwright (Chromium) at a phone width of 390 px. Seed localStorage like this: gst.user = {name, phone, faculty, department}; gst.chanJoin = true (skips the channel invitation). Any premium code can be tested only with a real code from the owner (the hashes cannot be reversed), or by writing a test code's hash into a temporary copy of premium-codes.js (see tools/make-codes.js).

PENDING TASKS (the owner asked for these)
1. DONE (v33): site renamed to OAU CBT, new WD logo, and gold changed to the logo orange (#FF5901) with navy #001F47. Original task text: RENAME AND NEW LOGO. The owner wants the site renamed to "OAU CBT" and the logo replaced with _pending/new-logo-WD.png (a navy "W" with an orange "D" on white). Steps: crop the logo to its content, centre it on a square canvas, and make logo.png (512), icon-192.png and icon-512.png from it. Replace the old name "GST 111 CBT" everywhere: <title>, splash screen, header brand, aria-labels, footer, console warning, the share messages (search "GST 111 CBT" in index.html), manifest.webmanifest (name, short_name, description) and the first line of questions.js and SETUP.md. Keep the course names "GST 111" and "GST 111 Premium" as they are. Reword the premium card so it is not only about GST. Keep the footer line that says the site is not an official OAU website. The logo is navy and orange while the site accents are navy and gold: ask the owner if he wants the gold changed to the logo's orange. Then bump the version to 33 in both places.
2. TWO LIBRARY QUESTIONS were held back because the source marked them as unverified. They are in _pending/library-questions-held-back.json. Ask the owner to confirm the answers, then add them to questions.js or premium-library.js.
3. The Premium card says "Last year, 80% of our students scored an A in GST using our most likely questions". The owner must confirm that this is true.
4. LATER: the owner may make the Library premium-only. That means deleting the "LIB 001" course block from questions.js and adding its questions to premium-library.js. Free students would then not see Library. A locked teaser card for free students would need a small code change.
5. The premium WhatsApp group link (CFG.premiumGroupUrl) and the share link (CFG.shareUrl) in questions.js are still empty.
6. Honest notes the owner knows: codes cannot be limited to one person without a server; premium question files can be opened by anyone who knows their web address; the GST answers were written from standard grammar rules because the workbook had no answer key.

## Changes made in the OAU CBT update (version 36)
- Renamed to OAU CBT, new WD logo and icons, navy (#001F47) and orange (#FF5901) colours.
- New timer (everyone). Premium only: score messages, confetti, "Revise these next" card, question slide-in, dark mode.
- Log-out confirmation. Channel pop-up has no skip button. Channel text now says GST and LIB.
- All Premium WhatsApp buttons send: "Good day, I am ready to purchase the OAU CBT premium access which is N2,000."
- notices.js: LIB 001 notice (with Get Premium button) and free-user daily limit notice (20 a day).
- questions.js: freeDailyQuestions is now 20. LIB 001 free course included.
- premium-codes.js: all old codes removed (students who already unlocked keep Premium). 30 new codes (SET 2). The plain codes are NOT stored here.
- Version 39: Home has a streak chip, a Challenge a friend card (10 progress cells, reward at 8 wins) and a larger channel card above the courses. Version 38: Home page reorganised (small streak and prize tiles, courses first, slim channel row). Version 37 added "Challenge a friend". A student taps Challenge a friend after a free-course test, a link carries the questions and score, the friend takes the same questions and sees who won. Win 8 of 10 challenges and the Home card shows Claim prize, which opens WhatsApp to the owner with the results. The prize is checked by the owner by hand (scores are kept on the phone).

## Changes made in version 40
- Notifications redesigned: cards with icons, New and Earlier sections, "2 new" badge, X close button. notices.js accepts an optional icon (megaphone, gift, book, star, alert, tag, bell, download).
- premium-codes.js: all old codes removed and 30 NEW codes added (SET 3). Students who already unlocked keep Premium (GST_REVOKED is empty). The plain codes are NOT stored here.
- Three-dot menu (and Profile tab) now has "Download app" for everyone. It uses the browser install prompt, or shows short steps on iPhone and other browsers.
- Offline use is Premium only: the page saves a flag in the "gst-flag" cache and sw.js checks it. Free phones always load from the network and see an "You are offline" page without internet. Logging out clears the flag. Service worker cache name is gst-cbt-v40.
- notices.js: new notice "Download the OAU CBT app" (id 2026-12-16-b).

## Version 41
- Challenge a friend links are now short: #d=gst111.4.10.Ada.KEY.<4 characters per question>. About 66 characters after the site address, down from about 209. Old long links (#c=...) still work. If a short ID would clash with another question in the course, the site falls back to the old long link automatically.
- How it works: only the person who ACCEPTS a challenge and scores higher than the sender gets a win. Wins are saved on that person's phone (10 challenges per round, 8 wins to claim). The sender gets no win from sending.
