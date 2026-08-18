# Saad Ahmed — Portfolio

Modern React + Three.js portfolio with 3D graphics, glassmorphic design, and animated agent-graph hero. Built with Vite for optimal performance.

## Features

- ✨ **3D Graphics** — Animated particle system and floating geometric shapes using Three.js
- 🎨 **Modern Design** — Glassmorphic cards, gradient overlays, smooth animations
- 📱 **Fully Responsive** — Mobile, tablet, and desktop optimized
- ⚡ **Fast** — Built with Vite for instant HMR and optimal production builds
- 🔗 **Dynamic Content** — All content managed in a single `portfolio.js` file

## Run locally (Windows)

1. Install [Node.js LTS](https://nodejs.org) (18+) if you don't have it.
2. Open **PowerShell** or **CMD** in this folder.
3. Install dependencies:
   ```
   npm install
   ```
4. Start the dev server:
   ```
   npm run dev
   ```
5. Open the printed URL (usually `http://localhost:5173`).

## Editing content

Everything text-based — projects, skills, experience, certifications — lives
in one file: `src/data/portfolio.js`. Edit that file and the whole site
updates. No need to touch component files unless you want layout changes.

To add a GitHub link to a project once you have it, set the `github` field
on that project entry in `src/data/portfolio.js`, e.g.:

```js
github: "https://github.com/your-username/your-repo",
```

## Build for production

```
npm run build
```

Output goes to the `dist/` folder, ready to deploy anywhere.

## Deploy to Vercel

### Option A — via GitHub (Recommended)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio deployment"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click **Add New → Project**
   - Select your portfolio repository
   - Framework: **React** (auto-detected)
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Click **Deploy**

3. **Auto-redeploy:**
   - Every push to `main` branch triggers automatic redeploy
   - You'll get a live URL: `your-portfolio.vercel.app`
   - Custom domain support available in Vercel settings

### Option B — via Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy (will prompt for authorization first time)
vercel

# Deploy to production
vercel --prod
```

### Option C — via Netlify (Alternative)

If you prefer Netlify instead:
1. Connect your GitHub repo at [netlify.com](https://netlify.com)
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Deploy

## Performance Tips

- 3D assets (Three.js) are optimized with reduced geometry complexity
- Particle systems use requestAnimationFrame for smooth 60fps
- CSS animations use `transform` and `opacity` for GPU acceleration
- Images are optimized and lazy-loaded
- Vercel provides CDN caching and edge functions for fastest delivery

## Stack

- **Frontend:** React 18, Vite 5
- **3D:** Three.js 0.160
- **Styling:** CSS3 with glassmorphism effects
- **Deployment:** Vercel (recommended) or Netlify

---

Built by Saad Ahmed | [GitHub](https://github.com/projectsgigs35-cyber) | [LinkedIn](https://www.linkedin.com/in/saad-ahmed-493669231)


**Option B — via Vercel CLI (no GitHub needed):**
```
npm install -g vercel
vercel login
vercel
```
Follow the prompts (set project name, keep default build settings), then
run `vercel --prod` to push it live.

## Build for production manually

```
npm run build
npm run preview
```
`dist/` is the static output folder if you want to host it anywhere else.
