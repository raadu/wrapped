# Introduction

**Live Link: [make-your-own-wrapped.vercel.app](https://make-your-own-wrapped.vercel.app)**

Make Your Own Wrapped - turn your year's summary into shareable cards.<br/>
Edit the text, pick a theme, then download the cards or share them on LinkedIn, Instagram, WhatsApp or Facebook.<br/>
Everything runs in your browser. No account, no server, nothing is uploaded.

Created using React.js and Vite <br/>
Check [React Documentation](https://react.dev/learn) for help.

# Installation

At first clone the github repository to your local machine.

```
git clone https://github.com/raadu/wrapped
```

You need Node.js 24. To run the app go to project directory and enter these commands serially

```
npm install
npm run dev
```

- Port used 5173. App is displayed in localhost:5173. If the port 5173 is not free, Vite uses the next free port and shows it in the terminal.

# Contributing

Contributions are welcome.

1. Fork the repository and create a branch from `main`.
2. Make your changes. Add or update tests in `src/__tests__/` for anything you change.
3. Run these before you open a pull request, and make sure they pass:
   ```
   npm run format
   npm run lint
   npm test
   npm run build
   ```
4. Open a pull request. Say what you changed and why, and add a screenshot for visual changes.

Found a bug or have an idea? [Open an issue](https://github.com/raadu/wrapped/issues).
