# Vercel Deployment Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deploy Yuan Yuan Vision Lab publicly to Vercel under `yuanyuan-qwq/yuan-yuan-vision-lab` without changing its existing OpenAI Sites build.

**Architecture:** Keep the existing vinext and Sites configuration intact. Add Vercel-specific configuration that selects Vercel's native Next.js builder and a focused TypeScript project excluding unused Cloudflare-only infrastructure, then link, build, deploy, and verify the public production URL.

**Tech Stack:** Next.js 16.2.6, React 19.2.6, Vercel CLI 58.4.4, Node.js 24.14.0

## Global Constraints

- Use the Vercel account `yuanyuan-qwq`.
- Use the Vercel project name `yuan-yuan-vision-lab`.
- Use the default public `vercel.app` production domain.
- Do not change `package.json`, `vite.config.ts`, `.openai/hosting.json`, or the existing OpenAI Sites deployment.
- Do not add a database, API key, secret, or runtime environment variable.

---

### Task 1: Add isolated Vercel configuration

**Files:**
- Create: `vercel.json`
- Create: `tsconfig.vercel.json`
- Modify: `next.config.ts`
- Test: inline Node.js configuration assertion

**Interfaces:**
- Consumes: the existing Next.js application and `next.config.ts`
- Produces: a Vercel configuration with `framework: "nextjs"` and `buildCommand: "npx next build"`, plus a Vercel-only TypeScript boundary

- [ ] **Step 1: Run the configuration assertion before the file exists**

```powershell
node -e "const c=require('./vercel.json'); if(c.framework!=='nextjs'||c.buildCommand!=='npx next build') process.exit(1)"
```

Expected: FAIL because `vercel.json` does not exist.

- [ ] **Step 2: Add the minimal Vercel configuration**

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "nextjs",
  "buildCommand": "npx next build"
}
```

- [ ] **Step 3: Re-run the configuration assertion**

```powershell
node -e "const c=require('./vercel.json'); if(c.framework!=='nextjs'||c.buildCommand!=='npx next build') process.exit(1)"
```

Expected: exit code 0.

- [ ] **Step 4: Verify the existing Sites release path remains healthy**

```powershell
$env:WRANGLER_LOG_PATH='.wrangler/wrangler.log'
.\node_modules\.bin\vinext.cmd build
node --test tests\rendered-html.test.mjs
```

Expected: vinext build succeeds and both Node.js tests pass.

- [ ] **Step 5: Commit the Vercel configuration**

```powershell
git add vercel.json
git commit -m "chore: configure Vercel deployment"
```

### Task 2: Link, build, deploy, and verify production

**Files:**
- Create locally: `.vercel/project.json` through the Vercel CLI; this path is already ignored by Git
- Record locally: `.vercel/production-url.txt`; this path is already ignored by Git

**Interfaces:**
- Consumes: `vercel.json` and the authenticated `yuanyuan-qwq` Vercel CLI session
- Produces: a public Vercel production deployment and its canonical `vercel.app` URL

- [ ] **Step 1: Confirm the authenticated Vercel account**

```powershell
npx --yes vercel@58.4.4 whoami
```

Expected: `yuanyuan-qwq`.

- [ ] **Step 2: Link the local project non-interactively**

```powershell
npx --yes vercel@58.4.4 link --yes --project yuan-yuan-vision-lab
```

Expected: the workspace is linked to the `yuan-yuan-vision-lab` project in the authenticated personal account.

- [ ] **Step 3: Build with native Next.js under Vercel conditions**

```powershell
$env:VERCEL = '1'
npx next build
```

Expected: Next.js reports a successful production build using `tsconfig.vercel.json`.

- [ ] **Step 4: Deploy the verified source to Vercel production**

```powershell
$productionUrl = (npx --yes vercel@58.4.4 deploy --prod --yes | Select-Object -Last 1).Trim()
Set-Content -LiteralPath '.vercel/production-url.txt' -Value $productionUrl
$productionUrl
```

Expected: Vercel reports a production URL ending in `.vercel.app`.

- [ ] **Step 5: Inspect the deployment and verify public HTTP access**

```powershell
$productionUrl = (Get-Content -Raw -LiteralPath '.vercel/production-url.txt').Trim()
npx --yes vercel@58.4.4 inspect $productionUrl
Invoke-WebRequest -Uri $productionUrl -Method Head -UseBasicParsing
```

Expected: Vercel reports `Ready`, and the public request returns an HTTP success status without authentication.

- [ ] **Step 6: Confirm repository hygiene**

```powershell
git status --short
```

Expected: no uncommitted files; `.vercel` remains ignored.
