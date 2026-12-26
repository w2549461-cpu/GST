/* ==========================================================
   NOTIFICATIONS (the bell on the top of the site)

   HOW TO ADD A NOTICE
   1. Copy one block (from the opening curly bracket to the closing one).
   2. Paste it at the TOP of the list, and put a comma after it.
   3. Give it a new, different id (today's date plus a letter is fine).
   4. Commit. Students see it the next time they open the site.

   type:   "update"  = news from you
           "ad"      = an advert (shown with a "Sponsored" label)
   popup:  true      = it pops up when the student opens the site
                       (once for each student), and also adds a number on the bell
           false     = it only adds a number on the bell
   premium: true = shows a "Get Premium" button that opens your WhatsApp with the
                   purchase message (hidden for students who already have Premium)
   icon: optional picture shown on the card: megaphone (default), gift, book, star,
         alert, tag or bell
   link and linkText are optional. Use a full link starting with https://
   ========================================================== */
window.GST_NOTICES = [
  {
    id: "2026-12-26-a",
    icon: "star",
    type: "update",
    popup: false,
    free: true,
    date: "26 Dec 2026",
    title: "Unlock all your courses",
    text: "Premium access only. Get Premium to access your courses for tests and exams.",
    link: "",
    linkText: ""
  },
  {
    id: "2026-12-24-a",
    icon: "alert",
    type: "update",
    popup: true,
    premium: true,
    date: "24 Dec 2026",
    title: "New free practice limit",
    text: "Free users now get 10 questions, then another 10 after 4 hours, for a total of 20 a day. A timer on the home screen shows when your next questions open. It starts again the next day. Premium has no daily limit.",
    link: "",
    linkText: ""
  },
  {
    id: "2026-12-16-b",
    icon: "download",
    type: "update",
    popup: true,
    premium: true,
    date: "16 Dec 2026",
    title: "Download the OAU CBT app",
    text: "Tap the three dots at the top right of the Home screen and choose Download app to add OAU CBT to your phone. Premium students can also use the app offline.",
    link: "",
    linkText: ""
  },
  {
    id: "2026-12-16-a",
    icon: "gift",
    type: "update",
    popup: true,
    date: "16 Dec 2026",
    title: "New: Challenge a friend",
    text: "After any test, tap Challenge a friend and send your score on WhatsApp. Win at least 8 out of 10 challenges to earn a special reward.",
    link: "",
    linkText: ""
  },
  {
    id: "2026-12-11-a",
    icon: "book",
    type: "update",
    popup: true,
    premium: true,
    date: "11 Dec 2026",
    title: "LIB 001 questions have been added",
    text: "New LIB 001 questions are now on the site. Get Premium to see last year's questions and answers.",
    link: "",
    linkText: ""
  },
  {
    id: "2026-12-05-b",
    icon: "star",
    type: "update",
    popup: false,
    date: "5 Dec 2026",
    title: "New: study streak, share your score and notifications",
    text: "Finish a test every day to build your streak. Share your score with friends after any test. New updates from us will appear here, so check the bell.",
    link: "",
    linkText: ""
  }
];
