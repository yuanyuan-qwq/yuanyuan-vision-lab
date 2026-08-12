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

test("renders the complete technical AI lab portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = (await response.text()).replaceAll("<!-- -->", "");
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  assert.match(html, /<title>Lum Fu Yuan \(Yuan Yuan\) \| AI &amp; Computer Vision Engineer<\/title>/i);
  assert.match(html, /Yuan Yuan Vision Lab/i);
  assert.match(text, /I turn intelligent models into working systems\./i);
  assert.match(html, /Lum Fu Yuan \(Yuan Yuan\)/i);
  assert.match(html, /Kuala Lumpur, Malaysia/i);

  for (const anchor of [
    "work",
    "collaboration",
    "experience",
    "education",
    "about",
    "skills",
    "contact",
  ]) {
    assert.match(html, new RegExp(`id="${anchor}"`, "i"));
  }

  for (const project of [
    "Ransomware Detection Platform",
    "SMARTSTOCK",
    "TomaTrac",
    "VisionClear",
    "Engine Health Prediction",
    "Time Management Flutter Application",
  ]) {
    assert.match(html, new RegExp(project, "i"));
  }

  assert.match(html, /iFAST/i);
  assert.match(html, /IT Specialist/i);
  assert.match(html, /Settlement technology/i);
  assert.match(html, /Panda Eco/i);
  assert.match(html, /AI Solution Provider/i);
  assert.match(html, /Universiti Teknikal Malaysia Melaka|UTeM/i);
  assert.match(html, /Computer Science \(Artificial Intelligence\)/i);
  assert.match(html, /3\.75\s*\/\s*4\.00/i);
});

test("renders verified collaboration, professional links, and inquiry details", async () => {
  const html = await (await render()).text();

  assert.match(html, /Static PE-file scanning/i);
  assert.match(html, /Real-time behavioral monitoring/i);
  assert.match(html, /Dashboard analytics/i);
  assert.match(html, /Quarantine and restore/i);
  assert.match(html, /Co-developed by Yuan Yuan and/i);
  assert.match(html, /SIM WENG JIN/i);
  assert.match(html, /AI Agent Engineer/i);
  assert.match(html, /href="https:\/\/github\.com\/AI-Computer-Vision\/ransomware_detection"/i);
  assert.match(html, /href="https:\/\/github\.com\/Gozilasim"/i);
  assert.match(html, /href="mailto:yuanyuanitsolution@gmail\.com/i);
  assert.match(html, /yuanyuanitsolution@gmail\.com/i);
  assert.match(html, /href="https:\/\/wa\.link\/btjeel"/i);
  assert.doesNotMatch(html, /\+60 11-7515 2070|601175152070/i);
  assert.doesNotMatch(html, /href="tel:/i);
  assert.match(html, /href="https:\/\/www\.linkedin\.com\/in\/lum-fu-yuan-328578170"/i);
  assert.match(html, /href="https:\/\/github\.com\/yuanyuan-qwq"/i);
});

test("renders the expanded iFAST production and delivery experience", async () => {
  const html = await (await render()).text();

  assert.match(html, /class="experience-details"/i);
  assert.match(html, /live production support/i);
  assert.match(html, /Singapore server monitoring/i);
  assert.match(html, /Settlement, Cash Service, Bank, and Insurance systems/i);
  assert.match(html, /T\+1[^<]*near-instant completion within seconds/i);
  assert.match(html, /Kubernetes clusters/i);
  assert.match(html, /Nginx\/LB/i);
  assert.match(html, /API gateway/i);
  assert.match(html, /Jenkins/i);
  assert.match(html, /Argo CD/i);
  assert.match(html, /end-to-end delivery/i);
  assert.match(html, /AI \+ KBS Settlement knowledge base/i);
  assert.match(html, /Obsidian/i);
  assert.match(html, /reduce repeated work and AI token usage/i);
});

test("renders the additional algorithm and AI repositories", async () => {
  const html = await (await render()).text();

  assert.match(html, /Fuzzy C-Means/i);
  assert.match(html, /countries most in need of assistance/i);
  assert.match(html, /href="https:\/\/github\.com\/yuanyuan-qwq\/Fuzzy-C-Means"/i);
  assert.match(html, /Dijkstra(?:’|&#x27;|&apos;|')s Algorithm/i);
  assert.match(html, /shortest path/i);
  assert.match(html, /href="https:\/\/github\.com\/yuanyuan-qwq\/Dijkstra-s-algorithm"/i);
  assert.match(html, /Genetic Algorithms/i);
  assert.match(html, /CCTV placement/i);
  assert.match(html, /href="https:\/\/github\.com\/yuanyuan-qwq\/Genetic-Algorithms-"/i);
});

test("ships accessible local imagery, metadata, and interaction affordances", async () => {
  const html = await (await render()).text();
  const layout = await readFile(new URL("../app/layout.tsx", import.meta.url), "utf8");
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");

  assert.match(html, /alt="Ransomware detection monitoring interface/i);
  assert.match(html, /alt="TomaTrac mobile application overview/i);
  assert.match(html, /alt="TomaTrac disease recognition and plant care interface/i);
  assert.match(html, /alt="TomaTrac CNN training notebook/i);
  assert.match(html, /alt="TomaTrac YOLO training output/i);
  assert.match(html, /alt="TomaTrac project methodology/i);
  assert.match(html, /alt="Time Management Flutter application screens/i);
  assert.match(html, /alt="Fuzzy C-Means data preparation report/i);
  assert.match(html, /alt="Fuzzy C-Means modelling and clustered results report/i);
  assert.match(html, /alt="Dijkstra shortest-path project evidence/i);
  assert.match(html, /alt="SMARTSTOCK analytics dashboard/i);
  assert.match(html, /alt="SMARTSTOCK CCTV monitoring interface/i);
  assert.match(html, /alt="SMARTSTOCK inventory management interface/i);
  assert.match(html, /alt="Hazy road scene before enhancement"/i);
  assert.match(html, /alt="Road scene after VisionClear enhancement"/i);
  assert.match(html, /alt="Lum Fu Yuan \(Yuan Yuan\)/i);
  assert.match(html, /aria-label="Primary navigation"/i);
  assert.match(html, /aria-label="Open navigation menu"/i);
  assert.match(layout, /openGraph/i);
  assert.match(layout, /twitter/i);
  assert.match(layout, /\/og\.png/i);
  assert.match(css, /:focus-visible/i);
  assert.match(css, /prefers-reduced-motion:\s*reduce/i);
  assert.match(css, /@media[^}]*max-width:\s*600px/is);

  await Promise.all([
    access(new URL("../public/ransomware-monitoring.png", import.meta.url)),
    access(new URL("../public/tomatrac-app-overview.jpg", import.meta.url)),
    access(new URL("../public/tomatrac-disease-recognition.jpg", import.meta.url)),
    access(new URL("../public/tomatrac-cnn-training.jpg", import.meta.url)),
    access(new URL("../public/tomatrac-yolo-training.jpg", import.meta.url)),
    access(new URL("../public/tomatrac-methodology.jpg", import.meta.url)),
    access(new URL("../public/time-management-flutter.jpg", import.meta.url)),
    access(new URL("../public/fuzzy-c-means-analysis.png", import.meta.url)),
    access(new URL("../public/fuzzy-c-means-modelling.png", import.meta.url)),
    access(new URL("../public/dijkstra-shortest-path.jpg", import.meta.url)),
    access(new URL("../public/smartstock-dashboard.png", import.meta.url)),
    access(new URL("../public/smartstock-monitoring.png", import.meta.url)),
    access(new URL("../public/smartstock-inventory.png", import.meta.url)),
    access(new URL("../public/visionclear-before.png", import.meta.url)),
    access(new URL("../public/visionclear-after.png", import.meta.url)),
    access(new URL("../public/yuan-yuan-portrait.jpg", import.meta.url)),
    access(new URL("../public/og.png", import.meta.url)),
  ]);

  await assert.rejects(access(new URL("../app/_sites-preview", import.meta.url)));
  await assert.rejects(access(new URL("../node_modules/react-loading-skeleton", root)));
});

test("does not publish private resume details or representative performance claims", async () => {
  const html = await (await render()).text();

  assert.doesNotMatch(html, /Resume v4|href="[^"]*resume[^\"]*\.pdf/i);
  assert.doesNotMatch(html, /\+?60\s*10[-\s]*335[-\s]*2070/i);
  assert.doesNotMatch(html, /fuyuanlum@gmail\.com/i);
  assert.doesNotMatch(html, /MODEL:\s*ACTIVE|INFERENCE:\s*42MS|frame\s*0037|status:\s*running/i);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Your site is taking shape/i);
});
