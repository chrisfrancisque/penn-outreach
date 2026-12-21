# Penn interview outreach
A draft-only workflow for independent MCIT and MAS-CS interviews. It pairs a local LinkedIn archive filter with a configurable scheduled assistant. No LinkedIn login, scraping, extension or server is needed for the filter.

## Review the queue

Open [the demo](https://chrisfrancisque.github.io/penn-outreach/) or open index.html locally. The demo uses fictional contacts. For sensitive data, use a reviewed offline copy. Download your Outreach tab as CSV and import it. Search, inspect drafts, record decisions and export a new CSV. Changes remain in memory until export. Reconcile decisions with the original sheet by name and source before replacing any values. Never publish the export.

The dashboard expects A through I in this order: Name, Stage, Program, Next action, Source, Last sent, Initial draft, Follow-up, Your decision. If both drafts exist it shows the follow-up. Verify dates, connection acceptance and the latest conversation manually. Approval does not send anything.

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
