# SmileLab

A website for a made-up dental clinic, built with plain HTML, CSS and JavaScript.

**Try it: https://sps-exe.github.io/SmileLab/**

![SmileLab home page: the heading "Restore Your True Smile" beside a large white tooth on a blue panel](docs/home.webp)

*SmileLab is not a real clinic. Its dentists, reviews, results, numbers and contact details are invented, and the site says so at the top of every page.*

## Why

A clinic website has to explain treatments, answer common questions and make booking easy. This is a front-end demo of one, with no framework and no build step.

## What it does

- Three pages: home, about and services
- Light and dark themes, with your choice remembered in the browser
- A booking form that checks its fields, then tells you nothing was sent
- A small chat helper that answers from a list of scripted replies
- Works on phones, by keyboard and with reduced motion. The pages can still be read without JavaScript

## How it works

| Path | Purpose |
| --- | --- |
| `index.html`, `about.html`, `services.html` | The pages |
| `css/base/` | Shared colours, layout and dark theme |
| `css/sections/`, `css/layout/`, `css/components/` | One stylesheet per part of the page |
| `js/components/replies.js` | The chat replies. The first rule that matches a message wins |
| `js/components/chatbot.js`, `booking.js` | The chat window and the booking form |
| `js/core/theme.js`, `js/utils/reveal.js` | Theme button and the fade-in on scroll |
| `tests/` | Tests for the chat replies, and a check that every local link and file exists |

## Run it locally

Needs [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/sps-exe/SmileLab.git
cd SmileLab
npx serve
```

You can also open `index.html` directly. Run the tests with `node --test`. They also run before every deploy.

## Limits

- The booking form is a demo. It has no server, so nothing is sent or saved.
- The chat matches keywords. It does not understand full questions.
- The before and after pictures are drawings, not patient photos.
- The Inter font loads from Google Fonts. If it is blocked, the system font is used.

## License

[MIT](LICENSE)
