/* ==========================================================
   NOTIFICATIONS (the bell on the top of the site)
   To tell students something, add a new block at the TOP of the list,
   commit to GitHub, and every student sees a number on the bell.

   Each notice needs a new, different id. Use today's date plus a letter.
     type: "update"  = news from you
     type: "ad"      = an advert (it is shown with a "Sponsored" label)
   link and linkText are optional. Use a full link starting with https://
   ========================================================== */
window.GST_NOTICES = [
  {
    id: "2026-12-05-a",
    type: "update",
    date: "5 Dec 2026",
    title: "New: study streak, share your score and notifications",
    text: "Finish a test every day to build your streak. Share your score with friends after any test. New updates from us will appear here, so check the bell.",
    link: "",
    linkText: ""
  }
  /* Example of an advert. Remove the slashes and fill it in to use it.
  ,{
    id: "2026-12-06-b",
    type: "ad",
    date: "6 Dec 2026",
    title: "Your advert title",
    text: "A short message about the product or service.",
    link: "https://example.com",
    linkText: "Learn more"
  }
  */
];
