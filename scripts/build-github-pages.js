import process from "node:process";
import { build } from "vite";

process.env.GITHUB_ACTIONS = "true";
process.env.GITHUB_REPOSITORY ||= "owner/sawariya-car-service-hub";

await build();
