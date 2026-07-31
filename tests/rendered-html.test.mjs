import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("https://yuan-yuan-vision-lab.test/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renders the complete recruiter portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = (await response.text()).replaceAll("<!-- -->", "");
  assert.match(html, /<title>Yuan Yuan \| ML &amp; Computer Vision Portfolio<\/title>/i);
  assert.match(html, /I build practical/i);
  assert.match(
    html,
    />computer-vision<\/span> and machine-learning systems\./i,
  );
  assert.match(html, /Kuala Lumpur, Malaysia/i);
  assert.match(html, /35[\s\S]*Public repositories/i);
  assert.match(html, /id="work"/i);
  assert.match(html, /id="about"/i);
  assert.match(html, /id="skills"/i);
  assert.match(html, /TomaTrac/i);
  assert.match(html, /Engine Health Prediction/i);
  assert.match(html, /VisionClear/i);
  assert.match(html, /19,535/i);
  assert.match(html, /66\.65%/i);
  assert.match(html, /83\.41%/i);
  assert.match(html, /76\.18%/i);
  assert.match(html, /href="https:\/\/github\.com\/yuanyuan-qwq"/i);
  assert.match(html, /href="https:\/\/youtu\.be\/_SMn4LhpHGw/i);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Your site is taking shape/i);
});

test("ships accessible project imagery and portfolio metadata", async () => {
  const html = await (await render()).text();
  const layout = await readFile(new URL("../app/layout.tsx", import.meta.url), "utf8");
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");

  assert.match(html, /alt="TomaTrac mobile application screens"/i);
  assert.match(html, /alt="Hazy road scene before enhancement"/i);
  assert.match(html, /alt="Road scene after VisionClear enhancement"/i);
  assert.match(html, /aria-label="Primary navigation"/i);
  assert.match(html, /aria-label="Visit Yuan Yuan on GitHub"/i);
  assert.match(layout, /openGraph/i);
  assert.match(layout, /twitter/i);
  assert.match(layout, /\/og\.png/i);
  assert.match(css, /:focus-visible/i);
  assert.match(css, /prefers-reduced-motion:\s*reduce/i);

  await Promise.all([
    access(new URL("../public/tomatrac-ui.png", import.meta.url)),
    access(new URL("../public/visionclear-before.png", import.meta.url)),
    access(new URL("../public/visionclear-after.png", import.meta.url)),
    access(new URL("../public/og.png", import.meta.url)),
  ]);

  await assert.rejects(access(new URL("../app/_sites-preview", import.meta.url)));
  await assert.rejects(access(new URL("../node_modules/react-loading-skeleton", root)));
});

test("renders the ransomware collaboration spotlight and inquiry path", async () => {
  const response = await render();
  const html = (await response.text()).replaceAll("<!-- -->", "");

  assert.match(html, /href="#collaboration"/i);
  assert.match(html, /id="collaboration"/i);
  assert.match(html, /Ransomware Detection Platform/i);
  assert.match(html, /Static PE-file scanning/i);
  assert.match(html, /Real-time behavioral monitoring/i);
  assert.match(html, /Dashboard analytics/i);
  assert.match(html, /Quarantine and restore/i);
  assert.match(html, /Co-developed by Yuan Yuan and/i);
  assert.match(html, /SIM WENG JIN/i);
  assert.match(html, /AI Agent Engineer/i);
  assert.match(
    html,
    /href="https:\/\/github\.com\/AI-Computer-Vision\/ransomware_detection"/i,
  );
  assert.match(html, /href="https:\/\/github\.com\/Gozilasim"/i);
  assert.match(
    html,
    /href="mailto:yuanyuanitsolution@gmail\.com\?subject=AI%20project%20inquiry"/i,
  );
  assert.match(
    html,
    /alt="Ransomware detection monitoring interface showing behavior guard controls and session metrics"/i,
  );

  await access(new URL("../public/ransomware-monitoring.png", import.meta.url));
});
