import process from "node:process";
import { defineConfig } from "vite";

const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1] || "sawariya-car-service-hub";
const isGitHubPagesBuild = process.env.GITHUB_ACTIONS === "true";

// GitHub Pages project sites live below /<repository>/; Netlify and Hostinger use /.
// VITE_BASE can override this when GitHub Pages is attached to a custom domain.
const base = process.env.VITE_BASE || (
  isGitHubPagesBuild && !repositoryName.endsWith(".github.io")
    ? `/${repositoryName}/`
    : "/"
);

export default defineConfig({ base });
