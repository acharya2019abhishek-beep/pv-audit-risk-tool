/*
 * PV partner audit risk scoring logic.
 * No dependencies. Works in the browser and in Node.js.
 * Weights, bands and intervals are illustrative defaults. See METHOD.md.
 */
(function (root) {
  "use strict";

  const FACTORS = [
    { id: "activities", label: "PV activities delegated", weight: 5,
      levels: ["None or limited (for example, forwarding reports only)", "Some (for example, local literature or case intake)", "Safety-critical (for example, case processing or signal detection)"] },
    { id: "volume", label: "Volume of safety data", weight: 3,
      levels: ["Low", "Medium", "High"] },
    { id: "compliance", label: "Timeliness of safety data exchange", weight: 5,
      levels: ["Consistently on time", "Occasional delays", "Repeated or serious delays"] },
    { id: "findings", label: "Previous audit or inspection findings", weight: 4,
      levels: ["None or minor only", "One or more major", "Any critical"] },
    { id: "capa", label: "CAPA performance", weight: 3,
      levels: ["Closed on time, or none due", "Some overdue", "Many overdue or not effective"] },
    { id: "agreement", label: "Safety data exchange agreement", weight: 4,
      levels: ["Signed and current", "Signed, review overdue", "Missing or does not match current activities"] },
    { id: "change", label: "Recent change at the partner", weight: 2,
      levels: ["None significant", "Moderate (for example, key staff)", "Major (for example, merger or new safety database)"] },
    { id: "lastAudit", label: "Time since last audit", weight: 3,
      levels: ["Less than 2 years", "2 to 4 years", "More than 4 years, or never audited"] }
  ];

  const BANDS = [
    { name: "High", min: 60, intervalMonths: 12 },
    { name: "Medium", min: 30, intervalMonths: 24 },
    { name: "Low", min: 0, intervalMonths: 36 }
  ];

  /**
   * ratings: object of factor id to 1, 2 or 3.
   * Returns { score, band, intervalMonths, escalated, reasons }.
   */
  function assess(ratings) {
    let total = 0;
    let max = 0;
    for (const f of FACTORS) {
      const r = ratings[f.id];
      if (r !== 1 && r !== 2 && r !== 3) {
        throw new Error("Missing or invalid rating: " + f.label);
      }
      total += (r - 1) * f.weight;
      max += 2 * f.weight;
    }
    const score = Math.round((total / max) * 100);
    let band = BANDS.find(function (b) { return score >= b.min; });

    // Some situations should not be averaged away by good ratings elsewhere.
    const reasons = [];
    if (ratings.findings === 3) {
      reasons.push("Critical finding in a previous audit or inspection");
    }
    if (ratings.activities === 3 && ratings.lastAudit === 3) {
      reasons.push("Safety-critical activities with no audit in the last 4 years");
    }
    if (ratings.activities === 3 && ratings.agreement === 3) {
      reasons.push("Safety-critical activities without an adequate agreement");
    }
    const escalated = reasons.length > 0 && band.name !== "High";
    if (reasons.length > 0) band = BANDS[0];

    return { score: score, band: band.name, intervalMonths: band.intervalMonths, escalated: escalated, reasons: reasons };
  }

  function csvCell(value) {
    let s = String(value);
    // Stops spreadsheet programs from running typed text as a formula.
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  }

  function toCsv(partners) {
    const head = ["Partner", "Score", "Risk", "Suggested interval (months)", "Escalation reasons"]
      .concat(FACTORS.map(function (f) { return f.label; }));
    const rows = partners.map(function (p) {
      const a = assess(p.ratings);
      return [p.name, a.score, a.band, a.intervalMonths, a.reasons.join("; ")]
        .concat(FACTORS.map(function (f) { return p.ratings[f.id]; }));
    });
    return [head].concat(rows).map(function (r) { return r.map(csvCell).join(","); }).join("\r\n");
  }

  const api = { FACTORS: FACTORS, BANDS: BANDS, assess: assess, toCsv: toCsv };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.PVRisk = api;
})(typeof self !== "undefined" ? self : this);
