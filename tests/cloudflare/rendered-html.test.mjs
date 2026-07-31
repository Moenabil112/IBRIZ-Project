// Cloudflare/Vinext compatibility test.
// Renders the Cloudflare Worker artifact (dist/server/index.js) produced by
// `npm run build:cloudflare` and confirms it still serves the institutional
// dashboard. The former development-only `codex-preview` marker is no longer
// asserted here — it is intentionally emitted only outside production.
import assert from "node:assert/strict";
import test from "node:test";

test("cloudflare worker renders the institutional dashboard", async () => {
  const workerUrl = new URL("../../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  const response = await worker.fetch(
    new Request("http://localhost/", {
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

  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.ok(html.includes("IBRIZ Financial Technology"), "renders IBRIZ institutional content");
  assert.ok(html.includes("Simplified Joint Stock Company"), "renders the corrected legal form");
  assert.doesNotMatch(html, /codex-preview/, "production output must not declare a development preview");
});
