'use strict';
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = path.resolve(__dirname, '..');
const store = new Map();

global.window = global;
global.document = { readyState: 'complete', querySelector: () => null, querySelectorAll: () => [], addEventListener: () => {} };
global.localStorage = { getItem: key => store.has(key) ? store.get(key) : null, setItem: (key, value) => store.set(key, String(value)), removeItem: key => store.delete(key) };
Object.defineProperty(global, 'navigator', { value: {}, configurable: true });
global.confirm = () => true;

for (const file of ['data.js', 'insights.js', 'destiny-engine.js', 'tarot-data.js', 'oracle-data.js', 'oracle.js']) {
  vm.runInThisContext(fs.readFileSync(path.join(root, file), 'utf8'), { filename: file });
}

store.set('linhwinx-profile-v3', JSON.stringify({
  name: 'Nguyễn Minh Anh', date: '1995-08-12', time: '08:30', timeUnknown: false,
  city: 'Hà Nội', lat: 21.0285, lon: 105.8542, timezone: 7
}));

const promptRows = Object.entries(LW_ORACLE_DATA.categories).flatMap(([category, data]) =>
  (data.prompts || []).map(question => ({ category, question }))
);
const variants = [
  ['marriage', 'Bao giờ tôi nên lấy chồng?'],
  ['marriage', 'Năm nào lấy vợ thì thuận lợi hơn?'],
  ['career', 'Công danh của tôi ba năm tới thế nào?'],
  ['career', 'Tôi nên theo chuyên môn hay làm quản lý?'],
  ['changeWork', 'Tôi có nên nghỉ việc trong năm nay không?'],
  ['startup', 'Bao giờ tôi nên mở cửa hàng?'],
  ['money', 'Năm nào tôi dễ tích lũy được nhiều hơn?'],
  ['relocation', 'Tôi có hợp đi làm xa nhà không?'],
  ['study', 'Tôi nên học thêm gì để đổi nghề?'],
  ['love', 'Tình duyên của tôi ba năm tới thế nào?'],
  ['family', 'Khi nào phù hợp để ổn định nhà cửa?'],
  ['wellbeing', 'Tháng nào tôi nên giảm tải công việc?'],
  ['personality', 'Tôi là người như thế nào khi chịu áp lực?'],
  ['numerology', 'Con số chủ đạo của tôi là gì?'],
  ['tarot', 'Lá The Sun nói gì về tình cảm?'],
  ['astrology', 'Không biết giờ sinh thì xem bản đồ sao được không?'],
  ['face', 'Ảnh khuôn mặt của tôi có được gửi lên mạng không?'],
  ['app', 'Làm sao sửa ngày sinh đã nhập sai?']
].map(([category, question]) => ({ category, question }));

const all = [...promptRows, ...variants];
const failures = [];
const intentCounts = {};
for (const row of all) {
  const answer = LW_ASK.answerQuestion(row.question);
  intentCounts[answer.intent] = (intentCounts[answer.intent] || 0) + 1;
  const invalid = !answer || typeof answer.text !== 'string' || answer.text.trim().length < 80;
  const outside = /nằm ngoài phạm vi dữ liệu|tôi chưa xác định rõ chủ đề/i.test(answer?.text || '');
  const external = /OpenAI|AI Gateway|gpt-|API key/i.test(answer?.text || '');
  const intentMismatch = answer?.intent !== row.category;
  if (invalid || outside || external || intentMismatch) failures.push({ ...row, answerIntent: answer?.intent, invalid, outside, external, intentMismatch, excerpt: answer?.text?.slice(0, 180) });
}

const outOfScope = LW_ASK.answerQuestion('Thủ đô nước Pháp là gì?');
if (!/nằm ngoài phạm vi dữ liệu/i.test(outOfScope.text)) {
  failures.push({ category: 'out-of-scope', question: 'Thủ đô nước Pháp là gì?', excerpt: outOfScope.text.slice(0, 180) });
}

const result = {
  totalCuratedQuestions: promptRows.length,
  totalVariants: variants.length,
  totalTested: all.length + 1,
  passed: all.length + 1 - failures.length,
  failed: failures.length,
  intentCounts,
  failures
};
console.log(JSON.stringify(result, null, 2));
if (failures.length) process.exit(1);
