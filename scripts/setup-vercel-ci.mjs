import { execSync } from "node:child_process";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

function run(command) {
  console.log(`\n> ${command}`);
  return execSync(command, { stdio: "inherit", env: process.env });
}

function runCapture(command) {
  return execSync(command, { encoding: "utf8", env: process.env }).trim();
}

const root = resolve(process.cwd());
const projectFile = resolve(root, ".vercel/project.json");

if (!process.env.VERCEL_TOKEN) {
  console.error(
    "Set VERCEL_TOKEN first (https://vercel.com/account/tokens), then re-run:\n  $env:VERCEL_TOKEN='…'; node scripts/setup-vercel-ci.mjs",
  );
  process.exit(1);
}

run("npx vercel link --yes --project tarahina-honey-website");

if (!existsSync(projectFile)) {
  console.error("Missing .vercel/project.json after link.");
  process.exit(1);
}

const { orgId, projectId } = JSON.parse(readFileSync(projectFile, "utf8"));

runCapture(`gh secret set VERCEL_TOKEN --body "${process.env.VERCEL_TOKEN}"`);
runCapture(`gh secret set VERCEL_ORG_ID --body "${orgId}"`);
runCapture(`gh secret set VERCEL_PROJECT_ID --body "${projectId}"`);

console.log("\nGitHub secrets set. Re-run the failed workflow with:");
console.log("  gh run rerun 50047558633 --failed");
console.log("\nOr push an empty commit to main to trigger deploy.");
