# Julie Vo — HCDE Portfolio

Personal portfolio website for **Julie Vo** (B.S. Human Centered Design & Engineering, University of Washington).

## Structure

- `index.html` — Semantic 3-tab shell (**About Me**, **Projects**, **Resume**)
- `css/styles.css` — Styling built around the Cosmic Blue & Cream color palette (`#081F5C`, `#334EAC`, `#7096D1`, `#BAD6EB`, `#D0E3FF`, `#F7F2EB`, `#FFF9F0`)
- `js/data.js` — Project case studies, media metadata, and resume content
- `js/app.js` — Tab switching, URL hash routing, project filters, case study detail view, and image lightbox
- `assets/` — Local project images, videos, and downloadable PDF resume
- `vercel.json` — Clean static deployment config for Vercel

## Local Preview in VS Code

1. Open the `julie-vo-portfolio` folder in VS Code.
2. Either:
   - Install/use the **Live Server** extension in VS Code and click **Go Live**, or
   - Run a local static server in the VS Code terminal:
     ```bash
     python -m http.server 8000
     ```
     and open `http://localhost:8000`.

## Publish to GitHub & Deploy on Vercel

1. In VS Code's **Source Control** panel (or terminal), initialize Git and push to a new GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. Sign in to [Vercel](https://vercel.com/), click **Add New → Project**, and import your GitHub repository.
3. Leave the **Build Command** empty and **Output Directory** as `.` (Framework Preset: **Other**), then click **Deploy**.
4. Vercel will give you a live launchable URL (and automatically redeploy whenever you push changes from VS Code).
