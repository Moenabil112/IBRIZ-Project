// Vercel-native HTTP smoke test.
// Starts the production Next.js server (`next start`) against the artifact
// produced by `next build`, verifies the root document and representative
// downloadable assets return HTTP 200, then always shuts the server down.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = fileURLToPath(new URL("../../", import.meta.url));
const PORT = process.env.SMOKE_PORT ?? "3931";
const BASE = `http://127.0.0.1:${PORT}`;
const nextBin = fileURLToPath(new URL("../../node_modules/.bin/next", import.meta.url));

async function waitForServer(url, timeoutMs = 90_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url, { headers: { accept: "text/html" } });
      if (res.status === 200) return;
    } catch {
      // server not up yet
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`server did not become ready at ${url} within ${timeoutMs}ms`);
}

test("vercel-native production server serves the dashboard and assets", async () => {
  const server = spawn(nextBin, ["start", "-p", PORT], {
    cwd: root,
    stdio: "ignore",
    env: { ...process.env, NODE_ENV: "production" },
  });

  try {
    await waitForServer(`${BASE}/`);

    const home = await fetch(`${BASE}/`, { headers: { accept: "text/html" } });
    assert.equal(home.status, 200, "root should return HTTP 200");
    const html = await home.text();
    assert.ok(html.includes("IBRIZ Financial Technology"), "root should render IBRIZ institutional content");
    assert.ok(html.includes("IBRIZ Gold Unit"), "root should render the product definition");
    assert.ok(html.includes("Simplified Joint Stock Company"), "root should render the corrected legal form");

    const pdf = await fetch(
      `${BASE}/downloads/IBRIZ-IM-001-Qualified-Investor-Memorandum-EN-v2.0.pdf`,
      { method: "GET" },
    );
    assert.equal(pdf.status, 200, "representative PDF should return HTTP 200");

    const xlsx = await fetch(
      `${BASE}/downloads/IBRIZ-FM-001-Institutional-Financial-Model-v1.0.xlsx`,
      { method: "GET" },
    );
    assert.equal(xlsx.status, 200, "financial model XLSX should return HTTP 200");
  } finally {
    server.kill("SIGTERM");
    const timer = setTimeout(() => server.kill("SIGKILL"), 5_000);
    try {
      await once(server, "exit");
    } catch {
      // process already gone
    } finally {
      clearTimeout(timer);
    }
  }
});
