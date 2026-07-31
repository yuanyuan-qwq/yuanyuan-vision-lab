# Vercel Deployment Design

## Goal

Publish Yuan Yuan Vision Lab as a publicly accessible Vercel production site under the `yuanyuan-qwq` account, using the project name `yuan-yuan-vision-lab` and the default `vercel.app` domain.

## Approach

Use Vercel's native Next.js runtime while preserving the existing vinext configuration used by OpenAI Sites. Add a small Vercel-specific configuration that selects the Next.js framework and runs `next build`. When Vercel builds the app, use a focused TypeScript configuration that excludes unused Cloudflare-only database and worker modules. Do not replace the existing npm scripts or change the current Sites hosting configuration.

## Deployment flow

1. Add the minimal Vercel configuration.
2. Link the workspace to the `yuan-yuan-vision-lab` project in the authenticated `yuanyuan-qwq` account.
3. Run the existing portfolio tests and a native Next.js production build under Vercel conditions.
4. Upload the verified source and let Vercel perform the production build on its Linux build infrastructure.
5. Confirm that Vercel reports the deployment as ready and that its public URL responds successfully.

## Data and security

The portfolio has no database, secrets, API keys, or runtime environment variables. The Vercel deployment will be publicly accessible. The existing OpenAI Sites deployment and access policy remain unchanged.

## Failure handling

The approved compatibility boundary excludes the unused `db`, `worker`, and `build` directories only from Vercel's Next.js type check. If another native Next.js incompatibility appears, stop before publishing and report the exact build problem. Do not fall back to a static export or alter the Sites build unless another design amendment is approved.

## Success criteria

- Existing tests pass.
- Vercel's production build succeeds.
- The project is deployed under `yuanyuan-qwq/yuan-yuan-vision-lab`.
- The resulting `vercel.app` URL is publicly reachable.
- The existing OpenAI Sites deployment continues to use its current configuration.
