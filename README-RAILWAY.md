# Jaiaditya Kaushal Racing — Railway Deployment Guide

This archive contains a self-contained React and Express website, configured for Docker-based deployment to Railway. It does not require a database or any environment variables to run the current version.

## Contents

| Item | Purpose |
|---|---|
| `client/` | React pages, components, styles, and the supplied racing image. |
| `server/index.ts` | Express server that serves the built site and supports client-side routes. |
| `package.json` and `pnpm-lock.yaml` | Reproducible build commands and locked dependencies. |
| `Dockerfile` | Builds the application using Node 22 and runs the production server. |
| `railway.toml` | Railway build and restart configuration. |
| `dist/` | Pre-built production site and server generated at backup time. |

## Deploy to Railway

1. Extract the ZIP locally and upload its **source files** to a new, private GitHub repository. Include `client/`, `server/`, `shared/`, `patches/`, `package.json`, `pnpm-lock.yaml`, `Dockerfile`, and `railway.toml`. The `dist/` folder is supplied for backup and inspection; Railway rebuilds it from source during deployment.
2. Sign in to [Railway](https://railway.app) and create a new project.
3. Choose **Deploy from GitHub repo**, authorize GitHub if prompted, then select the new repository.
4. Railway reads `railway.toml`, builds the provided Dockerfile, and launches the Express server. No configuration variables are required for this static version.
5. After the deployment reaches **Success**, open the service's **Settings → Networking** and generate a public Railway domain. Test the home page and the `/about`, `/career`, `/gallery`, `/partners`, and `/contact` routes.
6. To use `jaiadityakaushal.com`, add the custom domain in the same Railway Networking screen, then update the domain’s DNS record exactly as Railway instructs.

## Local Verification

Install Node.js 22 and pnpm 10.4.1. From the project root, run:

```bash
npm install --global pnpm@10.4.1
pnpm install --frozen-lockfile
pnpm build
PORT=3000 pnpm start
```

Visit `http://localhost:3000` and test both the homepage and a direct route such as `http://localhost:3000/about`.

## Important Current Limitations

The contact form currently displays an on-screen confirmation but does **not** send email or store messages. The social-media links are also placeholders. Before public launch, replace the email address and social URLs with real values, and connect the contact form to an email service or backend endpoint.

## Updating Content

The main page content lives in `client/src/pages/`. New photographs should be added to `client/public/` and referenced from the appropriate page component. After changes, run `pnpm build` locally or push to GitHub; Railway will rebuild automatically after each push.
