## Password Generator

Simple web app that generates random passwords and lets users copy them.

Demo: https://genpass-0.netlify.app/  
Repo: https://github.com/0L0vijaysanjeevi/Password-Generator

## Features
- Generate two random passwords with a single click
- Clickable password boxes (copy behavior can be added)
- Clean, responsive UI with Google Fonts
- Single-file front-end: HTML, CSS, and JS (no frameworks)

## Tech
- HTML, CSS, plain JavaScript
- Google Fonts (Josefin Sans)
- Deployed on Netlify

## Files
- index.html — markup and structure
- index.css — styling
- index.js — generation & interaction logic

## Usage
1. Open index.html in a browser or use the demo link.
2. Click "Generate Password" to produce two passwords.
3. Click a password box to copy it (if copy behavior implemented).

## Example index.js (core logic)
```js
// generate two random passwords and populate #ps1 and #ps2
const gp = document.getElementById("gp");
const ps1 = document.getElementById("ps1");
const ps2 = document.getElementById("ps2");

function randomPassword(len = 16) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+[]{}|;:,.<>?";
  let out = "";
  for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

gp.addEventListener("click", () => {
  ps1.textContent = randomPassword(16);
  ps2.textContent = randomPassword(16);
});

// optional: click to copy
[ps1, ps2].forEach(el =>
  el.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(el.textContent); /* show a toast */ } catch(e) {}
  })
);
```

## Improvements & TODO
- Persist user settings (length, include/exclude symbols, etc.)
- Add copy-to-clipboard feedback (toast/tooltip)
- Let users set password length and complexity toggles
- Improve accessibility (aria labels, focus styles)
- Add unit tests and CI, and an MIT license

## Contributing
Fork the repo, make changes, and open a PR. Include screenshots and test the demo link.
