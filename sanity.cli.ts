/**
 * This configuration file lets you run `$ sanity [command]` in this folder
 * Go to https://www.sanity.io/docs/cli to learn more.
 **/
import { defineCliConfig } from "sanity/cli";

const projectId = process.env.SANITY_STUDIO_PROJECT_ID;
const dataset = process.env.SANITY_STUDIO_DATASET;

export default defineCliConfig({
  api: { projectId, dataset },
  // https://ayush391-portfolio.sanity.studio
  deployment: { appId: "suf1i6mvwe1g9h4mk0vf8xw5" },
  typegen: {
    path: "./src/**/*.{ts,tsx,js,jsx}",
    schema: "schema.json",
    generates: "./src/sanity/lib/sanity.types.ts",
    overloadClientMethods: false,
  },
});
