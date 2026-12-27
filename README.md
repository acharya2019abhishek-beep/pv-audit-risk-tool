# PV Partner Audit Risk Tool

A free browser tool that helps pharmacovigilance (PV) quality teams decide which business partners to audit first.

## What it does

- Rates each partner on eight risk factors
- Gives a score, a risk level and a suggested audit interval
- Escalates serious situations that an average score could hide
- Exports the ranked list as a CSV file

Entries stay in your browser. Nothing is sent to a server.

## How to use it

Download the files, keep them in one folder and open `index.html`. No installation is needed.

## Limits

This is an early version. The weights and intervals are illustrative and not validated. Before any GxP use, assess the tool under your own procedures. It supports professional judgement and does not replace it. See [METHOD.md](METHOD.md).

## Feedback and contributions

Comments from PV, QA and audit professionals are welcome. Open an issue and tell us:

- which factor, weight or rule you would change
- why, with a public reference if you have one

Do not post confidential company, partner or patient information.

For code changes, run `node --test` before opening a pull request.

## How it was made

The first version was written with the help of Claude, an AI assistant.

## Licence

MIT. See [LICENSE](LICENSE).
