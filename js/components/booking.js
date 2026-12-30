// Booking form of a made-up clinic: checks the request, shows how it was checked, and sends nothing.
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const HOURS = { weekday: "8 am to 6 pm", saturday: "9 am to 2 pm" };
const DENTISTS = {
  "Routine Checkups": "Dr. Priya Mehta",
  "Orthodontics": "Dr. Aarav Sharma",
  "Teeth Whitening": "Dr. Aarav Sharma",
  "Dental Implants": "Dr. Aarav Sharma",
  "Crowns and Bridges": "Dr. Aarav Sharma",
  "Porcelain Veneers": "Dr. Aarav Sharma",
  "Dentures": "Dr. Aarav Sharma",
  "Root Canal Therapy": "Dr. Kabir Nair",
  "Wisdom Tooth Removal": "Dr. Kabir Nair",
  "Gum Disease Treatment": "Dr. Priya Mehta",
  "Pediatric Dentistry": "Dr. Priya Mehta",
  "Not sure yet": "Dr. Priya Mehta",
};

function dayOf(date) {
  return new Date(date + "T00:00:00Z").getUTCDay();
}

// An Indian mobile number, or + and a country code with 8 to 15 digits in all.
function isPhone(text) {
  const phone = text.replace(/[\s().-]/g, "");
  if (/^\+(?!91)[1-9]\d{7,14}$/.test(phone)) return true;
  return /^(\+91|0)?[6-9]\d{9}$/.test(phone);
}

// The day and hour in Pune, wherever the visitor is. The Swedish format is YYYY-MM-DD HH:MM:SS.
function clinicNow(now = new Date()) {
  const text = now.toLocaleString("sv-SE", { timeZone: "Asia/Kolkata" });
  return { today: text.slice(0, 10), hour: Number(text.slice(11, 13)) };
}

// Dates are YYYY-MM-DD, so they compare as text.
function checkBooking(request, { today, hour }) {
  const nextYear = Number(today.slice(0, 4)) + 1 + today.slice(4);
  const errors = {};
  if (!request.name.trim()) errors.name = "Write your name.";
  if (!isPhone(request.phone)) errors.phone = "Write a mobile number with 10 digits, or + and the country code.";
  if (!DENTISTS[request.service]) errors.service = "Choose a treatment, or \"Not sure yet\".";
  if (!request.date) errors.date = "Choose a day.";
  else if (request.date < today) errors.date = "This day has passed.";
  else if (request.date.length > 10 || request.date > nextYear) errors.date = "Choose a day within the next year.";
  else if (dayOf(request.date) === 0) errors.date = "We are closed on Sundays. Choose Monday to Saturday.";
  else if (request.date === today && hour >= (dayOf(today) === 6 ? 14 : 18)) errors.date = "We have closed for today. Choose another day.";
  return errors;
}

function explainBooking(request) {
  const day = dayOf(request.date);
  const date = new Date(request.date + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });
  return [
    (request.service === "Not sure yet" ? "A first look is done by " : request.service + ": this is done by ") + DENTISTS[request.service] + ".",
    DAYS[day] + " " + date + ": the clinic is open " + (day === 6 ? HOURS.saturday : HOURS.weekday) + ".",
    request.phone.trim() + " is a complete number. A real clinic would now ring you to agree on a time.",
  ];
}

if (typeof module !== "undefined") module.exports = { DENTISTS, checkBooking, clinicNow, explainBooking, isPhone };

if (typeof document !== "undefined") {
  (function () {
    "use strict";

    const form = document.getElementById("bookingForm");
    const result = document.getElementById("bookingResult");
    const fields = form.elements;

    function setError(name, text) {
      document.getElementById("cta-" + name + "-error").textContent = text || "";
      fields[name].setAttribute("aria-invalid", String(!!text));
    }

    function choose(service) {
      if (!DENTISTS[service]) return;
      fields.service.value = service;
      setError("service", "");
    }

    // Services links straight to the emergency answer, which starts closed.
    function openLinkedAnswer() {
      const answer = location.hash === "#faq-emergency" && document.getElementById("faq-emergency");
      if (answer) answer.open = true;
    }
    openLinkedAnswer();
    addEventListener("hashchange", openLinkedAnswer);

    fields.date.min = clinicNow().today;
    choose(new URLSearchParams(location.search).get("service"));
    document.querySelectorAll("a[data-service]").forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        choose(link.dataset.service);
        location.hash = "book";
        // The hash may already be #book, and then changing it does not scroll.
        document.getElementById("book").scrollIntoView();
      });
    });

    form.addEventListener("input", function (event) {
      setError(event.target.name, "");
      result.replaceChildren();
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const request = Object.fromEntries(new FormData(form));
      const errors = checkBooking(request, clinicNow());
      for (const name of ["name", "phone", "service", "date"]) setError(name, errors[name]);
      result.replaceChildren();
      const first = Object.keys(errors)[0];
      if (first) return fields[first].focus();

      const intro = document.createElement("p");
      intro.textContent = "Your request is complete, " + request.name.trim() + ". This is what we checked:";
      const list = document.createElement("ol");
      for (const line of explainBooking(request)) {
        const item = document.createElement("li");
        item.textContent = line;
        list.append(item);
      }
      const end = document.createElement("p");
      end.textContent = "SmileLab is a demo, so nothing was sent and no visit is booked.";
      result.append(intro, list, end);
      result.focus({ preventScroll: true });
      result.scrollIntoView({ block: "nearest" });
    });
  })();
}
