# 📌 Bookmarker

A simple, clean web app to save and manage your favorite website links — all stored locally in your browser, no backend required.

🔗 **Live Demo:** [bookmarker-henna.vercel.app](https://bookmarker-henna.vercel.app/)

## Overview

Bookmarker lets you quickly save a site's name and URL, view them in a table, open any bookmark in a new tab, and delete the ones you no longer need. Everything persists using the browser's `localStorage`, so your bookmarks are still there next time you open the app.

## Features

- ➕ **Add bookmarks** with a name and URL
- ✅ **Input validation** — site name must be at least 3 characters, and the URL must match a valid URL pattern
- 👁️ **Visit** any saved site in a new tab
- 🗑️ **Delete** bookmarks individually
- 💾 **Persistent storage** using `localStorage` (your data stays after refreshing or closing the browser)
- ⚠️ **User-friendly error alerts** via SweetAlert2 when inputs are invalid
- 📱 Responsive layout built with Bootstrap

## Tech Stack

- **HTML5**
- **CSS3** + [Bootstrap 5](https://getbootstrap.com/)
- **Vanilla JavaScript** (DOM manipulation, no framework)
- [**SweetAlert2**](https://sweetalert2.github.io/) for styled alert popups
- [**Font Awesome**](https://fontawesome.com/) for icons
- **Google Fonts** (Pacifico)
- Deployed on **Vercel**
## Getting Started
 
No build tools or dependencies needed — it's a static site.
 
```bash
git clone https://github.com/omnia-404/Bookmarker.git
```
 
Then open `index.html` in your browser.

That's it — no `npm install`, no build step.
