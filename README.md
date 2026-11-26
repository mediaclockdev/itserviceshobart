# IT Services Hobart

Monorepo for the IT Services Hobart website. It holds two independent sites, each deployed to Vercel as its own project.

```
.
├── staging/      Static HTML pages from the UI/UX designer
└── production/   Next.js app built by the developers
```

## Folders

### `staging/` — designer's static HTML

- Plain HTML, CSS, images and videos. No build step.
- `staging/index.html` is the home page; other pages (`about-us.html`, `contact-us.html`, …) sit next to it.
- `staging/vercel.json` turns on `cleanUrls`, so `/about-us` serves `about-us.html` and `.html` URLs redirect to the clean version.
- This folder was imported from the designer's repo (`mediaclockdev/itserviceshobart-home`) with `git subtree`, so its full commit history is kept here.

### `production/` — Next.js app

- Next.js (App Router), TypeScript, ESLint, Tailwind CSS.
- `app/` routes and layouts, `components/` shared React components, `public/` static files.
- Local development:

  ```bash
  cd production
  npm install
  npm run dev      # http://localhost:3000
  npm run build    # must pass before pushing
  ```

## Vercel projects

Both projects connect to this same GitHub repo. They differ only in the folder they build.

| Setting | Staging project | Production project |
| --- | --- | --- |
| Root Directory | `staging` | `production` |
| Framework Preset | Other | Next.js |
| Build Command | *(empty / none)* | default (`next build`) |
| Output Directory | `.` | default (`.next`) |
| Install Command | *(empty / none)* | default (`npm install`) |

### Skip unchanged deployments

In **both** Vercel projects, go to **Settings → Build and Deployment → Root Directory** and turn on
**"Skip deployments when there are no changes to the root directory or its dependencies"**.

With this on, a commit that only touches `staging/` will not redeploy production, and a commit that only touches `production/` will not redeploy staging.

## Daily workflow

- **Designer** works only inside `staging/`. Edit HTML/CSS/assets, commit, push. Only the staging Vercel project redeploys.
- **Developers** work only inside `production/`. Run `npm run build` before pushing. Only the production Vercel project redeploys.
- Don't edit files in the other team's folder. If production needs a design change, the designer updates `staging/` first and developers port it into `production/`.
- Keep commits scoped to one folder so the "skip unchanged" setting works.
- Root files (`README.md`, `.gitignore`) affect both folders; change them rarely.

### Pulling later changes from the old designer repo (optional)

If the designer keeps pushing to `itserviceshobart-home` instead of this repo, pull those changes into `staging/` with:

```bash
git subtree pull --prefix=staging git@github.com:mediaclockdev/itserviceshobart-home.git main
```

The preferred setup is for the designer to commit directly to `staging/` in this repo from now on.
