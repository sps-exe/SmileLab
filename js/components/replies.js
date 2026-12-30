// The first rule that matches the message wins, so order matters.
const REPLIES = [
  [
    /^(will|does|do|is|are)\b.*\b(hurt|pain|painful)\b/,
    "Comfort comes first: we use gentle techniques and modern anesthesia, and most visits are close to pain-free.",
  ],
  [
    /\b(pain|painful|toothache|emergency|emergencies|urgent|broken|broke|bleeding|swollen|swelling|hurts?|hurting|ache|aches|aching|sore|knocked|chipped|cracked)\b/,
    "I'm sorry to hear that. SmileLab is a demo and can't treat you, so if this is real, please contact a local dentist or emergency service now.",
  ],
  [
    /\b(hours?|open|opening|timings?|close|closed|closing|saturday|sunday|weekends?)\b/,
    "We're open Mon–Fri 8am–6pm and Sat 9am–2pm. We're closed on Sunday.",
  ],
  [
    /\b(insurance|insured|cover|covered|coverage|pay|payments?|costs?|prices?|pricing|how much|fees?|expensive)\b/,
    "We accept most major insurance plans and offer payment plans. The price depends on the treatment, and you get a clear plan at the first consultation.",
  ],
  [
    /\b(where|address|location|located|directions|phone|email|contact)\b/,
    "You'll find us at 12 Bright Avenue, Pune. The address, phone and email are all made up for this demo.",
  ],
  [
    /\b(child|children|kids?|son|daughter|baby)\b/,
    "Yes, we see children. Our pediatric care is gentle and kid-friendly.",
  ],
  [
    /\b(book|booking|appointments?|schedule|visit|slots?)\b/,
    "You can pick a service and a date in the booking form at the bottom of the home page. It's a demo form, so nothing is really booked.",
  ],
  [
    /\b(services?|treatments?|whitening|implants?|braces|aligners?|orthodontics|veneers?|crowns?|bridges?|dentures?|root canal|gums?|wisdom|check-?ups?|cleaning)\b/,
    "We cover twelve treatments, from checkups and whitening to implants and aligners. The Services page describes each one.",
  ],
  [/\b(thanks|thank you|thx|bye|goodbye)\b/, "You're welcome! Have a great day."],
  [
    /\b(hi|hello|hey|yo)\b/,
    "Hi! I can help with booking, opening hours, prices, insurance and treatments. What do you need?",
  ],
];

function getBotReply(text) {
  const message = text.toLowerCase();
  const rule = REPLIES.find(([pattern]) => pattern.test(message));
  return rule
    ? rule[1]
    : "I only have a few scripted answers: booking, opening hours, prices, insurance, children and treatments. Try one of those, or see the FAQ on the home page.";
}

if (typeof module !== "undefined") module.exports = { getBotReply };
