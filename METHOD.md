# Scoring method

## Status of this method

The factors, weights, bands and audit intervals are illustrative defaults. They are not taken from a regulation and have not been validated. EU GVP Module IV describes a risk-based approach to pharmacovigilance audits, but it does not prescribe this scoring model.

## Score

Each factor is rated 1, 2 or 3 and has a weight.

| Factor | Weight |
|---|---|
| PV activities delegated | 5 |
| Timeliness of safety data exchange | 5 |
| Previous audit or inspection findings | 4 |
| Safety data exchange agreement | 4 |
| Volume of safety data | 3 |
| CAPA performance | 3 |
| Time since last audit | 3 |
| Recent change at the partner | 2 |

Score = sum of (rating - 1) x weight, divided by the highest possible total (58), x 100.

| Score | Risk | Suggested interval |
|---|---|---|
| 60 to 100 | High | 12 months |
| 30 to 59 | Medium | 24 months |
| 0 to 29 | Low | 36 months |

## Escalation

A partner is always High if any of these apply:

1. A previous audit or inspection had a critical finding.
2. Safety-critical activities are delegated and there has been no audit in the last 4 years.
3. Safety-critical activities are delegated and the agreement is missing or does not match current activities.

These rules exist because an average can hide one serious problem.

## Changing the defaults

Edit `FACTORS` and `BANDS` at the top of `risk.js`. Update this file and the tests at the same time.
