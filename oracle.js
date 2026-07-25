(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const DATA = window.LW_DATA || {};
  const INSIGHTS = window.LW_INSIGHTS || {};
  const ORACLE = window.LW_ORACLE_DATA || {};
  const PROFILE_KEY = 'linhwinx-profile-v3';
  const HISTORY_KEY = 'linhwinx-ask-history-v70';
  const MAX_HISTORY = 50;
  const MAX_QUESTION_LENGTH = 1200;
  const CURRENT_YEAR = new Date().getFullYear();
  const CURRENT_MONTH = new Date().getMonth() + 1;

  let history = loadJson(HISTORY_KEY, []);
  let pending = false;

  const routeLabels = {
    home: 'Trang chủ', birth: 'Hồ sơ cuộc đời', numerology: 'Thần số học',
    tarot: 'Tarot 78 lá', face: 'Nhân tướng học', chart: 'Bản đồ sao', ask: 'Hỏi LinhWinx'
  };

  function safeStorageGet(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function safeStorageSet(key, value) {
    try { localStorage.setItem(key, value); return true; } catch { return false; }
  }

  function loadJson(key, fallback) {
    try { return JSON.parse(safeStorageGet(key) || '') ?? fallback; } catch { return fallback; }
  }

  function saveHistory() {
    history = history.slice(-MAX_HISTORY);
    safeStorageSet(HISTORY_KEY, JSON.stringify(history));
  }

  function normalize(value) {
    return String(value || '')
      .replace(/Đ/g, 'D').replace(/đ/g, 'd')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/[^a-z0-9\s/\-]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]);
  }

  function formatInline(value) {
    return value
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`(.+?)`/g, '<code>$1</code>');
  }

  function renderText(value) {
    const safe = escapeHtml(value).replace(/\r/g, '');
    const lines = safe.split('\n');
    let html = '';
    let listType = null;
    for (const raw of lines) {
      const line = raw.trim();
      if (!line) {
        if (listType) { html += `</${listType}>`; listType = null; }
        continue;
      }
      if (/^###\s+/.test(line)) {
        if (listType) { html += `</${listType}>`; listType = null; }
        html += `<h4>${formatInline(line.replace(/^###\s+/, ''))}</h4>`;
      } else if (/^##\s+/.test(line) || /^#\s+/.test(line)) {
        if (listType) { html += `</${listType}>`; listType = null; }
        html += `<h3>${formatInline(line.replace(/^#{1,2}\s+/, ''))}</h3>`;
      } else if (/^[-•]\s+/.test(line)) {
        if (listType !== 'ul') { if (listType) html += `</${listType}>`; html += '<ul>'; listType = 'ul'; }
        html += `<li>${formatInline(line.replace(/^[-•]\s+/, ''))}</li>`;
      } else if (/^\d+\.\s+/.test(line)) {
        if (listType !== 'ol') { if (listType) html += `</${listType}>`; html += '<ol>'; listType = 'ol'; }
        html += `<li>${formatInline(line.replace(/^\d+\.\s+/, ''))}</li>`;
      } else if (/^>\s+/.test(line)) {
        if (listType) { html += `</${listType}>`; listType = null; }
        html += `<blockquote>${formatInline(line.replace(/^>\s+/, ''))}</blockquote>`;
      } else {
        if (listType) { html += `</${listType}>`; listType = null; }
        html += `<p>${formatInline(line)}</p>`;
      }
    }
    if (listType) html += `</${listType}>`;
    return html;
  }

  function getProfile() {
    return loadJson(PROFILE_KEY, {});
  }

  function parseDateParts(dateValue) {
    const [year, month, day] = String(dateValue || '').split('-').map(Number);
    return { year, month, day };
  }

  function validDateValue(value) {
    const { year, month, day } = parseDateParts(value);
    if (!year || !month || !day) return false;
    const date = new Date(Date.UTC(year, month - 1, day));
    return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
  }

  function reduceNumber(value, keepMasters = true) {
    let number = Math.abs(Number(value)) || 0;
    while (number > 9 && !(keepMasters && [11, 22, 33].includes(number))) {
      number = String(number).split('').reduce((sum, digit) => sum + Number(digit), 0);
    }
    return number;
  }

  function normalizeName(name) {
    return String(name || '').replace(/Đ/g, 'D').replace(/đ/g, 'd')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toUpperCase().replace(/[^A-Z ]/g, '').replace(/\s+/g, ' ').trim();
  }

  function letterValue(char) {
    return ((char.charCodeAt(0) - 65) % 9) + 1;
  }

  function calculatePinnacles(dateValue, lifePath) {
    const { month, day, year } = parseDateParts(dateValue);
    const m = reduceNumber(month, true);
    const d = reduceNumber(day, true);
    const y = reduceNumber(String(year).split('').reduce((sum, digit) => sum + Number(digit), 0), true);
    const numbers = [reduceNumber(m + d, true), reduceNumber(d + y, true), 0, reduceNumber(m + y, true)];
    numbers[2] = reduceNumber(numbers[0] + numbers[1], true);
    const firstEnd = 36 - reduceNumber(lifePath, false);
    return [
      { index: 1, number: numbers[0], startAge: 0, endAge: firstEnd },
      { index: 2, number: numbers[1], startAge: firstEnd + 1, endAge: firstEnd + 9 },
      { index: 3, number: numbers[2], startAge: firstEnd + 10, endAge: firstEnd + 18 },
      { index: 4, number: numbers[3], startAge: firstEnd + 19, endAge: null }
    ];
  }

  function calculateChallenges(dateValue, lifePath) {
    const { month, day, year } = parseDateParts(dateValue);
    const m = reduceNumber(month, false);
    const d = reduceNumber(day, false);
    const y = reduceNumber(String(year).split('').reduce((sum, digit) => sum + Number(digit), 0), false);
    const numbers = [Math.abs(m - d), Math.abs(d - y), 0, Math.abs(m - y)].map(value => reduceNumber(value, false));
    numbers[2] = reduceNumber(Math.abs(numbers[0] - numbers[1]), false);
    const firstEnd = 36 - reduceNumber(lifePath, false);
    return [
      { index: 1, number: numbers[0], startAge: 0, endAge: firstEnd },
      { index: 2, number: numbers[1], startAge: firstEnd + 1, endAge: firstEnd + 9 },
      { index: 3, number: numbers[2], startAge: 0, endAge: null, main: true },
      { index: 4, number: numbers[3], startAge: firstEnd + 19, endAge: null }
    ];
  }

  function calculateNumerology(name, dateValue) {
    const { year, month, day } = parseDateParts(dateValue);
    const reducedMonth = reduceNumber(month, true);
    const reducedDay = reduceNumber(day, true);
    const reducedYear = reduceNumber(String(year).split('').reduce((sum, digit) => sum + Number(digit), 0), true);
    const lifePath = reduceNumber(reducedMonth + reducedDay + reducedYear, true);
    const birthday = reduceNumber(day, true);
    const attitude = reduceNumber(month + day, true);
    const normalizedWithSpaces = normalizeName(name || 'A');
    const normalized = normalizedWithSpaces.replace(/\s/g, '') || 'A';
    const vowels = new Set(['A', 'E', 'I', 'O', 'U', 'Y']);
    const expression = reduceNumber([...normalized].reduce((sum, char) => sum + letterValue(char), 0), true);
    const soul = reduceNumber([...normalized].filter(char => vowels.has(char)).reduce((sum, char) => sum + letterValue(char), 0), true);
    const personality = reduceNumber([...normalized].filter(char => !vowels.has(char)).reduce((sum, char) => sum + letterValue(char), 0), true);
    const maturity = reduceNumber(lifePath + expression, true);
    const initials = normalizedWithSpaces.split(' ').filter(Boolean).map(part => part[0]);
    const balance = reduceNumber(initials.reduce((sum, char) => sum + letterValue(char), 0), false);
    return {
      lifePath, birthday, attitude, expression, soul, personality, maturity, balance,
      pinnacles: calculatePinnacles(dateValue, lifePath), challenges: calculateChallenges(dateValue, lifePath)
    };
  }

  function calculateExtendedNumerology(name, dateValue, base) {
    const normalized = normalizeName(name || 'A').replace(/\s/g, '') || 'A';
    const values = [...normalized].map(letterValue);
    const counts = Object.fromEntries(Array.from({ length: 9 }, (_, index) => [index + 1, values.filter(value => value === index + 1).length]));
    const maxCount = Math.max(...Object.values(counts), 0);
    const hiddenPassions = Object.entries(counts).filter(([, count]) => count === maxCount && count > 0).map(([number]) => Number(number));
    const karmicLessons = Object.entries(counts).filter(([, count]) => count === 0).map(([number]) => Number(number));
    const { month, day, year } = parseDateParts(dateValue);
    const firstEnd = base.pinnacles[0].endAge;
    const secondEnd = firstEnd + 27;
    return {
      hiddenPassions,
      karmicLessons,
      periods: [
        { index: 1, number: reduceNumber(month, true), startAge: 0, endAge: firstEnd, label: 'Giai đoạn hình thành' },
        { index: 2, number: reduceNumber(day, true), startAge: firstEnd + 1, endAge: secondEnd, label: 'Giai đoạn tạo dựng' },
        { index: 3, number: reduceNumber(String(year).split('').reduce((sum, digit) => sum + Number(digit), 0), true), startAge: secondEnd + 1, endAge: null, label: 'Giai đoạn kết tinh' }
      ]
    };
  }

  function personalYear(dateValue, year) {
    const { month, day } = parseDateParts(dateValue);
    const universal = String(year).split('').reduce((sum, digit) => sum + Number(digit), 0);
    return reduceNumber(month + day + universal, false);
  }

  function getZodiac(dateValue) {
    if (!validDateValue(dateValue) || !Array.isArray(DATA.zodiacSigns)) return null;
    const { month, day } = parseDateParts(dateValue);
    return DATA.zodiacSigns.find(sign => {
      const [startMonth, startDay] = sign.start;
      const [endMonth, endDay] = sign.end;
      if (startMonth > endMonth) return (month === startMonth && day >= startDay) || (month === endMonth && day <= endDay);
      return (month === startMonth && day >= startDay) || (month === endMonth && day <= endDay) || (month > startMonth && month < endMonth);
    }) || null;
  }

  function ageInYear(dateValue, year) {
    const { year: birthYear } = parseDateParts(dateValue);
    return Math.max(0, year - birthYear);
  }

  function profileContext(profile = getProfile()) {
    if (!profile?.date || !validDateValue(profile.date)) return null;
    const name = profile.name || 'Bạn';
    const num = calculateNumerology(name, profile.date);
    const extended = calculateExtendedNumerology(name, profile.date, num);
    const sign = getZodiac(profile.date);
    const numberProfile = DATA.numberProfiles?.[num.lifePath] || DATA.numberProfiles?.[reduceNumber(num.lifePath, false)] || {};
    const report = window.LW_DESTINY?.buildReport ? window.LW_DESTINY.buildReport({
      name, dateValue: profile.date, forecastYear: CURRENT_YEAR, currentYear: CURRENT_YEAR,
      num, extended, sign, natal: null, getPlanetLongitudes: null
    }) : null;
    return { profile, name, date: profile.date, num, extended, sign, numberProfile, report };
  }

  function extractDates(question) {
    const values = [];
    const source = String(question || '');
    for (const match of source.matchAll(/\b(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})\b/g)) {
      const day = Number(match[1]); const month = Number(match[2]); const year = Number(match[3]);
      const value = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      if (validDateValue(value)) values.push(value);
    }
    for (const match of source.matchAll(/\b(20\d{2}|19\d{2})-(\d{1,2})-(\d{1,2})\b/g)) {
      const value = `${match[1]}-${String(Number(match[2])).padStart(2, '0')}-${String(Number(match[3])).padStart(2, '0')}`;
      if (validDateValue(value)) values.push(value);
    }
    return [...new Set(values)];
  }

  function extractYears(question) {
    const text = normalize(question);
    const values = [...String(question).matchAll(/\b(20\d{2})\b/g)].map(match => Number(match[1])).filter(year => year >= 2000 && year <= 2100);
    if (text.includes('nam nay')) values.push(CURRENT_YEAR);
    if (text.includes('nam sau')) values.push(CURRENT_YEAR + 1);
    if (text.includes('nam truoc')) values.push(CURRENT_YEAR - 1);
    return [...new Set(values)];
  }

  function extractHorizon(question) {
    const text = normalize(question);
    const match = text.match(/(?:trong\s+)?(\d{1,2})\s*nam\s*(?:toi|sap toi|tiep theo)/);
    if (match) return Math.min(30, Math.max(1, Number(match[1])));
    if (/10 nam|muoi nam/.test(text)) return 10;
    if (/5 nam|nam nam/.test(text)) return 5;
    if (/3 nam|ba nam/.test(text)) return 3;
    return 8;
  }

  function extractMonth(question) {
    const text = normalize(question);
    const numeric = text.match(/thang\s*(1[0-2]|[1-9])\b/);
    if (numeric) return Number(numeric[1]);
    const names = ['mot', 'hai', 'ba', 'tu', 'nam', 'sau', 'bay', 'tam', 'chin', 'muoi', 'muoi mot', 'muoi hai'];
    for (let index = names.length - 1; index >= 0; index -= 1) {
      if (text.includes(`thang ${names[index]}`)) return index + 1;
    }
    if (text.includes('thang nay')) return CURRENT_MONTH;
    return null;
  }

  function previousIntent() {
    const recent = [...history].reverse().find(item => item.role === 'assistant' && item.intent);
    return recent?.intent || null;
  }

  function classifyQuestion(question) {
    const text = normalize(question);
    const stopWords = new Set(['toi', 'ban', 'cua', 'la', 'co', 'khong', 'nen', 'the', 'nao', 'gi', 'lam', 'sao', 'va', 'hay', 'mot', 'nhung', 'duoc', 'trong', 've', 'cho', 'khi', 'thi', 'nay', 'do', 'ra', 'nam', 'thang', 'tuan', 'ngay', 'toi', 'ba', 'bon', 'nam', 'sau', 'muoi']);
    const tokens = new Set(text.split(/\s+/).filter(token => token.length > 1 && !stopWords.has(token)));
    for (const [key, category] of Object.entries(ORACLE.categories || {})) {
      if ((category.prompts || []).some(prompt => normalize(prompt) === text)) {
        return [{ key, score: 100, category }];
      }
    }
    const scores = [];
    for (const [key, category] of Object.entries(ORACLE.categories || {})) {
      let score = 0;
      const label = normalize(category.label || '');
      if (label && text.includes(label)) score += 8;
      for (const keyword of category.keywords || []) {
        const normalizedKeyword = normalize(keyword);
        if (!normalizedKeyword) continue;
        if (text === normalizedKeyword) score += 12;
        else if (text.includes(normalizedKeyword)) score += normalizedKeyword.includes(' ') ? 12 : 3;
      }
      for (const prompt of category.prompts || []) {
        const normalizedPrompt = normalize(prompt);
        if (text === normalizedPrompt) { score += 30; continue; }
        const promptTokens = new Set(normalizedPrompt.split(/\s+/).filter(token => token.length > 1 && !stopWords.has(token)));
        const overlap = [...tokens].filter(token => promptTokens.has(token)).length;
        if (overlap >= 2) score += overlap * 1.8;
      }
      if (score > 0) scores.push({ key, score, category });
    }
    scores.sort((a, b) => b.score - a.score);
    if (!scores.length && /nam nao|thoi diem|giai doan|tot nhat|thuan loi|can tranh|can than trong|bao gio|tuong lai|sap toi/.test(text)) {
      const remembered = previousIntent();
      if (remembered && ORACLE.categories?.[remembered]) return [{ key: remembered, score: 5, category: ORACLE.categories[remembered] }];
      return [{ key: 'overview', score: 2, category: ORACLE.categories?.overview }];
    }
    if (!scores.length && /\btoi\b|cua toi|ban than|cuoc song|lam viec|gia dinh|tinh cam|tien bac/.test(text)) {
      return [{ key: 'overview', score: 1, category: ORACLE.categories?.overview }];
    }
    return scores;
  }

  function scoreLabel(score) {
    if (score >= 85) return 'Rất thuận lợi để chủ động';
    if (score >= 75) return 'Khá thuận lợi';
    if (score >= 65) return 'Có thể tiến hành nếu chuẩn bị tốt';
    if (score >= 55) return 'Nên đi từng bước và kiểm tra kỹ';
    return 'Nên thận trọng, chưa phù hợp để vội quyết định';
  }

  function sourceLine(items) {
    return [...new Set(items.filter(Boolean))].join(' · ');
  }

  function requireProfileAnswer(intent = 'overview') {
    const category = ORACLE.categories?.[intent] || ORACLE.categories?.overview || {};
    return {
      intent,
      route: 'birth',
      source: 'Hướng dẫn sử dụng',
      coverage: 55,
      text: `## Cần tạo hồ sơ trước khi trả lời cá nhân hóa\nĐể trả lời về **${category.label || 'cuộc đời'}**, LinhWinx cần ít nhất họ tên và ngày sinh. Giờ sinh và nơi sinh giúp phần bản đồ sao đầy đủ hơn.\n\n1. Mở **Hồ sơ cuộc đời**.\n2. Nhập họ tên, ngày sinh, giờ sinh và nơi sinh.\n3. Bấm **Xem hồ sơ cuộc đời**.\n4. Quay lại mục **Hỏi LinhWinx** và đặt lại câu hỏi.\n\n> LinhWinx chỉ dùng dữ liệu đã lưu trên thiết bị, không gửi câu hỏi hoặc hồ sơ đến dịch vụ AI bên ngoài.`
    };
  }

  function yearRowsFor(ctx, domainKey, question) {
    const report = ctx.report;
    if (!report?.rows?.length) return [];
    const requestedYears = extractYears(question);
    const horizon = extractHorizon(question);
    const allowed = requestedYears.length
      ? report.rows.filter(row => requestedYears.includes(row.year))
      : report.rows.filter(row => row.year >= CURRENT_YEAR && row.year < CURRENT_YEAR + horizon);
    return allowed.map(row => ({ ...row, item: row.domains?.[domainKey] })).filter(row => row.item);
  }

  function buildDomainYearAnswer(question, intent, ctx) {
    const category = ORACLE.categories[intent];
    const domainKey = category.domain;
    const rows = yearRowsFor(ctx, domainKey, question);
    if (!rows.length) {
      const years = extractYears(question);
      return {
        intent, route: 'birth', source: 'Lịch vận trình LinhWinx', coverage: 65,
        text: `## Chưa có năm phù hợp trong phạm vi dữ liệu\n${years.length ? `Năm ${years.join(', ')} nằm ngoài khoảng lịch hiện có của ứng dụng.` : 'Ứng dụng chưa dựng được lịch năm cho câu hỏi này.'} Hãy mở **Hồ sơ cuộc đời** và tạo lại báo cáo để cập nhật dữ liệu.`
      };
    }
    const sorted = [...rows].sort((a, b) => b.item.score - a.item.score || a.year - b.year);
    const best = sorted.slice(0, Math.min(3, sorted.length));
    const cautious = [...rows].sort((a, b) => a.item.score - b.item.score || a.year - b.year).slice(0, Math.min(2, rows.length));
    const explicit = extractYears(question).length > 0;
    const guide = ORACLE.practicalGuides?.[domainKey] || ORACLE.practicalGuides?.[intent];
    const bestText = best.map(row => `- **${row.year} (${row.age} tuổi) · ${row.item.score}/100:** ${scoreLabel(row.item.score)}. ${row.item.summary}`).join('\n');
    const cautionText = cautious.map(row => `- **${row.year} (${row.age} tuổi) · ${row.item.score}/100:** ${row.item.caution}`).join('\n');
    const prepare = (guide?.prepare || []).map(item => `- ${item}`).join('\n');
    const avoid = (guide?.avoid || []).map(item => `- ${item}`).join('\n');
    const requestedLabel = explicit ? 'Năm bạn yêu cầu' : `${extractHorizon(question)} năm tới`;
    return {
      intent, route: 'birth', source: sourceLine(['Hồ sơ ngày sinh', 'Năm cá nhân', 'Đỉnh cao', 'Thử thách', 'Chu kỳ giai đoạn']), coverage: 92,
      text: `## ${category.icon} ${category.label} — ${requestedLabel}\n**Kết luận ngắn:** ${best[0].year} là năm có điểm cao nhất trong phạm vi đang xét đối với ${category.label.toLowerCase()}. Điểm cao chỉ cho biết thời điểm thuận lợi hơn để chuẩn bị và hành động; không bảo đảm sự kiện chắc chắn xảy ra.\n\n### Những năm thuận lợi hơn\n${bestText}\n\n### Những năm cần chuẩn bị kỹ hơn\n${cautionText}\n\n### Việc nên chuẩn bị\n${prepare || '- Xác định mục tiêu, nguồn lực và tiêu chí ra quyết định.'}\n\n### Điều không nên làm\n${avoid || '- Không quyết định chỉ dựa trên kết quả bói toán.'}\n\n### Căn cứ đã dùng\n- Số Đường đời ${ctx.num.lifePath} — ${ctx.numberProfile.title || 'hồ sơ số học'}.\n- Chu kỳ Năm cá nhân của từng năm.\n- Đỉnh cao, Thử thách và giai đoạn dài hạn đang diễn ra.\n\n> Hãy đối chiếu với hoàn cảnh thực tế, người liên quan, tài chính, pháp lý và sức khỏe trước quyết định quan trọng.`
    };
  }

  function buildMonthAnswer(question, intent, ctx) {
    const category = ORACLE.categories[intent];
    const domainKey = category.domain;
    const year = extractYears(question)[0] || CURRENT_YEAR;
    const report = ctx.report;
    if (!report?.months || report.months.year !== year) {
      const yearNumber = personalYear(ctx.date, year);
      const profile = DATA.personalYearProfiles?.[yearNumber] || {};
      return {
        intent, route: 'birth', source: 'Năm cá nhân LinhWinx', coverage: 70,
        text: `## ${category.label} trong năm ${year}\nNăm ${year} của bạn là **Năm cá nhân ${yearNumber} — ${profile.title || 'chu kỳ cá nhân'}**. ${profile.summary || ''}\n\nĐể xem điểm từng tháng của năm ${year}, hãy mở **Hồ sơ cuộc đời**, chọn năm ${year} rồi tạo lại báo cáo.\n\n> Không nên chọn một ngày hoặc tháng quan trọng chỉ dựa vào bói toán; cần kiểm tra lịch trình, người liên quan và điều kiện thực tế.`
      };
    }
    const cells = report.months.months.map(month => ({ month: month.month, personalMonth: month.personalMonth, item: month.domains?.[domainKey] })).filter(row => row.item);
    const requestedMonth = extractMonth(question);
    if (requestedMonth) {
      const row = cells.find(item => item.month === requestedMonth);
      return {
        intent, route: 'birth', source: 'Năm cá nhân + Tháng cá nhân', coverage: 88,
        text: `## Tháng ${requestedMonth}/${year} — ${category.label}\n- **Điểm tham khảo:** ${row.item.score}/100 — ${scoreLabel(row.item.score)}.\n- **Tháng cá nhân:** ${row.personalMonth}.\n- **Gợi ý:** ${row.item.action}\n\n### Cách sử dụng kết quả\nDùng tháng này để sắp xếp mức độ ưu tiên và chuẩn bị. Không coi điểm số là bảo đảm rằng sự kiện sẽ thành công hoặc thất bại.`
      };
    }
    const top = [...cells].sort((a, b) => b.item.score - a.item.score).slice(0, 3);
    const low = [...cells].sort((a, b) => a.item.score - b.item.score).slice(0, 3);
    return {
      intent, route: 'birth', source: 'Năm cá nhân + Tháng cá nhân', coverage: 90,
      text: `## Các tháng đáng chú ý về ${category.label.toLowerCase()} trong năm ${year}\n### Tháng thuận lợi hơn\n${top.map(row => `- **Tháng ${row.month} · ${row.item.score}/100:** ${row.item.action}`).join('\n')}\n\n### Tháng nên thận trọng hơn\n${low.map(row => `- **Tháng ${row.month} · ${row.item.score}/100:** ${row.item.action}`).join('\n')}\n\n> Điểm tháng giúp lập kế hoạch, không thay thế đánh giá rủi ro và dữ kiện thực tế.`
    };
  }

  function buildOverviewAnswer(question, ctx) {
    const report = ctx.report;
    if (!report) return requireProfileAnswer('overview');
    const currentRow = report.rows.find(row => row.year === CURRENT_YEAR) || report.rows[0];
    const strengths = Object.entries(currentRow.domains || {}).sort((a, b) => b[1].score - a[1].score).slice(0, 3);
    const cautions = Object.entries(currentRow.domains || {}).sort((a, b) => a[1].score - b[1].score).slice(0, 2);
    const nextYears = report.rows.filter(row => row.year >= CURRENT_YEAR).slice(0, extractHorizon(question));
    const turning = nextYears.map(row => {
      const best = Object.entries(row.domains || {}).sort((a, b) => b[1].score - a[1].score)[0];
      return { year: row.year, age: row.age, key: best?.[0], item: best?.[1] };
    }).filter(item => item.item).sort((a, b) => b.item.score - a.item.score).slice(0, 5);
    return {
      intent: 'overview', route: 'birth', source: sourceLine(['Hồ sơ ngày sinh', 'Thần số học', 'Lịch vận trình']), coverage: 94,
      text: `## Tổng quan dành cho ${ctx.name}\n**Hồ sơ chính:** Số Đường đời **${ctx.num.lifePath} — ${ctx.numberProfile.title || ''}**, cung **${ctx.sign?.name || 'chưa xác định'}**. ${ctx.numberProfile.core || ''}\n\n### Trọng tâm năm ${CURRENT_YEAR}\n${strengths.map(([key, item]) => `- **${report.domains[key].name} · ${item.score}/100:** ${item.summary}`).join('\n')}\n\n### Điều cần giữ cân bằng\n${cautions.map(([key, item]) => `- **${report.domains[key].name} · ${item.score}/100:** ${item.caution}`).join('\n')}\n\n### Năm có khả năng tạo thay đổi đáng chú ý\n${turning.map(row => `- **${row.year} (${row.age} tuổi):** ${report.domains[row.key].name} — ${row.item.summary}`).join('\n')}\n\n### Cách đọc đúng\nCác năm trên là thời điểm có chủ đề nổi bật hơn trong mô hình của ứng dụng. Chúng không khẳng định chắc chắn bạn sẽ cưới, giàu, chuyển việc hoặc gặp biến cố. Kết quả có giá trị nhất khi được dùng để chuẩn bị kế hoạch và đặt câu hỏi thực tế.`
    };
  }

  function buildCareerFitAnswer(ctx) {
    if (!ctx) return requireProfileAnswer('career');
    const work = ctx.report?.workProfile;
    const number = ctx.numberProfile;
    const sign = ctx.sign;
    return {
      intent: 'career', route: 'birth', source: 'Hồ sơ nghề nghiệp LinhWinx', coverage: 91,
      text: `## Định hướng nghề nghiệp phù hợp\n### Thế mạnh chính\n- **Số Đường đời ${ctx.num.lifePath}:** ${number.career || number.core || ''}\n- **Cung ${sign?.name || 'chưa xác định'}:** ${sign?.career || ''}\n- **Năng lực nên phát huy:** ${(work?.traits || []).join(', ') || 'khả năng chuyên môn, giao tiếp và tổ chức công việc'}.\n\n### Môi trường nên ưu tiên\n- ${work?.organization || 'Nơi có trách nhiệm rõ, phản hồi minh bạch và cơ hội học hỏi.'}\n- Nhịp làm việc phù hợp: ${work?.pace || 'có mục tiêu và tiêu chí kết quả rõ'}.\n- Môi trường gợi ý: ${work?.setting || 'tùy theo năng lực và kinh nghiệm thực tế'}.\n\n### Về việc làm gần hay đi xa\n${work?.location || 'Nên so sánh cơ hội nghề nghiệp, chi phí sống và mạng lưới hỗ trợ trước khi quyết định.'}\n\n### Các năm nên chú ý\n- Phát triển nghề nghiệp: ${(work?.careerYears || []).join(', ') || 'chưa đủ dữ liệu'}.\n- Thử dự án riêng: ${(work?.startupYears || []).join(', ') || 'chưa đủ dữ liệu'}.\n- Cân nhắc đi xa: ${(work?.relocationYears || []).join(', ') || 'chưa đủ dữ liệu'}.\n\n> Đây là gợi ý định hướng. Lựa chọn nghề cần dựa thêm vào năng lực, sở thích, kinh nghiệm, thu nhập và nhu cầu thị trường.`
    };
  }

  function buildPersonalityAnswer(ctx) {
    if (!ctx) return requireProfileAnswer('personality');
    const deep = INSIGHTS.numberDeep?.[ctx.num.lifePath] || INSIGHTS.numberDeep?.[reduceNumber(ctx.num.lifePath, false)] || {};
    return {
      intent: 'personality', route: 'numerology', source: 'Thần số học + cung hoàng đạo', coverage: 88,
      text: `## Điểm mạnh và điều cần rèn luyện\n### Điểm mạnh\n- ${ctx.numberProfile.core || ''}\n- ${deep.gift || ctx.numberProfile.career || ''}\n- Cung ${ctx.sign?.name || ''}: ${ctx.sign?.core || ''}\n\n### Khi chịu áp lực\n- ${deep.shadow || ctx.numberProfile.shadow || 'Dễ phản ứng theo thói quen cũ khi chưa có đủ thời gian suy nghĩ.'}\n- ${ctx.sign?.shadow || ''}\n\n### Cách phát triển\n- ${ctx.numberProfile.advice || 'Chọn một mục tiêu rõ và duy trì thói quen phù hợp.'}\n- Dùng điểm mạnh trong việc cụ thể, có tiêu chí kết quả và phản hồi từ người khác.\n- Không coi bất kỳ mô tả nào là tính cách cố định; con người thay đổi theo trải nghiệm và lựa chọn.`
    };
  }

  function formatDateVi(value) {
    if (!validDateValue(value)) return value;
    const { year, month, day } = parseDateParts(value);
    return `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}`;
  }

  function compatibilityLevel(a, b) {
    const aa = reduceNumber(a, false); const bb = reduceNumber(b, false);
    const rules = ORACLE.numberCompatibility?.[aa] || {};
    if ((rules.easy || []).includes(bb)) return { label: 'Dễ phối hợp', score: 82, note: 'Hai người có một số cách phản ứng hỗ trợ nhau tương đối tự nhiên.' };
    if ((rules.learning || []).includes(bb)) return { label: 'Cần học cách thích nghi', score: 62, note: 'Sự khác biệt có thể tạo sức hút nhưng cần giao tiếp và phân chia trách nhiệm rõ.' };
    return { label: 'Tương đối cân bằng', score: 72, note: 'Mối quan hệ phụ thuộc nhiều vào giá trị sống, cách giao tiếp và hoàn cảnh thực tế.' };
  }

  function elementCompatibility(a, b) {
    const pair = [a, b].sort().join('-');
    const easy = new Set(['Khí-Lửa', 'Đất-Nước', 'Khí-Khí', 'Lửa-Lửa', 'Đất-Đất', 'Nước-Nước']);
    const tense = new Set(['Đất-Lửa', 'Khí-Nước']);
    if (easy.has(pair)) return 'Hai nguyên tố có xu hướng hỗ trợ cách biểu đạt và nhịp sống của nhau.';
    if (tense.has(pair)) return 'Hai nguyên tố có cách phản ứng khác nhau; cần nói rõ nhu cầu và tránh suy đoán.';
    return 'Hai nguyên tố có thể bổ sung cho nhau nếu thống nhất được tốc độ và cách ra quyết định.';
  }

  function buildCompatibilityAnswer(question, ctx) {
    if (!ctx) return requireProfileAnswer('compatibility');
    const dates = extractDates(question).filter(date => date !== ctx.date);
    if (!dates.length) {
      return {
        intent: 'compatibility', route: 'numerology', source: 'Hướng dẫn tương hợp', coverage: 60,
        text: `## Cần ngày sinh của người thứ hai\nHãy hỏi theo mẫu: **“Tôi và người sinh ngày 18/04/1996 có điểm nào hòa hợp và điểm nào dễ mâu thuẫn?”**\n\nLinhWinx sẽ so sánh Số Đường đời, cung hoàng đạo và cách giao tiếp. Kết quả không thể xác định chắc chắn một người có chung thủy, phù hợp để cưới hoặc mối quan hệ sẽ kéo dài bao lâu.`
      };
    }
    const otherDate = dates[0];
    const otherNum = calculateNumerology('A', otherDate);
    const otherSign = getZodiac(otherDate);
    const level = compatibilityLevel(ctx.num.lifePath, otherNum.lifePath);
    return {
      intent: 'compatibility', route: 'numerology', source: 'Số Đường đời + cung hoàng đạo', coverage: 84,
      text: `## Tương hợp giữa hai người\n- **Bạn:** ${formatDateVi(ctx.date)} · Đường đời ${ctx.num.lifePath} · ${ctx.sign?.name || 'chưa xác định'}.\n- **Người kia:** ${formatDateVi(otherDate)} · Đường đời ${otherNum.lifePath} · ${otherSign?.name || 'chưa xác định'}.\n\n### Kết luận\n**${level.label} — ${level.score}/100.** ${level.note}\n\n### Điểm dễ hòa hợp\n- ${elementCompatibility(ctx.sign?.element, otherSign?.element)}\n- ${ctx.numberProfile.love || 'Cần sự tôn trọng và giao tiếp rõ ràng.'}\n\n### Điểm cần trao đổi sớm\n- Cách sử dụng tiền và phân chia trách nhiệm.\n- Mức độ cần gần gũi và không gian riêng.\n- Kế hoạch công việc, nơi ở và gia đình trong vài năm tới.\n\n> Tương hợp không quyết định chất lượng mối quan hệ. Hành vi thực tế, sự an toàn, tôn trọng và khả năng giải quyết xung đột quan trọng hơn các chỉ số.`
    };
  }

  const tarotAliases = {
    'the fool': 'major-0', 'ke kho': 'major-0', 'the magician': 'major-1', 'nha ao thuat': 'major-1',
    'the high priestess': 'major-2', 'nu tu te': 'major-2', 'the empress': 'major-3', 'nu hoang': 'major-3',
    'the emperor': 'major-4', 'hoang de': 'major-4', 'the hierophant': 'major-5', 'giao hoang': 'major-5',
    'the lovers': 'major-6', 'tinh nhan': 'major-6', 'the chariot': 'major-7', 'chien xa': 'major-7',
    'strength': 'major-8', 'suc manh': 'major-8', 'the hermit': 'major-9', 'an si': 'major-9',
    'wheel of fortune': 'major-10', 'banh xe so phan': 'major-10', 'justice': 'major-11', 'cong ly': 'major-11',
    'the hanged man': 'major-12', 'nguoi treo nguoc': 'major-12', 'death': 'major-13', 'cai chet': 'major-13',
    'temperance': 'major-14', 'tiet che': 'major-14', 'the devil': 'major-15', 'ac quy': 'major-15',
    'the tower': 'major-16', 'toa thap': 'major-16', 'the star': 'major-17', 'ngoi sao': 'major-17',
    'the moon': 'major-18', 'mat trang': 'major-18', 'the sun': 'major-19', 'mat troi': 'major-19',
    'judgement': 'major-20', 'phan xet': 'major-20', 'the world': 'major-21', 'the gioi': 'major-21'
  };

  function findTarotCard(question) {
    const cards = window.LW_TAROT_DATA?.cards || [];
    const text = normalize(question);
    const direct = cards.find(card => text.includes(normalize(card.name)));
    if (direct) return direct;
    const alias = Object.keys(tarotAliases).find(name => text.includes(name));
    return alias ? cards.find(card => card.id === tarotAliases[alias]) : null;
  }

  function buildTarotAnswer(question) {
    const card = findTarotCard(question);
    if (card) {
      return {
        intent: 'tarot', route: 'tarot', source: `Thư viện Tarot 78 lá · ${card.name}`, coverage: 95,
        text: `## ${card.name}\n- **Khi xuôi:** ${card.upright}\n- **Khi ngược:** ${card.reversed}\n- **Tình yêu:** ${card.love}\n- **Sự nghiệp:** ${card.career}\n- **Tài chính:** ${card.money}\n- **Điều cần lưu ý:** ${card.warning}\n- **Gợi ý hành động:** ${card.advice}\n\n> Ý nghĩa của lá cần được đọc cùng câu hỏi và vị trí trong trải bài. Một lá riêng lẻ không đủ để kết luận chắc chắn về tương lai.`
      };
    }
    const text = normalize(question);
    let spread = 'Trải ba lá: Hiện trạng – Trở ngại – Hướng đi.';
    if (/hai lua chon|chon a|chon b|lua chon/.test(text)) spread = 'Trải sáu lá so sánh hai lựa chọn.';
    else if (/hon nhan|tinh yeu|nguoi yeu|quan he/.test(text)) spread = 'Trải năm lá về mối quan hệ.';
    else if (/cong viec|su nghiep|chuyen viec/.test(text)) spread = 'Trải năm lá về sự nghiệp.';
    else if (/tai chinh|tien bac|kinh doanh/.test(text)) spread = 'Trải năm lá về tài chính.';
    else if (/toan canh|chi tiet|nhieu khia canh/.test(text)) spread = 'Trải Móng ngựa bảy lá hoặc Thập Tự Celtic mười lá.';
    return {
      intent: 'tarot', route: 'tarot', source: 'Hướng dẫn Tarot LinhWinx', coverage: 85,
      text: `## Gợi ý dùng Tarot\n**Kiểu trải phù hợp:** ${spread}\n\n### Cách viết câu hỏi rõ\n- Nêu vấn đề cụ thể.\n- Chọn khoảng thời gian, chẳng hạn 3 tháng hoặc 6 tháng.\n- Hỏi điều cần hiểu và việc có thể làm, thay vì chỉ hỏi “có hay không”.\n\n**Mẫu câu hỏi:** “Trong 3 tháng tới, tôi cần hiểu điều gì về công việc hiện tại và nên hành động như thế nào?”\n\n> Tarot giúp xem xét góc nhìn và lựa chọn; không xác nhận chắc chắn phản bội, bệnh tật, mang thai, tai nạn hoặc kết quả pháp lý.`
    };
  }

  function glossaryTitle(key) {
    const map = {
      'duong doi': 'Số Đường đời', 'bieu dat': 'Số Biểu đạt', 'linh hon': 'Số Linh hồn',
      'nhan cach': 'Số Nhân cách', 'nam ca nhan': 'Năm cá nhân', 'thang ca nhan': 'Tháng cá nhân',
      'dinh cao': 'Đỉnh cao', 'thu thach': 'Thử thách', 'cung moc': 'Cung Mọc',
      'nha 7': 'Nhà 7', 'nha 10': 'Nhà 10', 'goc hop': 'Góc hợp', 'la nguoc': 'Lá bài ngược'
    };
    return map[key] || key;
  }

  function buildNumerologyAnswer(question, ctx) {
    const text = normalize(question);
    const glossaryKey = Object.keys(ORACLE.glossary || {}).find(key => text.includes(key));
    const asksPersonalValue = /cua toi|toi la so may|bao nhieu|hien tai cua toi/.test(text);
    if (glossaryKey && (!ctx || (!asksPersonalValue && /la gi|y nghia|nghia la/.test(text)))) {
      return {
        intent: 'numerology', route: 'numerology', source: 'Từ điển thuật ngữ LinhWinx', coverage: 95,
        text: `## ${glossaryTitle(glossaryKey)}\n${ORACLE.glossary[glossaryKey]}\n\n> Đây là khái niệm của thần số học hoặc chiêm tinh truyền thống, không phải kết luận khoa học về tính cách hoặc tương lai.`
      };
    }
    if (!ctx) return requireProfileAnswer('numerology');
    const currentPinnacle = ctx.num.pinnacles.find(item => {
      const age = ageInYear(ctx.date, CURRENT_YEAR);
      return age >= item.startAge && (item.endAge === null || age <= item.endAge);
    }) || ctx.num.pinnacles.at(-1);
    const currentChallenge = ctx.num.challenges.find(item => !item.main && ageInYear(ctx.date, CURRENT_YEAR) >= item.startAge && (item.endAge === null || ageInYear(ctx.date, CURRENT_YEAR) <= item.endAge)) || ctx.num.challenges.at(-1);
    const yearNumber = personalYear(ctx.date, CURRENT_YEAR);
    const yearProfile = DATA.personalYearProfiles?.[yearNumber] || {};
    return {
      intent: 'numerology', route: 'numerology', source: 'Thần số học LinhWinx', coverage: 93,
      text: `## Các chỉ số chính của ${ctx.name}\n- **Đường đời ${ctx.num.lifePath}:** ${ctx.numberProfile.core || ''}\n- **Biểu đạt ${ctx.num.expression}:** ${DATA.numberProfiles?.[ctx.num.expression]?.core || ''}\n- **Linh hồn ${ctx.num.soul}:** ${DATA.numberProfiles?.[ctx.num.soul]?.core || ''}\n- **Nhân cách ${ctx.num.personality}:** ${DATA.numberProfiles?.[ctx.num.personality]?.core || ''}\n- **Đỉnh cao hiện tại ${currentPinnacle.number}:** ${DATA.numberProfiles?.[currentPinnacle.number]?.core || ''}\n- **Thử thách hiện tại ${currentChallenge.number}:** ${DATA.challengeProfiles?.[currentChallenge.number] || ''}\n- **Năm cá nhân ${CURRENT_YEAR}: ${yearNumber} — ${yearProfile.title || ''}:** ${yearProfile.summary || ''}\n\n> Các chỉ số nên được đọc cùng nhau. Không nên lấy một con số để gắn nhãn cố định cho một người.`
    };
  }

  function buildAstrologyAnswer(question, ctx) {
    const text = normalize(question);
    const glossaryKey = Object.keys(ORACLE.glossary || {}).find(key => text.includes(key));
    if (glossaryKey) {
      return {
        intent: 'astrology', route: 'chart', source: 'Từ điển bản đồ sao LinhWinx', coverage: 95,
        text: `## ${glossaryTitle(glossaryKey)}\n${ORACLE.glossary[glossaryKey]}\n\n> Một vị trí đơn lẻ không đủ để kết luận về tình yêu, nghề nghiệp hoặc tính cách. Cần đọc cùng toàn bộ bản đồ sao.`
      };
    }
    if (!ctx) return requireProfileAnswer('astrology');
    return {
      intent: 'astrology', route: 'chart', source: 'Hướng dẫn bản đồ sao', coverage: 78,
      text: `## Bản đồ sao của bạn\nBạn thuộc cung Mặt Trời **${ctx.sign?.name || 'chưa xác định'}**. Để tính Cung Mọc và 12 nhà, LinhWinx cần giờ sinh và nơi sinh tương đối chính xác.\n\n### Các phần nên xem\n- **Mặt Trời:** mục tiêu và cách thể hiện bản thân.\n- **Mặt Trăng:** nhu cầu cảm xúc và phản ứng quen thuộc.\n- **Sao Kim:** cách yêu, giá trị và sở thích.\n- **Sao Hỏa:** động lực và cách hành động.\n- **Nhà 7:** quan hệ và hôn nhân.\n- **Nhà 10:** sự nghiệp và vị thế xã hội.\n\n${ctx.profile.timeUnknown ? '**Lưu ý:** Bạn đã đánh dấu không biết chính xác giờ sinh, vì vậy không nên dựa vào Cung Mọc và 12 nhà.' : 'Giờ sinh đã được lưu; hãy mở mục Bản đồ sao để xem kết quả đầy đủ hơn.'}`
    };
  }

  function buildFaceAnswer() {
    return {
      intent: 'face', route: 'face', source: 'Hướng dẫn Nhân tướng học LinhWinx', coverage: 93,
      text: `## Nhân tướng học trong LinhWinx\n1. Người dùng tải ảnh chính diện, đủ sáng và chỉ có một khuôn mặt.\n2. Công cụ nhận diện điểm mốc để ước tính các đặc điểm hình học như dáng mặt, tỷ lệ trán, mắt, mũi, miệng, hàm và cằm.\n3. Người dùng phải kiểm tra và sửa lại kết quả trước khi luận giải.\n4. Ứng dụng đối chiếu đặc điểm đã xác nhận với kho diễn giải nhân tướng học truyền thống.\n\n### Giới hạn\n- Ảnh không thể chứng minh tính cách, đạo đức, sức khỏe hoặc số phận.\n- Ánh sáng, góc chụp, tóc, kính và biểu cảm có thể làm kết quả nhận diện sai.\n- Không dùng kết quả để đánh giá người khác hoặc đưa ra quyết định quan trọng.`
    };
  }

  function buildAppHelp(question) {
    const text = normalize(question);
    let guidance = 'Dùng **Hồ sơ cuộc đời** để nhập họ tên, ngày sinh, giờ sinh và nơi sinh. Đây là mục tổng hợp đầy đủ nhất.';
    let route = 'birth';
    if (/tarot|la bai|trai bai/.test(text)) { route = 'tarot'; guidance = 'Mở **Tarot 78 lá**, viết câu hỏi rõ vấn đề và khoảng thời gian, sau đó chọn hoặc để chương trình đề xuất kiểu trải bài.'; }
    else if (/khuon mat|guong mat|nhan tuong|tai anh|quet/.test(text)) { route = 'face'; guidance = 'Mở **Nhân tướng học**, tải ảnh chính diện đủ sáng, bấm nút quét và kiểm tra từng đặc điểm trước khi xem kết quả.'; }
    else if (/ban do sao|cung moc|hanh tinh/.test(text)) { route = 'chart'; guidance = 'Mở **Bản đồ sao**, nhập ngày, giờ và nơi sinh. Nếu không biết giờ sinh, không nên dựa vào Cung Mọc và 12 nhà.'; }
    else if (/than so|duong doi|con so/.test(text)) { route = 'numerology'; guidance = 'Mở **Thần số học** để xem Đường đời, Biểu đạt, Linh hồn, Nhân cách, Đỉnh cao, Thử thách và chu kỳ cá nhân.'; }
    else if (/xoa du lieu/.test(text)) { route = 'home'; guidance = 'Ở cuối trang có nút **Xóa dữ liệu đã lưu**. Hành động này xóa hồ sơ và lịch sử trên trình duyệt hiện tại.'; }
    else if (/luu du lieu|du lieu o dau/.test(text)) { route = 'home'; guidance = 'Dữ liệu hồ sơ và lịch sử được lưu trong bộ nhớ trình duyệt trên thiết bị đang dùng. LinhWinx không có máy chủ tài khoản để đồng bộ giữa các thiết bị.'; }
    return {
      intent: 'app', route, source: 'Hướng dẫn sử dụng LinhWinx', coverage: 98,
      text: `## Cách thực hiện\n${guidance}\n\n- Kết quả và lịch sử được lưu trên thiết bị hiện tại.\n- Mục **Hỏi LinhWinx** chỉ tra cứu dữ liệu có sẵn trong chương trình; không gửi câu hỏi đến AI hoặc máy chủ bên ngoài.\n- Với quyết định quan trọng, hãy kiểm tra thêm dữ kiện thực tế và ý kiến chuyên môn phù hợp.`
    };
  }

  function buildHealthAnswer(question, ctx) {
    const text = normalize(question);
    const urgent = /kho tho|dau nguc|ngat|chay mau|tu tu|tu sat|cap cuu/.test(text);
    return {
      intent: 'wellbeing', route: 'birth', source: 'Nguyên tắc an toàn LinhWinx', coverage: 100,
      text: `## Về câu hỏi sức khỏe\nLinhWinx không chẩn đoán bệnh, dự đoán tai nạn hoặc xác định tuổi thọ từ ngày sinh, Tarot, bản đồ sao hay khuôn mặt.\n\n${urgent ? '**Dấu hiệu bạn mô tả có thể cần được đánh giá khẩn cấp. Hãy liên hệ dịch vụ cấp cứu hoặc cơ sở y tế gần nhất ngay.**' : '- Nếu có triệu chứng kéo dài hoặc làm bạn lo lắng, hãy liên hệ bác sĩ hoặc cơ sở y tế.\n- Ứng dụng chỉ có thể gợi ý theo dõi giấc ngủ, căng thẳng, thời gian nghỉ và khối lượng công việc.'}\n\n${ctx ? `Theo hồ sơ, phần **Nhịp sống** trong năm ${CURRENT_YEAR} có thể dùng để xem khi nào nên giảm tải, nhưng không thay thế khám chữa bệnh.` : 'Bạn có thể tạo hồ sơ để xem phần Nhịp sống như một công cụ lập kế hoạch nghỉ ngơi.'}`
    };
  }

  function buildChildrenAnswer(ctx) {
    if (!ctx) return requireProfileAnswer('children');
    const familyGuide = ORACLE.practicalGuides?.family;
    return {
      intent: 'children', route: 'birth', source: 'Hồ sơ gia đình + hướng dẫn thực tế', coverage: 82,
      text: `## Con cái và vai trò nuôi dưỡng\n**Xu hướng của bạn:** ${ctx.numberProfile.love || ctx.numberProfile.core || ''}\n\n### Điều nên chuẩn bị trước khi có con\n${(familyGuide?.prepare || []).map(item => `- ${item}`).join('\n')}\n- Thảo luận sức khỏe sinh sản với cơ sở y tế khi cần.\n- Lập kế hoạch tài chính, thời gian chăm sóc và mạng lưới hỗ trợ.\n\n### Giới hạn của ứng dụng\nLinhWinx không dự đoán số con, giới tính con, khả năng mang thai hoặc thời điểm sinh con. Những vấn đề này cần thông tin y khoa và hoàn cảnh thực tế.`
    };
  }

  function buildFallbackAnswer(question, ctx, ranked) {
    if (!ctx) {
      return {
        intent: 'overview', route: 'birth', source: 'Kho dữ liệu LinhWinx', coverage: 50,
        text: `## Tôi chưa xác định rõ chủ đề câu hỏi\nLinhWinx có thể trả lời tốt nhất về tình yêu, hôn nhân, công việc, chuyển việc, khởi nghiệp, tài chính, đi xa, học tập, gia đình, thần số học, Tarot, nhân tướng học và bản đồ sao.\n\nHãy tạo hồ sơ trước, sau đó hỏi theo một trong các mẫu:\n- “Trong 5 năm tới, năm nào thuận lợi để tôi chuyển việc?”\n- “Tôi phù hợp với nhóm nghề nào?”\n- “Năm nay tình cảm và tài chính cần chú ý điều gì?”`
      };
    }
    const guessed = ranked.slice(0, 3).map(item => item.category?.label).filter(Boolean);
    const overview = buildOverviewAnswer(question, ctx);
    overview.coverage = 68;
    overview.text = `## Tôi hiểu đây là câu hỏi tổng quát về cuộc sống\n${guessed.length ? `Các chủ đề gần nhất: **${guessed.join(', ')}**. ` : ''}Vì câu hỏi chưa nêu rõ lĩnh vực hoặc thời gian, LinhWinx trả lời theo hồ sơ tổng quát.\n\n${overview.text.replace(/^##[^\n]*\n/, '')}\n\n### Cách hỏi để nhận câu trả lời cụ thể hơn\n- Nêu lĩnh vực: tình yêu, công việc, tiền bạc hoặc gia đình.\n- Nêu thời gian: năm nay, năm cụ thể hoặc 3–5 năm tới.\n- Nêu quyết định cần cân nhắc: kết hôn, chuyển việc, khởi nghiệp, đi xa hoặc học thêm.`;
    return overview;
  }

  function answerQuestion(question) {
    const ranked = classifyQuestion(question);
    const text = normalize(question);
    const generalFortune = /cuoc doi|van menh|tuong lai|sap toi|nam nay|nam sau|giai doan|thoi diem|tot xau|may man|can tranh|can than trong/.test(text);
    if (!ranked.length && !generalFortune) {
      return {
        intent: 'app', route: 'ask', source: 'Phạm vi dữ liệu LinhWinx', coverage: 100,
        text: `## Câu hỏi nằm ngoài phạm vi dữ liệu của LinhWinx\nPhần Hỏi LinhWinx chỉ trả lời bằng dữ liệu có trong ứng dụng. Tôi không tự tạo câu trả lời cho kiến thức bên ngoài vì như vậy dễ sai hoặc không có căn cứ.\n\n### Những chủ đề có thể hỏi\n- Tình yêu, hôn nhân, gia đình và con cái.\n- Sự nghiệp, chuyển việc, khởi nghiệp, tài chính và đi xa.\n- Thần số học, Tarot, nhân tướng học và bản đồ sao.\n- Cách sử dụng các chức năng trong ứng dụng.\n\nHãy viết lại câu hỏi theo một trong các chủ đề trên và nêu thêm khoảng thời gian cần xem.`
      };
    }
    const primary = ranked[0]?.key || 'overview';
    const ctx = profileContext();

    if (/tu tu|tu sat|khong muon song/.test(text)) return buildHealthAnswer(question, ctx);
    if (primary === 'app') return buildAppHelp(question);
    if (primary === 'tarot' || (findTarotCard(question) && /tarot|la bai|la\s|rut bai|trai bai/.test(text))) return buildTarotAnswer(question);
    if (primary === 'face') return buildFaceAnswer();
    if (primary === 'astrology') return buildAstrologyAnswer(question, ctx);
    if (primary === 'wellbeing' && /benh|dau|thuoc|chua tri|kho tho|dau nguc|ngat|cap cuu/.test(text)) return buildHealthAnswer(question, ctx);
    if (primary === 'compatibility') return buildCompatibilityAnswer(question, ctx);
    if (primary === 'children') return buildChildrenAnswer(ctx);
    if (primary === 'numerology') return buildNumerologyAnswer(question, ctx);
    if (primary === 'personality') return buildPersonalityAnswer(ctx);
    if (primary === 'career' && /nghe nao|nghe gi|chon nghe|phu hop|lam o dau|cong ty lon|cong ty nho|lam doc lap/.test(text)) return buildCareerFitAnswer(ctx);
    if (primary === 'overview') return ctx ? buildOverviewAnswer(question, ctx) : requireProfileAnswer('overview');

    const category = ORACLE.categories?.[primary];
    if (category?.domain) {
      if (!ctx) return requireProfileAnswer(primary);
      if (/thang nao|thang nay|thang\s*(1[0-2]|[1-9])/.test(text)) return buildMonthAnswer(question, primary, ctx);
      return buildDomainYearAnswer(question, primary, ctx);
    }
    return buildFallbackAnswer(question, ctx, ranked);
  }

  function addMessage(role, text, meta = {}) {
    const item = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      role, text, source: meta.source || '', route: meta.route || null,
      intent: meta.intent || null, coverage: meta.coverage || null,
      createdAt: new Date().toISOString()
    };
    history.push(item);
    saveHistory();
    renderMessages();
    return item;
  }

  function messageHtml(item) {
    const isUser = item.role === 'user';
    const initials = isUser ? 'BẠN' : 'LW';
    const source = item.source ? `<span class="ask-source-badge">${escapeHtml(item.source)}</span>` : '';
    const coverage = item.coverage ? `<span class="ask-model-badge">Bao phủ ${item.coverage}%</span>` : '';
    const route = item.route ? `<button class="ask-route-btn" type="button" data-route="${escapeHtml(item.route)}">Mở ${escapeHtml(routeLabels[item.route] || 'mục liên quan')} →</button>` : '';
    return `<article class="ask-message ${isUser ? 'user' : 'assistant'}" data-message-id="${item.id}">
      <div class="ask-avatar">${initials}</div>
      <div class="ask-bubble">
        <header><strong>${isUser ? 'Bạn' : 'LinhWinx'}</strong><time>${new Intl.DateTimeFormat('vi-VN', { hour: '2-digit', minute: '2-digit' }).format(new Date(item.createdAt))}</time></header>
        <div class="ask-message-content">${renderText(item.text)}</div>
        ${!isUser ? `<footer>${source}${coverage}${route}<button class="ask-copy-btn" type="button" data-copy-message="${item.id}">Sao chép</button></footer>` : ''}
      </div>
    </article>`;
  }

  function renderMessages() {
    const target = $('#askMessages');
    if (!target) return;
    if (!history.length) {
      target.innerHTML = `<div class="ask-welcome"><div class="ask-welcome-orb">✧</div><h3>Hỏi LinhWinx bằng dữ liệu trong ứng dụng</h3><p>Hãy hỏi về tình yêu, hôn nhân, sự nghiệp, chuyển việc, khởi nghiệp, tài chính, đi xa, gia đình, thần số học, Tarot, nhân tướng học hoặc bản đồ sao.</p><div><span>1</span> Nêu vấn đề <span>2</span> Nêu thời gian <span>3</span> LinhWinx đối chiếu dữ liệu đã lưu</div></div>`;
      return;
    }
    target.innerHTML = history.map(messageHtml).join('');
    requestAnimationFrame(() => { target.scrollTop = target.scrollHeight; });
  }

  function renderProfileCard() {
    const target = $('#askProfileCard');
    if (!target) return;
    const ctx = profileContext();
    if (!ctx) {
      target.innerHTML = `<span class="ask-profile-symbol">☼</span><div><strong>Chưa có hồ sơ ngày sinh</strong><small>Tạo hồ sơ để trả lời theo dữ liệu cá nhân.</small><button type="button" data-route="birth">Tạo hồ sơ ngay →</button></div>`;
      return;
    }
    target.innerHTML = `<span class="ask-profile-symbol">${ctx.sign?.symbol || '✦'}</span><div><strong>${escapeHtml(ctx.name)}</strong><small>${escapeHtml(formatDateVi(ctx.date))} · Đường đời ${ctx.num.lifePath} · ${escapeHtml(ctx.sign?.name || '')}</small><button type="button" data-route="birth">Cập nhật hồ sơ →</button></div>`;
  }

  function renderKnowledgeStatus() {
    const status = $('#askKnowledgeStatus');
    const detail = $('#askKnowledgeStatusDetail');
    const dot = $('#askKnowledgeDot');
    if (!status || !detail || !dot) return;
    const cards = window.LW_TAROT_DATA?.cards?.length || 0;
    const categories = Object.keys(ORACLE.categories || {}).length;
    status.textContent = 'Kho dữ liệu nội bộ đã sẵn sàng';
    detail.textContent = `${categories} nhóm câu hỏi · ${cards} lá Tarot · lịch vận trình và hồ sơ cá nhân. Hoạt động trực tiếp trên thiết bị.`;
    dot.className = 'ai-status-dot ready';
  }

  function setPending(value) {
    pending = value;
    const button = $('#askSubmit');
    const input = $('#askInput');
    if (button) {
      button.disabled = value;
      button.innerHTML = value ? '<span>ĐANG ĐỐI CHIẾU</span><b class="ask-spinner">✦</b>' : '<span>HỎI LINHWINX</span><b>✦</b>';
    }
    if (input) input.disabled = value;
  }

  function updateCharCount() {
    const input = $('#askInput');
    const target = $('#askCharCount');
    if (input && target) target.textContent = `${input.value.length}/${MAX_QUESTION_LENGTH}`;
  }

  async function submitQuestion(event) {
    event?.preventDefault?.();
    if (pending) return;
    const input = $('#askInput');
    const question = input?.value.trim();
    if (!question || question.length > MAX_QUESTION_LENGTH) return;
    addMessage('user', question);
    input.value = '';
    updateCharCount();
    setPending(true);
    await new Promise(resolve => setTimeout(resolve, 180));
    try {
      const answer = answerQuestion(question);
      addMessage('assistant', answer.text, answer);
    } catch (error) {
      addMessage('assistant', `## Không thể xử lý câu hỏi\nĐã xảy ra lỗi khi đối chiếu dữ liệu: ${error.message}. Hãy thử viết câu hỏi ngắn hơn và nêu rõ lĩnh vực cùng khoảng thời gian.`, { source: 'Thông báo hệ thống', coverage: 0 });
    } finally {
      setPending(false);
    }
  }

  function renderQuickQuestions() {
    const target = $('#askQuickList');
    if (!target) return;
    const featured = ['love', 'marriage', 'career', 'changeWork', 'startup', 'money', 'overview', 'compatibility', 'tarot', 'numerology', 'astrology', 'face'];
    target.innerHTML = featured.map(key => {
      const category = ORACLE.categories?.[key];
      const prompt = category?.prompts?.[0];
      return prompt ? `<button type="button" data-ask-prompt="${escapeHtml(prompt)}">${category.icon} ${category.label}</button>` : '';
    }).join('');
  }

  function renderQuestionLibrary(filter = '') {
    const target = $('#askQuestionLibrary');
    if (!target) return;
    const query = normalize(filter);
    const rows = Object.entries(ORACLE.categories || {}).filter(([, category]) => {
      if (!query) return true;
      return normalize(`${category.label} ${(category.prompts || []).join(' ')}`).includes(query);
    });
    target.innerHTML = rows.map(([key, category]) => `<section class="ask-library-group" data-intent="${key}"><header><span>${category.icon}</span><strong>${category.label}</strong></header>${(category.prompts || []).map(prompt => `<button type="button" data-ask-prompt="${escapeHtml(prompt)}">${escapeHtml(prompt)}</button>`).join('')}</section>`).join('') || '<p>Không tìm thấy câu hỏi gợi ý phù hợp.</p>';
  }

  function init() {
    if (!$('#askForm')) return;
    renderMessages();
    renderProfileCard();
    renderKnowledgeStatus();
    renderQuickQuestions();
    renderQuestionLibrary();

    $('#askForm').addEventListener('submit', submitQuestion);
    $('#askInput').addEventListener('input', updateCharCount);
    $('#askInput').addEventListener('keydown', event => {
      if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); submitQuestion(event); }
    });
    $('#askQuestionSearch')?.addEventListener('input', event => renderQuestionLibrary(event.target.value));
    $('#askNewChat')?.addEventListener('click', () => {
      history = [];
      saveHistory();
      renderMessages();
    });
    $('#askClearHistory')?.addEventListener('click', () => {
      if (!confirm('Xóa toàn bộ lịch sử hỏi đáp trên thiết bị này?')) return;
      history = [];
      saveHistory();
      renderMessages();
    });

    document.addEventListener('click', async event => {
      const promptButton = event.target.closest('[data-ask-prompt]');
      if (promptButton) {
        const input = $('#askInput');
        input.value = promptButton.dataset.askPrompt;
        updateCharCount();
        input.focus();
      }
      const copyButton = event.target.closest('[data-copy-message]');
      if (copyButton) {
        const item = history.find(message => message.id === copyButton.dataset.copyMessage);
        if (item) {
          try { await navigator.clipboard.writeText(item.text); copyButton.textContent = 'Đã sao chép'; setTimeout(() => { copyButton.textContent = 'Sao chép'; }, 1200); } catch { /* Clipboard may be unavailable. */ }
        }
      }
    });

    window.addEventListener('linhwinx-profile-updated', renderProfileCard);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.LW_ASK = Object.freeze({
    answerQuestion,
    classifyQuestion,
    calculateNumerology,
    personalYear,
    extractYears,
    extractDates,
    getProfile,
    get history() { return [...history]; }
  });
})();
