import fs from 'node:fs';

const bank = JSON.parse(fs.readFileSync('data/daily-bank.json', 'utf8'));
if (!Array.isArray(bank) || bank.length === 0) {
  throw new Error('Daily knowledge bank is empty or invalid.');
}

const now = new Date();
const date = now.toISOString().slice(0, 10);
const yearStart = new Date(Date.UTC(now.getUTCFullYear(), 0, 1));
const dayOfYear = Math.floor((now - yearStart) / 86400000) + 1;
const item = { date, ...bank[(dayOfYear - 1) % bank.length] };

fs.writeFileSync('data/daily.json', JSON.stringify(item, null, 2) + '\n');
console.log('Daily knowledge updated:', date, item.title);
