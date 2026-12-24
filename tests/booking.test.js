const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const { DENTISTS, checkBooking, clinicNow, explainBooking, isPhone } = require("../js/components/booking.js");

const good = { name: "Riya", phone: "98765 43210", service: "Dentures", date: "2026-12-28" };
const errors = (change) => checkBooking({ ...good, ...change }, { today: "2026-12-24", hour: 10 });

test("a complete request has no errors", () => assert.deepStrictEqual(errors({}), {}));

test("each field is checked", () => {
  assert.deepStrictEqual(Object.keys(errors({ name: "  ", phone: "", service: "", date: "" })), ["name", "phone", "service", "date"]);
  assert.match(errors({ date: "2026-12-27" }).date, /Sundays/);
  assert.match(errors({ date: "2026-12-23" }).date, /passed/);
  assert.deepStrictEqual(errors({ date: "2026-12-24" }), {});
});

test("closing time, the year end and 29 February", () => {
  const date = (day, today, hour) => checkBooking({ ...good, date: day }, { today, hour }).date;
  assert.equal(date("2026-12-24", "2026-12-24", 17), undefined);
  assert.match(date("2026-12-24", "2026-12-24", 18), /closed for today/);
  assert.equal(date("2026-12-26", "2026-12-26", 13), undefined);
  assert.match(date("2026-12-26", "2026-12-26", 14), /closed for today/);
  assert.equal(date("2027-01-01", "2026-12-31", 23), undefined);
  assert.equal(date("2028-02-29", "2028-02-28", 9), undefined);
  for (const far of ["2206-12-24", "20261-12-24"]) assert.match(date(far, "2026-12-24", 9), /within the next year/, far);
});

test("the day is counted in Pune, not where the visitor is", () => {
  assert.deepStrictEqual(clinicNow(new Date("2026-12-31T18:29:59Z")), { today: "2026-12-31", hour: 23 });
  assert.deepStrictEqual(clinicNow(new Date("2026-12-31T18:30:00Z")), { today: "2027-01-01", hour: 0 });
});

test("phone numbers", () => {
  for (const phone of ["9876543210", "+91 98765-43210", "09876543210", "+1 (415) 555-0132"]) assert.ok(isPhone(phone), phone);
  for (const phone of ["-------", "12345678", "1234567890", "+91 12345", "98765abc43210", ""]) assert.ok(!isPhone(phone), phone);
});

test("the explanation names the dentist and the hours of that day", () => {
  assert.match(explainBooking(good).join(" "), /Dr\. Aarav Sharma.*Monday 28 December.*8 am to 6 pm/);
  assert.match(explainBooking({ ...good, date: "2026-12-26" })[1], /Saturday.*9 am to 2 pm/);
});

test("every treatment on the pages can be chosen in the form", () => {
  const read = (file) => fs.readFileSync(path.join(__dirname, "..", file), "utf8");
  const options = [...read("index.html").matchAll(/<option>([^<]+)</g)].map((match) => match[1]);
  assert.deepStrictEqual(options.slice().sort(), Object.keys(DENTISTS).sort());
  const links = [...read("services.html").matchAll(/\?service=([^#"]+)/g)].map((match) => decodeURIComponent(match[1]));
  assert.strictEqual(links.length, 11);
  for (const service of links) assert.ok(options.includes(service), service);
});
