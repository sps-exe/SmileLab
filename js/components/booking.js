// Demo booking form: checks the fields, then says plainly that nothing was sent.
(function () {
  "use strict";

  const form = document.getElementById("bookingForm");
  const result = document.getElementById("bookingResult");

  // en-CA formats a local date as YYYY-MM-DD, which is what date inputs use.
  form.elements.date.min = new Date().toLocaleDateString("en-CA");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    form.reset();
    result.textContent =
      "Thanks, " + name + ". This is a demo, so nothing was sent and no appointment was booked.";
  });
})();
