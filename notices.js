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
   link and linkText are optional. Use a full link starting with https://
   ========================================================== */
window.GST_NOTICES = [
  {
    id: "2026-12-11-a",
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
    id: "2026-12-05-a",
    type: "update",
    popup: false,
    date: "5 Dec 2026",
    title: "New: study streak, share your score and notifications",
    text: "Finish a test every day to build your streak. Share your score with friends after any test. New updates from us will appear here, so check the bell.",
    link: "",
    linkText: ""
  }
  /* Example of a notice that pops up. Remove the slashes and fill it in to use it.
  ,{
    id: "2026-12-08-b",
    type: "update",
    popup: true,
    date: "8 Dec 2026",
    title: "Your notice title",
    text: "A short message for the students.",
    link: "https://example.com",
    linkText: "Read more"
  }
  */
];
