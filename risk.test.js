// Run with: node --test
const test = require("node:test");
const assert = require("node:assert");
const { FACTORS, assess, toCsv } = require("./risk.js");

const all = n => Object.fromEntries(FACTORS.map(f => [f.id, n]));

test("lowest ratings give 0 and Low", () => {
  const a = assess(all(1));
  assert.equal(a.score, 0);
  assert.equal(a.band, "Low");
});

test("middle ratings give 50 and Medium", () => {
  const a = assess(all(2));
  assert.equal(a.score, 50);
  assert.equal(a.band, "Medium");
});

test("highest ratings give 100 and High, not marked as escalated", () => {
  const a = assess(all(3));
  assert.equal(a.score, 100);
  assert.equal(a.band, "High");
  assert.equal(a.escalated, false);
});

test("a critical finding escalates to High", () => {
  const a = assess({ ...all(1), findings: 3 });
  assert.equal(a.band, "High");
  assert.equal(a.escalated, true);
});

test("safety-critical work escalates when not audited or no agreement", () => {
  assert.equal(assess({ ...all(1), activities: 3 }).band, "Low");
  assert.equal(assess({ ...all(1), activities: 3, lastAudit: 3 }).band, "High");
  assert.equal(assess({ ...all(1), activities: 3, agreement: 3 }).band, "High");
});

test("missing ratings are rejected", () => {
  assert.throws(() => assess({}), /Missing or invalid/);
});

test("CSV escapes quotes and formulas", () => {
  const csv = toCsv([{ name: '=A "1"', ratings: all(1) }]);
  assert.ok(csv.includes('"\'=A ""1"""'));
});
