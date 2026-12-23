const test = require("node:test");
const assert = require("node:assert");
const { getBotReply } = require("../js/components/replies.js");

const cases = [
  ["I'd like to book an appointment", /booking form/],
  ["What are your opening hours?", /Mon–Fri/],
  ["Do you accept insurance?", /insurance plans/],
  ["How much is a visit?", /insurance plans/],
  ["Do you see children?", /we see children/],
  ["Is whitening safe?", /twelve treatments/],
  ["Will my treatment hurt?", /Comfort/],
  ["My tooth hurts, can I book today?", /emergency service/],
  ["I broke a tooth", /emergency service/],
  ["Where are you?", /made up/],
  ["HELLO", /^Hi!/],
  ["thanks", /welcome/],
];

for (const [message, expected] of cases) {
  test(`"${message}"`, () => assert.match(getBotReply(message), expected));
}

test("words that only contain a keyword do not match it", () => {
  for (const message of ["What is this?", "Can you help", "Something else", "<b>asdf</b>"]) {
    assert.match(getBotReply(message), /scripted answers/);
  }
});
