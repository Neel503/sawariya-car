# Deployment setup

## GitHub Pages project site

The repository is `sawariya-car-service-hub`. GitHub Pages serves a project site from `/<repository>/`, not `/`. `vite.config.js` selects that base automatically inside GitHub Actions. If you build locally for GitHub Pages, run `npm run build:github`; the generated `dist/` is the project-site build. The included `public/404.html` preserves app routes on refresh. If the repository name changes, update the fallback name in `public/404.html` or set `GITHUB_REPOSITORY=owner/repository` for the build.

If Pages is connected to a custom domain and serves from `/`, build with `VITE_BASE=/`. A user/organization site named `owner.github.io` automatically uses `/`.

In GitHub, choose **Settings → Pages → Build and deployment → GitHub Actions**. Publish the contents of `dist/` if deploying manually.

## Netlify

`netlify.toml` configures `npm run build` and `dist` as the publish directory, with SPA fallback. Do not publish the source root: the source `index.html` is a Vite entry and is not the compiled production site. Netlify builds use the root base `/`.

## Hostinger Single

Run `npm run build` and upload the **contents** of `dist/` directly into `public_html`. Include `.htaccess`; it routes extensionless app pages to `index.html`. The default Vite base is `/` for the domain root.

## Local production preview

Run `npm run build`, then `npm run preview`, and open the URL Vite prints. To check a GitHub Pages build locally, use `npm run build:github`; for a custom path, set `VITE_BASE` to that path (including leading and trailing slashes).
