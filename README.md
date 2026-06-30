# Addiction Support Tracker

A simple static web app for daily recovery check-ins, coping strategies, and support contacts.

## Files

- `index.html` — main web page
- `style.css` — app styling
- `app.js` — interactive behavior and local storage
- `netlify.toml` — Netlify site configuration

## Deploying on Netlify

### Option 1: Git-based deploy
1. Push this folder to a GitHub repository.
2. Sign in to Netlify at https://app.netlify.com
3. Create a new site from Git.
4. Connect your repository.
5. Set the publish directory to the project root: `.`
6. Deploy.

### Option 2: Drag-and-drop deploy
1. Build the app files in this folder.
2. In Netlify, choose "Sites" > "Add new site" > "Deploy manually".
3. Drag `index.html`, `style.css`, `app.js`, and `netlify.toml` into the upload area.

## Notes

- The app runs entirely in the browser.
- Data is stored locally in the browser using `localStorage`.
- Netlify CLI was not available in the current environment, so deployment is configured manually.
