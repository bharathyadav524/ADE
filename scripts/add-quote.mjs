// Adds a quote from a GitHub Issue (Daily Quote form) to content/quotes.json.
// Used by .github/workflows/daily-quote.yml. Reads the issue body from the ISSUE_BODY env variable.
import fs from 'node:fs';

const body = process.env.ISSUE_BODY_FILE ? fs.readFileSync(process.env.ISSUE_BODY_FILE, 'utf8') : (process.env.ISSUE_BODY || '');
const section = (label) => {
  const m = body.match(new RegExp(`###\\s*${label}[^\\n]*\\n+([\\s\\S]*?)(?=\\n###|$)`, 'i'));
  const v = (m ? m[1] : '').trim();
  return v === '_No response_' ? '' : v;
};
const text = section('Quote').replace(/\r\n/g, '\n').trim();
const author = section('Author') || 'ADE';
const indiaToday = new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
let date = section('Date') || indiaToday;

if (!text) { console.error('No quote text found in the issue.'); process.exit(1); }
if (text.length > 400) { console.error('Quote is longer than 400 characters.'); process.exit(1); }
if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { console.error(`Date "${date}" must look like 2026-12-25.`); process.exit(1); }

const file = 'content/quotes.json';
const quotes = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : [];
const existing = quotes.findIndex((q) => q.date === date);
if (existing >= 0) quotes[existing] = { date, text, author }; // same date: replace
else quotes.push({ date, text, author });
quotes.sort((a, b) => a.date.localeCompare(b.date));
fs.writeFileSync(file, JSON.stringify(quotes, null, 2) + '\n');
fs.appendFileSync(process.env.GITHUB_OUTPUT || '/dev/null', `date=${date}\n`);
console.log(`Saved quote for ${date}: ${text}`);
