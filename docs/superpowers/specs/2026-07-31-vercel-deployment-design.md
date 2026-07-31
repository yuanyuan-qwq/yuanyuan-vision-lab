# Vercel Deployment Design

## Goal

Publish Yuan Yuan Vision Lab as a publicly accessible Vercel production site under the `yuanyuan-qwq` account, using the project name `yuan-yuan-vision-lab` and the default `vercel.app` domain.

## Approach

Use Vercel's native Next.js runtime while preserving the existing vinext configuration used by OpenAI Sites. Add a small Vercel-specific configuration that selects the Next.js framework and runs `next build`. Do not replace the existing npm scripts or change the current Sites hosting configuration.

## Deployment flow

1. Add the minimal Vercel configuration.
2. Link the workspace to `yuanyuan-qwq/yuan-yuan-vision-lab`.
3. Run the existing portfolio tests and a Vercel production build.
4. Deploy the verified prebuilt output to Vercel production.
5. Confirm that Vercel reports the deployment as ready and that its public URL responds successfully.

## Data and security

The portfolio has no database, secrets, API keys, or runtime environment variables. The Vercel deployment will be publicly accessible. The existing OpenAI Sites deployment and access policy remain unchanged.

## Failure handling

If the native Next.js build exposes an incompatibility, stop before publishing and report the exact build problem. Do not fall back to a static export or alter the Sites build unless a separate design is approved.

## Success criteria

- Existing tests pass.
- Vercel's production build succeeds.
- The project is deployed under `yuanyuan-qwq/yuan-yuan-vision-lab`.
- The resulting `vercel.app` URL is publicly reachable.
- The existing OpenAI Sites deployment continues to use its current configuration.
