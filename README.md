# Bun in a Million — Static Website

Static HTML, CSS, and vanilla JavaScript website for **Bun in a Million** at **303, Mall Rd, South Civil Lines, Jabalpur, Madhya Pradesh 482001**.

## Folder Structure
- `index.html` — Landing page
- `pages/` — `menu.html`, `about.html`, `gallery.html`, `booking.html`, `contact.html`
- `css/` — `reset.css`, `variables.css`, `layout.css`, `components.css`, `animations.css`
- `js/` — `data.js`, `main.js`, `menu.js`, `gallery.js`, `booking.js`
- `assets/images/` — Add `logo.png` here

## Deploy to GitHub & Vercel
1. Unzip the archive and add your logo file at `assets/images/logo.png`.
2. Initialize a Git repository and push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Bun in a Million website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. In **Vercel**, click **Add New → Project**, import your GitHub repository, leave Build Command blank / default static settings, and click **Deploy**.
