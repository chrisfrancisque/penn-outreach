# Penn interview outreach
A draft-only workflow for independent MCIT and MAS-CS interviews. It pairs a local LinkedIn archive filter with a configurable scheduled assistant. No LinkedIn login, scraping, extension or server is needed for the filter.

## Review the queue

Open [the demo](https://chrisfrancisque.github.io/penn-outreach/) or open index.html locally. The demo uses fictional contacts. For sensitive data, use a reviewed offline copy. Download your Outreach tab as CSV and import it. Search, inspect drafts, record decisions and export a new CSV. Changes remain in memory until export. Reconcile decisions with the original sheet by name and source before replacing any values. Never publish the export.

The dashboard expects at least A through I in this order: Name, Stage, Program, Next action, Source, Last sent, Initial draft, Follow-up, Your decision. If both drafts exist it shows the follow-up. Verify dates, connection acceptance and the latest conversation manually. Approval does not send anything.

## Check history on a Mac
1. Download your own data in LinkedIn Settings & Privacy → Data privacy → Get a copy of your data. Request a larger archive if Messages is unavailable separately.
2. Open history.html locally in recent Chrome. Enter your exact LinkedIn name, select the original ZIP or messages.csv, and click Check history. If ZIP reading fails, unzip first.
3. Review the matches. Save filtered CSV exports all matches even when the display is filtered. Import the CSV as a **new tab** named History in your private outreach spreadsheet. Do not replace existing tabs. Close the page to clear memory.

The parser uses outgoing keyword matches, sender aliases and conversation IDs. It excludes recognizable group chats and reports thread counts and dates without message bodies. Some conversations can be missed or misclassified, including changed names, ambiguous groups and messages without program keywords. Check original threads before contact. Treat declines as permanent exclusions. An archive is a snapshot. Log later messages manually.

## Configure a separate cloud task
Make a private tracker tab named Outreach with columns Name, Stage, Program / status, Next action, Source or thread, Last sent, Initial draft, Follow-up, Your decision. Keep completed interview names in Sheet1 column A of a separate private sheet. Substitute the bracketed placeholders in assistant.md privately and configure a scheduled assistant with web, Gmail, Sheets and Calendar access. Example cadence is 9 am and 5 pm local time. Test on synthetic records first. Connector access varies. Review all suggestions and confirm availability before sending. The HTML by itself never runs the cloud task.

## Test and publish
Run `node test.mjs` with Node 22 or newer. Publish only the clean source files in this package. Never commit exports, participant information, actual sheet URLs or credentials.

Independent project. No university affiliation or endorsement is implied.

## Private Google Sheets queue and Gmail drafts

The public demo remains offline-capable. The private version has two components. A spreadsheet-bound Apps Script displays records and writes manual decisions to column I. A separate scheduled assistant checks eligible rows against Gmail, interview exclusions, and contact history and creates unsent drafts. The script has no mail permissions.

1. In your own private Sheet, create Outreach with the nine columns above. Add the fields below. Paste the formula from readiness.txt into N2 and fill down through your working range. Include A:N in sorts.
2. For a fresh installation, open Extensions → Apps Script. Create a script from queue.gs and an HTML file named queue from queue.html. Save and reopen Sheets. Choose Penn Outreach → Open interview queue. Authorize only the expected current-document and UI permissions. Merge with any existing onOpen function before installing.
3. Configure assistant.md privately for discovery and replies. Use draft-worker.md for a separate hourly task with Google Sheets, Gmail and Calendar access. Replace both bracketed URLs privately. A compatible task runner with write permissions is required. Cloning this repository alone does not create tasks or Gmail drafts.
4. Approve only reviewed candidates. Record the verified address and evidence. Mark Cleared only after checking prior messages on every channel. Review Gmail Drafts before manually sending. Record sent status afterward. Revoke obsolete drafts manually in Gmail if circumstances change.

| Column | Meaning |
|---|---|
| J | Verified professional email |
| K | Evidence URL or direct confirmation reference |
| L | Unchecked, Cleared, Prior contact, or Blocked |
| M | Gmail draft ID, reserved for the worker |
| N | Preliminary readiness formula, refreshed by Sheets |

A pending status still requires external checks. Existing contact, ambiguous identity, missing evidence and unresolved checks stop drafting. The task is prompt-driven and may require approval depending on connector permissions. It does not guarantee exactly-once delivery. Never put live sheet URLs, email addresses, exports or credentials into public commits. The public CSV demo previews readiness locally. Its export contains static values. Never replace live formulas with exported values.
