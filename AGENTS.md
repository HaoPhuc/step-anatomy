# Working on this machine

- This repository holds one machine: `config.js`, `data.js`, `machine.js`, `machine.css`, `page/`, `checks/` and `hub/`. The viewer comes from the
  package `@haophuc/fusion-anatomy-frame`, pinned in `package.json` and `package-lock.json`.
- Never copy or edit frame code here. The build stops if a frame file appears. A fault in the viewer exists in every machine: fix it in the frame
  repository and release a new version.
- To find how something works, run `npx fusion-frame where <word>`. Read that component and its test, not the whole viewer.
- The allowed fields and hooks are in `node_modules/@haophuc/fusion-anatomy-frame/docs/CONTRACT.md`.
- No invented data. Every value has a source id, `measured`, `photo`, `std`, `derived`, `assumed` or `awaiting`. `verify` marks a draft and fails the release check.
- Commit, push and publish only when the user asks.
- After any change: `npm run check`, then look at `dist/index.html` on a desktop and a phone size.
