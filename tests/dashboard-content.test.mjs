// Native (Vercel/Next.js) content and asset-integrity tests.
// These run against the source tree only — no build or server required — so
// they can execute before `next build` in CI.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (rel) => readFileSync(new URL(rel, import.meta.url), "utf8");

const page = read("../app/page.tsx");
const layout = read("../app/layout.tsx");
const readme = read("../README.md");
const roadmap = read("../docs/FUTURE-DEVELOPMENT-ROADMAP.md");
const textSources = [page, layout, readme, roadmap];

test("English legal form is a proposed Saudi Simplified Joint Stock Company", () => {
  assert.match(page, /proposed Saudi Simplified Joint Stock Company/);
});

test("Arabic legal form uses the corrected word order", () => {
  assert.ok(page.includes("شركة مساهمة مبسطة سعودية مقترحة"));
});

test("no source declares a closed joint-stock company", () => {
  for (const source of textSources) {
    assert.doesNotMatch(source, /closed joint-stock company/i);
  }
});

test("product definition covers the Gold Unit and Ibriz Coin specification", () => {
  for (const token of ["IBRIZ Gold Unit", "Ibriz Coin", "4.25 grams", "24K", "99.999"]) {
    assert.ok(page.includes(token), `expected product token: ${token}`);
  }
});

test("the 200 kg anchor reserve remains present", () => {
  assert.ok(page.includes("200 kg") || page.includes("200 كجم"));
});

test("the 55% qualified-investor structure remains present", () => {
  assert.ok(page.includes("55%"));
});

test("Banque Saudi Fransi is qualified as a target pathway only", () => {
  assert.ok(page.includes("Banque Saudi Fransi") || page.includes("البنك السعودي الفرنسي"));
  assert.ok(page.includes("target host-bank pathway"));
  assert.match(page, /No appointment, approval or regulatory outcome is claimed/);
});

test("the 200 kg reserve is not presented as an approved minted supply", () => {
  // The theoretical maximum may be shown, but only as a non-approved figure.
  assert.match(page, /theoretical maximum is not an approved, minted or issued quantity/);
});

test("every referenced /downloads document exists on disk", () => {
  const refs = new Set(
    [...page.matchAll(/\/downloads\/[^"'`)\s]+/g)].map((m) => m[0]),
  );
  assert.ok(refs.size > 0, "expected download references in the page");
  for (const ref of refs) {
    assert.ok(existsSync(root + ref.replace(/^\//, "public/")), `missing download: ${ref}`);
  }
});

test("every referenced /brand image exists on disk", () => {
  const refs = new Set(
    [...page.matchAll(/\/brand\/[^"'`)\s]+/g)].map((m) => m[0]),
  );
  const iconMatch = layout.match(/\/brand\/[^"'`)\s]+/);
  if (iconMatch) refs.add(iconMatch[0]);
  assert.ok(refs.size > 0, "expected brand image references");
  for (const ref of refs) {
    assert.ok(existsSync(root + ref.replace(/^\//, "public/")), `missing image: ${ref}`);
  }
});
