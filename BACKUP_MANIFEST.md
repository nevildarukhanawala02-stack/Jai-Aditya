# Backup Manifest — Jaiaditya Kaushal Racing

**Backup scope:** complete application source, supplied visual asset, deployment configuration, production build output, and Railway handoff instructions.

| Category | Included files or folders | Notes |
|---|---|---|
| Application source | `client/`, `server/`, `shared/` | React interface, Express server, type definitions, and routing. |
| Visual assets | `client/public/jaiaditya-kartdrome.jpg` | Original racing photograph used throughout the site. |
| Dependency records | `package.json`, `pnpm-lock.yaml`, `patches/` | Required for a reproducible Node 22 / pnpm build. |
| Railway configuration | `Dockerfile`, `railway.toml`, `.dockerignore` | Configures Docker-based Railway build and production startup. |
| Production output | `dist/` | Generated static HTML, CSS, JavaScript, server bundle, and copied public assets. |
| Documentation | `README-RAILWAY.md`, `userGuide.md` | Hosting handoff and content-management guidance. |

The package intentionally excludes `node_modules/`, development logs, local environment files, and Git history. These are either regenerated during installation or may contain local-only data.
