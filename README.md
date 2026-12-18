# Sakshi Bhuyar – Portfolio (React + Vite)

## Run locally
    npm install
    npm run dev

## Build for deployment
    npm run build      # output goes to the dist/ folder

## Deploy (free)
- **Vercel / Netlify:** push to GitHub, import the repo. Build command `npm run build`, output directory `dist`.
- **GitHub Pages:** set `base: '/your-repo-name/'` in vite.config.js, build, then publish the dist/ folder.

## Edit your content
All text, links and projects live in `src/data.js`. Your photo is `src/assets/photo.jpg`.
To use real project screenshots, add images to `src/assets/` and replace `<Shot />` in `src/App.jsx` with `<img src={...} alt="..." />`.
