// Fades each section in the first time it scrolls into view.
(function () {
  "use strict";

  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px" }
  );

  document.querySelectorAll("main > *, .page-top, .footer").forEach(function (el) {
    el.classList.add("reveal");
    observer.observe(el);
  });
  document.documentElement.classList.add("reveal-ready");
})();
