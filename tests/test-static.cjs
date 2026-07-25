'use strict';
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const jsFiles = fs.readdirSync(root).filter(name => name.endsWith('.js'));
const missing = [];
for (const match of html.matchAll(/<(?:script|link)[^>]+(?:src|href)=["']([^"']+)["']/g)) {
  const ref = match[1];
  if (/^(https?:|data:|#)/.test(ref)) continue;
  const clean = ref.replace(/^\.\//, '').split('?')[0];
  if (!fs.existsSync(path.join(root, clean))) missing.push(clean);
}
const forbidden = ['ai-config.js', 'oracle-ai.js', 'ai-gateway', 'OPENAI_API_KEY', 'OpenAI Responses'];
const forbiddenHits = forbidden.filter(term => html.includes(term) || sw.includes(term));
const tarotSource = fs.readFileSync(path.join(root, 'tarot-data.js'), 'utf8');
const tarotIds = [...tarotSource.matchAll(/"id":"([^"]+)"/g)].map(match => match[1]);
const uniqueTarot = new Set(tarotIds.filter(id => id.startsWith('major-') || /^(wands|cups|swords|pentacles)-/.test(id)));
const oracleData = fs.readFileSync(path.join(root, 'oracle-data.js'), 'utf8');
const result = {
  javascriptFiles: jsFiles.length,
  missingReferencedFiles: missing,
  forbiddenFrontendReferences: forbiddenHits,
  tarotUniqueCards: uniqueTarot.size,
  hasInternalQuestionData: /window\.LW_ORACLE_DATA/.test(oracleData),
  hasLocalQuestionEngine: /window\.LW_ASK/.test(fs.readFileSync(path.join(root, 'oracle.js'), 'utf8')),
  cacheName: (sw.match(/const CACHE = '([^']+)'/) || [])[1] || null
};
console.log(JSON.stringify(result, null, 2));
if (missing.length || forbiddenHits.length || uniqueTarot.size !== 78 || !result.hasInternalQuestionData || !result.hasLocalQuestionEngine) process.exit(1);
