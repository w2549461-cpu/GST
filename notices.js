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
   link and linkText are optional. Use a full link starting with https://
   ========================================================== */
window.GST_NOTICES = [  {
    id: "2026-12-07-a",
    type: "update",
    popup: true,
    date: "7 Dec 2026",
    title: "New for Premium students",
    text: "Premium students can now access the GST manual and study materials, and should expect something special. Not on Premium yet? Tap the Premium button at the top of the home page.",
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
    id: "2026-12-11-b",
    type: "update",
    popup: true,
    date: "10 Dec 2026",
    title: "GST 111 test",
    text: "GST 111 first test begins between February.",
    link: "https://whatsapp.com/channel/0029VbCdz9H6rsQoEQkTTV2J",
    linkText: "our official channel"
  }
  */
];
