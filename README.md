# SmileLab

A website for a made-up dental clinic, where you brush a dirty tooth until it grins and then book a visit.

**Try it: https://sps-exe.github.io/SmileLab/**

![A half-brushed cartoon tooth with a toothbrush beside the heading "Brush this tooth until it grins"](docs/home.webp)

*SmileLab is not a real clinic. Its dentists, reviews, numbers and contact details are invented, and the site says so at the top of every page.*

## Why

People put off the dentist. The tooth shows in ten seconds what brushing can do and what only a checkup can, and the booking form is one step away.

## What it does

- A tooth you clean with a mouse, a finger, the arrow keys or one button. Below it, the page says what your brushing did and how it was counted
- A booking form that checks the phone number, the treatment and the day (no Sundays, no past dates, no visits today after closing time in Pune), then shows who would treat you and when the clinic is open that day
- Twelve treatments, three dentists, before and after drawings, common questions
- A small chat helper with scripted replies
- Light and dark themes. Works on phones and with reduced motion, and the pages can be read without JavaScript

## How the tooth works

The stain is a drawing on a canvas, and about 500 invisible spots lie under it. Moving the brush rubs out the drawing and marks each spot within reach. The meter is the share of marked spots. At 90% the rest falls off and the tooth grins.

## The code

Plain HTML, CSS and JavaScript, with no libraries.

| Path | Purpose |
| --- | --- |
| `index.html`, `about.html`, `services.html` | The pages |
| `js/components/brush.js` | The tooth: spots, strokes, faces |
| `js/components/booking.js` | The form checks and the summary |
| `js/components/replies.js`, `chatbot.js` | The chat replies and the chat window |
| `css/` | One stylesheet per part of the page |
| `build.js` | Puts styles and scripts into each page for publishing, so a cached page never meets newer files |
| `tests/` | Tests for the tooth, the form, the chat replies and every local link |

## Run it locally

Needs [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/sps-exe/SmileLab.git
cd SmileLab
npx serve
```

You can also open `index.html` directly. Run the tests with `node --test`. They also run before every deploy.

## Limits

- The booking form has no server, so nothing is sent or saved and no visit is booked.
- The chat matches keywords. It does not understand full questions.
- The before and after pictures are drawings, not patient photos.

## License

[MIT](LICENSE). The Inter and Fredoka fonts are under the SIL Open Font License (`assets/fonts/`).
