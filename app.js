(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const D = window.LW_DATA;
  const X = window.LW_INSIGHTS || {};
  const Y = window.LW_DESTINY || null;
  let lastDestinyReport = null;
  const STORAGE_KEY = 'linhwinx-profile-v3';
  const NOTICE_KEY = 'linhwinx-notice-hidden-v4';
  const CURRENT_YEAR = new Date().getFullYear();

  if (!D) throw new Error('Không tải được dữ liệu LinhWinx.');

  function safeStorageGet(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function safeStorageSet(key, value) {
    try { localStorage.setItem(key, value); return true; } catch { return false; }
  }
  function safeStorageRemove(key) {
    try { localStorage.removeItem(key); return true; } catch { return false; }
  }
  function loadProfile() {
    try { return JSON.parse(safeStorageGet(STORAGE_KEY)) || {}; } catch { return {}; }
  }
  function saveProfile(profile) {
    safeStorageSet(STORAGE_KEY, JSON.stringify(profile));
    updateProfileChip(profile);
    window.dispatchEvent(new CustomEvent('linhwinx-profile-updated', { detail: profile }));
  }
  function updateProfileChip(profile = loadProfile()) {
    const name = profile.name?.trim() || 'Khách ghé thăm';
    $('#profileName').textContent = name;
    $('#profileInitial').textContent = name.charAt(0).toUpperCase();
    if (profile.date) {
      const sign = getZodiac(profile.date);
      $('#profileMeta').textContent = `${sign.symbol} ${sign.name}`;
    } else $('#profileMeta').textContent = 'Chưa có ngày sinh';
  }

  function routeTo(route) {
    const target = $(`#view-${route}`);
    if (!target) return;
    $$('.view').forEach(view => view.classList.toggle('active', view === target));
    $$('[data-route]').forEach(button => button.classList.toggle('active', button.dataset.route === route));
    const mobileMoreButton = $('#mobileMoreButton');
    if (mobileMoreButton) mobileMoreButton.classList.toggle('active', ['numerology', 'face', 'chart'].includes(route));
    $('#pageTitle').textContent = target.dataset.title;
    $('#pageEyebrow').textContent = target.dataset.eyebrow;
    closeMobileMenu();
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    history.replaceState(null, '', `#${route}`);
  }

  function setMobileMenu(open) {
    document.body.classList.toggle('menu-open', open);
    $('#menuToggle')?.setAttribute('aria-expanded', String(open));
    $('#mobileMoreButton')?.setAttribute('aria-expanded', String(open));
    $('#mobileMoreButton')?.classList.toggle('menu-open-state', open);
    $('#mobileMenuBackdrop')?.setAttribute('aria-hidden', String(!open));
  }

  function closeMobileMenu() {
    setMobileMenu(false);
  }

  function toast(message) {
    const node = document.createElement('div');
    node.className = 'toast';
    node.textContent = message;
    document.body.appendChild(node);
    setTimeout(() => node.remove(), 2800);
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]);
  }

  function parseDateParts(dateValue) {
    const [year, month, day] = dateValue.split('-').map(Number);
    return { year, month, day };
  }

  function dateAtNoon(dateValue) {
    return new Date(`${dateValue}T12:00:00`);
  }

  function formatDate(date) {
    return new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(date);
  }

  function formatMonthYear(date) {
    return new Intl.DateTimeFormat('vi-VN', { month: 'long', year: 'numeric' }).format(date);
  }

  function weekdayName(date) {
    return new Intl.DateTimeFormat('vi-VN', { weekday: 'long' }).format(date);
  }

  function getZodiac(dateValueOrDate) {
    const date = typeof dateValueOrDate === 'string' ? dateAtNoon(dateValueOrDate) : dateValueOrDate;
    const month = date.getMonth() + 1;
    const day = date.getDate();
    return D.zodiacSigns.find(sign => {
      const [sm, sd] = sign.start;
      const [em, ed] = sign.end;
      if (sm > em) return (month === sm && day >= sd) || (month === em && day <= ed);
      return (month === sm && day >= sd) || (month === em && day <= ed) || (month > sm && month < em);
    }) || D.zodiacSigns[0];
  }

  function getCanChi(year) {
    const stems = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
    const branches = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
    const animals = ['Chuột', 'Trâu', 'Hổ', 'Mèo', 'Rồng', 'Rắn', 'Ngựa', 'Dê', 'Khỉ', 'Gà', 'Chó', 'Lợn'];
    const stemElements = ['Mộc', 'Mộc', 'Hỏa', 'Hỏa', 'Thổ', 'Thổ', 'Kim', 'Kim', 'Thủy', 'Thủy'];
    const stemIndex = ((year - 4) % 10 + 10) % 10;
    const branchIndex = ((year - 4) % 12 + 12) % 12;
    return { stem: stems[stemIndex], branch: branches[branchIndex], animal: animals[branchIndex], element: stemElements[stemIndex], label: `${stems[stemIndex]} ${branches[branchIndex]}` };
  }

  function ageAt(date) {
    const today = new Date();
    let age = today.getFullYear() - date.getFullYear();
    if (today.getMonth() < date.getMonth() || (today.getMonth() === date.getMonth() && today.getDate() < date.getDate())) age -= 1;
    return Math.max(0, age);
  }

  function reduceNumber(value, keepMasters = true) {
    let num = Math.abs(Number(value)) || 0;
    while (num > 9 && !(keepMasters && [11, 22, 33].includes(num))) {
      num = String(num).split('').reduce((sum, digit) => sum + Number(digit), 0);
    }
    return num;
  }

  function normalizeName(name) {
    return name.replace(/Đ/g, 'D').replace(/đ/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z ]/g, '').replace(/\s+/g, ' ').trim();
  }

  function letterValue(char) {
    return ((char.charCodeAt(0) - 65) % 9) + 1;
  }

  function calculateNumerology(name, dateValue) {
    const { year, month, day } = parseDateParts(dateValue);
    const reducedMonth = reduceNumber(month, true);
    const reducedDay = reduceNumber(day, true);
    const reducedYear = reduceNumber(String(year).split('').reduce((s, n) => s + Number(n), 0), true);
    const lifeRaw = reducedMonth + reducedDay + reducedYear;
    const lifePath = reduceNumber(lifeRaw, true);
    const birthday = reduceNumber(day, true);
    const attitude = reduceNumber(month + day, true);
    const normalizedWithSpaces = normalizeName(name);
    const normalized = normalizedWithSpaces.replace(/\s/g, '');
    const vowels = new Set(['A', 'E', 'I', 'O', 'U', 'Y']);
    const expressionRaw = [...normalized].reduce((sum, c) => sum + letterValue(c), 0);
    const soulRaw = [...normalized].filter(c => vowels.has(c)).reduce((sum, c) => sum + letterValue(c), 0);
    const personalityRaw = [...normalized].filter(c => !vowels.has(c)).reduce((sum, c) => sum + letterValue(c), 0);
    const expression = reduceNumber(expressionRaw, true);
    const soul = reduceNumber(soulRaw, true);
    const personality = reduceNumber(personalityRaw, true);
    const maturity = reduceNumber(lifePath + expression, true);
    const initials = normalizedWithSpaces.split(' ').filter(Boolean).map(part => part[0]);
    const balance = reduceNumber(initials.reduce((sum, c) => sum + letterValue(c), 0), false);
    const karmicDebts = [...new Set([lifeRaw, expressionRaw, soulRaw, personalityRaw].filter(n => [13, 14, 16, 19].includes(n)))];
    const digits = dateValue.replace(/\D/g, '').split('').map(Number).filter(n => n !== 0);
    const digitCounts = Object.fromEntries(Array.from({ length: 9 }, (_, i) => [i + 1, digits.filter(d => d === i + 1).length]));
    const missingDigits = Object.entries(digitCounts).filter(([, count]) => count === 0).map(([digit]) => Number(digit));
    const repeatedDigits = Object.entries(digitCounts).filter(([, count]) => count >= 2).map(([digit, count]) => `${digit}×${count}`);
    const pinnacles = calculatePinnacles(dateValue, lifePath);
    const challenges = calculateChallenges(dateValue, lifePath);
    return { lifePath, birthday, attitude, expression, soul, personality, maturity, balance, karmicDebts, digitCounts, missingDigits, repeatedDigits, pinnacles, challenges };
  }

  function calculatePinnacles(dateValue, lifePath) {
    const { month, day, year } = parseDateParts(dateValue);
    const m = reduceNumber(month, true);
    const d = reduceNumber(day, true);
    const y = reduceNumber(String(year).split('').reduce((s, n) => s + Number(n), 0), true);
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
    const y = reduceNumber(String(year).split('').reduce((s, n) => s + Number(n), 0), false);
    const numbers = [Math.abs(m - d), Math.abs(d - y), 0, Math.abs(m - y)].map(n => reduceNumber(n, false));
    numbers[2] = reduceNumber(Math.abs(numbers[0] - numbers[1]), false);
    const firstEnd = 36 - reduceNumber(lifePath, false);
    return [
      { index: 1, number: numbers[0], startAge: 0, endAge: firstEnd },
      { index: 2, number: numbers[1], startAge: firstEnd + 1, endAge: firstEnd + 9 },
      { index: 3, number: numbers[2], startAge: 0, endAge: null, main: true },
      { index: 4, number: numbers[3], startAge: firstEnd + 19, endAge: null }
    ];
  }

  function personalYearNumber(dateValue, year) {
    const { month, day } = parseDateParts(dateValue);
    const universal = String(year).split('').reduce((s, n) => s + Number(n), 0);
    return reduceNumber(month + day + universal, false);
  }

  function personalMonthNumber(dateValue, year, month) {
    return reduceNumber(personalYearNumber(dateValue, year) + month, false);
  }

  function statusLabel(tone) {
    if (tone === 'opportunity') return ['Thuận lợi để chủ động', 'status-opportunity'];
    if (tone === 'caution') return ['Cần thận trọng', 'status-caution'];
    return ['Cần giữ cân bằng', 'status-balanced'];
  }

  function profileForNumber(number) {
    return D.numberProfiles[number] || D.numberProfiles[reduceNumber(number, false)] || D.numberProfiles[1];
  }

  function renderDomainCard(icon, title, body, note = '') {
    return `<article class="domain-card"><span>${icon}</span><div><h4>${title}</h4><p>${body}</p>${note ? `<small>${note}</small>` : ''}</div></article>`;
  }

  function calculateExtendedNumerology(name, dateValue, base) {
    const normalized = normalizeName(name).replace(/\s/g, '');
    const values = [...normalized].map(letterValue);
    const counts = Object.fromEntries(Array.from({ length: 9 }, (_, i) => [i + 1, values.filter(v => v === i + 1).length]));
    const maxCount = Math.max(...Object.values(counts), 0);
    const hiddenPassions = Object.entries(counts).filter(([, count]) => count === maxCount && count > 0).map(([n]) => Number(n));
    const karmicLessons = Object.entries(counts).filter(([, count]) => count === 0).map(([n]) => Number(n));
    const represented = Object.values(counts).filter(Boolean).length;
    const firstLetter = normalized[0] || 'A';
    const lastLetter = normalized.at(-1) || firstLetter;
    const vowel = [...normalized].find(c => 'AEIOUY'.includes(c)) || firstLetter;
    const { month, day, year } = parseDateParts(dateValue);
    const firstEnd = base.pinnacles[0].endAge;
    const secondEnd = firstEnd + 27;
    const periods = [
      { index: 1, number: reduceNumber(month, true), startAge: 0, endAge: firstEnd, label: 'Thời kỳ hình thành' },
      { index: 2, number: reduceNumber(day, true), startAge: firstEnd + 1, endAge: secondEnd, label: 'Thời kỳ tạo dựng' },
      { index: 3, number: reduceNumber(String(year).split('').reduce((a, b) => a + Number(b), 0), true), startAge: secondEnd + 1, endAge: null, label: 'Thời kỳ kết tinh' }
    ];
    return {
      hiddenPassions,
      karmicLessons,
      subconsciousSelf: represented,
      cornerstone: { letter: firstLetter, number: letterValue(firstLetter) },
      capstone: { letter: lastLetter, number: letterValue(lastLetter) },
      firstVowel: { letter: vowel, number: letterValue(vowel) },
      lifeExpressionBridge: Math.abs(reduceNumber(base.lifePath, false) - reduceNumber(base.expression, false)),
      soulPersonalityBridge: Math.abs(reduceNumber(base.soul, false) - reduceNumber(base.personality, false)),
      periods
    };
  }

  function resolveBirthLocation() {
    const city = $('#birthCity');
    let latitude;
    let longitude;
    if (city.value === 'manual') {
      latitude = Number($('#birthLat').value);
      longitude = Number($('#birthLon').value);
    } else {
      [latitude, longitude] = city.value.split(',').map(Number);
    }
    return {
      latitude,
      longitude,
      label: city.options[city.selectedIndex]?.textContent || 'Tọa độ đã chọn',
      timezone: Number($('#birthTimezone').value),
      timeUnknown: $('#birthTimeUnknown').checked
    };
  }

  function buildNatalSnapshot(dateValue, timeValue, location) {
    const safeTime = location.timeUnknown ? '12:00' : (timeValue || '12:00');
    const utcDate = utcDateFromInputs(dateValue, safeTime, location.timezone);
    const { positions, exact } = getPlanetLongitudes(utcDate);
    if (location.timeUnknown || !Number.isFinite(location.latitude) || !Number.isFinite(location.longitude)) {
      return { positions, exact, advanced: false, utcDate, ascendant: null, houses: null, aspects: [], sun: signFromLongitude(positions.Sun), moon: signFromLongitude(positions.Moon) };
    }
    const ascendant = approximateAscendant(utcDate, location.latitude, location.longitude);
    const houses = Object.fromEntries(Object.entries(positions).map(([key, lon]) => [key, houseFromLongitude(lon, ascendant)]));
    return {
      positions,
      exact,
      advanced: true,
      utcDate,
      ascendant,
      houses,
      aspects: findAspects(positions),
      sun: signFromLongitude(positions.Sun),
      moon: signFromLongitude(positions.Moon),
      asc: signFromLongitude(ascendant),
      venus: signFromLongitude(positions.Venus),
      mars: signFromLongitude(positions.Mars),
      second: signFromLongitude(ascendant + 30),
      fourth: signFromLongitude(ascendant + 90),
      fifth: signFromLongitude(ascendant + 120),
      seventh: signFromLongitude(ascendant + 180),
      tenth: signFromLongitude(ascendant + 270)
    };
  }

  function scoreCareerOptions(num, sign, natal) {
    const catalog = X.careerCatalog || [];
    return catalog.map(item => {
      let score = 20;
      const reasons = [];
      if (item.numbers.includes(num.lifePath)) { score += 28; reasons.push(`Đường đời ${num.lifePath}`); }
      if (item.numbers.includes(num.expression)) { score += 20; reasons.push(`Biểu đạt ${num.expression}`); }
      if (item.numbers.includes(num.maturity)) { score += 10; reasons.push(`Trưởng thành ${num.maturity}`); }
      if (item.elements.includes(sign.element)) { score += 12; reasons.push(`nguyên tố ${sign.element}`); }
      if (natal?.advanced) {
        const careerHouses = [natal.houses.Sun, natal.houses.Jupiter, natal.houses.Saturn, natal.houses.Mars];
        const houseHits = careerHouses.filter(house => item.houses.includes(house)).length;
        if (houseHits) { score += houseHits * 6; reasons.push(`${houseHits} điểm hành tinh–nhà phù hợp`); }
        if (item.elements.includes(natal.tenth.profile?.element)) { score += 10; reasons.push(`Nhà 10 ${natal.tenth.name}`); }
      }
      return { ...item, score: Math.min(98, score), reasons };
    }).sort((a, b) => b.score - a.score);
  }

  function yearTheme(number) {
    return X.personalYearActions?.[number] || X.personalYearActions?.[reduceNumber(number, false)] || {};
  }

  function buildLifeMilestones(dateValue, num, extended, currentAge) {
    const birthYear = parseDateParts(dateValue).year;
    const byAge = new Map();
    const add = (age, item) => {
      if (age < 0 || age > 90) return;
      const key = Math.round(age);
      if (!byAge.has(key)) byAge.set(key, []);
      byAge.get(key).push(item);
    };

    num.pinnacles.slice(1).forEach((phase, index) => add(phase.startAge, {
      weight: 5,
      tone: 'transition',
      title: `Chuyển sang Đỉnh cao ${phase.index} · số ${phase.number}`,
      text: `${profileForNumber(phase.number).core} Đây là mốc đổi chương dài hạn trong hệ Đỉnh cao.`,
      domain: 'đổi chương'
    }));
    extended.periods.slice(1).forEach(period => add(period.startAge, {
      weight: 5,
      tone: 'transition',
      title: `${period.label} · chu kỳ ${period.number}`,
      text: `Trọng tâm chuyển sang ${X.periodNames?.[period.number] || profileForNumber(period.number).title.toLowerCase()}.`,
      domain: 'giai đoạn đời'
    }));
    (X.lifeCycleMilestones || []).forEach(item => add(item.age, { ...item, weight: 4, tone: item.domain === 'thay đổi' || item.domain === 'trách nhiệm' ? 'caution' : 'opportunity', title: item.label }));

    for (let age = 18; age <= 84; age += 1) {
      const year = birthYear + age;
      const n = personalYearNumber(dateValue, year);
      if (![1, 5, 6, 8, 9].includes(n)) continue;
      const theme = yearTheme(n);
      const map = {
        1: ['Mở chu kỳ mới', 'opportunity', 3],
        5: ['Năm thay đổi mạnh', 'transition', 3],
        6: ['Năm tình cảm & gia đình', 'opportunity', 2],
        8: ['Năm sự nghiệp & tài chính', 'opportunity', 3],
        9: ['Năm hoàn tất & buông cũ', 'caution', 2]
      };
      const [title, tone, weight] = map[n];
      add(age, { weight, tone, title: `${title} · nhịp ${n}`, text: `${theme.joy}. Cần tránh: ${theme.avoid}.`, domain: n === 6 ? 'tình cảm' : n === 8 ? 'sự nghiệp' : n === 9 ? 'kết thúc' : 'thay đổi' });
    }

    const rows = [...byAge.entries()].map(([age, items]) => ({
      age,
      year: birthYear + age,
      items: items.sort((a, b) => b.weight - a.weight),
      score: items.reduce((sum, item) => sum + item.weight, 0),
      relation: age < currentAge ? 'past' : age === currentAge ? 'current' : 'future'
    }));
    const selected = rows.filter(row => row.score >= 4 || Math.abs(row.age - currentAge) <= 8);
    return selected.slice(0, 40);
  }

  function bestTransitForMonth(natal, year, month) {
    if (!natal?.positions) return null;
    const date = new Date(Date.UTC(year, month - 1, 15, 12));
    const { positions, exact } = getPlanetLongitudes(date);
    const natalPoints = { Sun: natal.positions.Sun, Moon: natal.positions.Moon, Venus: natal.positions.Venus, Mars: natal.positions.Mars };
    if (natal.advanced) natalPoints.Asc = natal.ascendant;
    const candidates = [];
    ['Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus'].forEach(tp => {
      Object.entries(natalPoints).forEach(([np, natalLon]) => {
        const distance = angularDistance(positions[tp], natalLon);
        D.aspectTypes.forEach(type => {
          const orb = Math.abs(distance - type.angle);
          if (orb <= Math.min(type.orb, 5.5)) candidates.push({ tp, np, type, orb });
        });
      });
    });
    candidates.sort((a, b) => a.orb - b.orb);
    return { event: candidates[0] || null, exact, date };
  }

  function buildMonthlyForecast(dateValue, forecastYear, natal) {
    const baseScores = { 1: 2, 2: 1, 3: 3, 4: -1, 5: 2, 6: 2, 7: -1, 8: 3, 9: 0 };
    return Array.from({ length: 12 }, (_, index) => {
      const month = index + 1;
      const n = personalMonthNumber(dateValue, forecastYear, month);
      const action = yearTheme(n);
      const transit = bestTransitForMonth(natal, forecastYear, month);
      let score = baseScores[n] || 0;
      let transitText = 'Không có góc hợp nổi bật trong mô hình rút gọn.';
      let transitTitle = 'Nhịp nền';
      if (transit?.event) {
        const e = transit.event;
        const target = e.np === 'Asc' ? 'Điểm Mọc' : D.planetInfo[e.np].vi;
        transitTitle = `${D.planetInfo[e.tp].vi} ${e.type.glyph} ${target}`;
        const theme = X.transitThemes?.[e.tp];
        transitText = e.type.tone === 'challenge' ? theme?.caution : theme?.opportunity;
        if (e.type.tone === 'support') score += ['Venus', 'Jupiter'].includes(e.tp) ? 2 : 1;
        if (e.type.tone === 'challenge') score -= e.tp === 'Saturn' || e.tp === 'Uranus' ? 2 : 1;
        if (e.type.name === 'Đồng vị') score += ['Venus', 'Jupiter'].includes(e.tp) ? 2 : e.tp === 'Saturn' ? -1 : 0;
      }
      const tone = score >= 3 ? 'opportunity' : score <= -1 ? 'caution' : 'balanced';
      const profile = D.personalYearProfiles[n];
      return {
        month,
        label: new Intl.DateTimeFormat('vi-VN', { month: 'long' }).format(new Date(forecastYear, index, 1)),
        number: n,
        score,
        tone,
        title: profile.title,
        joy: action.joy || profile.summary,
        avoid: action.avoid || profile.caution,
        love: action.love || profile.love,
        career: action.career || profile.career,
        family: action.family || profile.wellbeing,
        transitTitle,
        transitText,
        exact: transit?.exact
      };
    });
  }

  function renderMonthCard(item) {
    const [label, cls] = statusLabel(item.tone);
    return `<article class="deep-month-card ${cls}"><header><span>Tháng ${item.month}</span><b class="status-pill ${cls}">${label}</b></header><div class="month-number">${item.number}</div><h4>${item.title}</h4><p><strong>Điểm thuận lợi:</strong> ${item.joy}</p><p><strong>Cần tránh:</strong> ${item.avoid}</p><small>${item.transitTitle}: ${item.transitText || 'xu hướng tham khảo bổ sung'}.</small></article>`;
  }

  function destinyToneClass(tone) {
    if (tone === 'excellent') return 'destiny-excellent';
    if (tone === 'opportunity') return 'destiny-opportunity';
    if (tone === 'caution') return 'destiny-caution';
    if (tone === 'watch') return 'destiny-watch';
    return 'destiny-balanced';
  }

  function destinyYearCard(item, domainKey, compact = false) {
    const domain = lastDestinyReport?.domains?.[domainKey] || { icon: '✦', name: domainKey };
    return `<article class="destiny-year-card ${destinyToneClass(item.tone)} ${compact ? 'compact' : ''}">
      <header><div><strong>${item.year}</strong><small>${item.age} tuổi · Năm cá nhân ${item.personalYear}</small></div><span class="destiny-score">${item.score}<small>/100</small></span></header>
      <div class="destiny-label">${domain.icon} ${item.label}</div>
      <h4>${item.headline}</h4>
      <p>${item.summary}</p>
      <details><summary>Vì sao có điểm này?</summary><ul>${item.factors.slice(0, 5).map(text => `<li>${text}</li>`).join('')}</ul><p><strong>Điểm cần kiểm tra:</strong> ${item.caution}</p><small>Độ sâu dữ liệu: ${item.confidence}%</small></details>
    </article>`;
  }

  function destinySummaryCard(domainKey, title) {
    if (!lastDestinyReport) return '';
    const domain = lastDestinyReport.domains[domainKey];
    const years = lastDestinyReport.topYears[domainKey].slice(0, 3);
    return `<article class="decision-summary-card color-${domain.color}"><span class="decision-icon">${domain.icon}</span><div><small>${title || domain.name.toUpperCase()}</small><h4>${domain.name}</h4><p>${domain.short}</p><div class="year-pill-row">${years.map(item => `<button type="button" data-destiny-domain="${domainKey}" data-destiny-year="${item.year}"><b>${item.year}</b><span>${item.score}/100</span></button>`).join('')}</div></div></article>`;
  }

  function renderDestinyExplorer(domainKey = 'marriage', focusYear = null) {
    const host = $('#destinyExplorer');
    if (!host || !lastDestinyReport) return;
    const domain = lastDestinyReport.domains[domainKey] || lastDestinyReport.domains.marriage;
    const rows = lastDestinyReport.rows.filter(row => row.year >= CURRENT_YEAR - 1).map(row => row.domains[domainKey]);
    const top = lastDestinyReport.topYears[domainKey];
    host.innerHTML = `
      <div class="destiny-explorer-head"><div><span class="kicker">${domain.icon} ${domain.name.toUpperCase()}</span><h3>${domain.short}</h3></div><p>Điểm càng cao càng phù hợp để chủ động chuẩn bị. Không phải lời hứa rằng sự kiện chắc chắn xảy ra.</p></div>
      <div class="destiny-top-grid">${top.map(item => destinyYearCard(item, domainKey, true)).join('')}</div>
      <div id="destinyFocusedDetail" class="destiny-focused-detail"></div>
      <div class="destiny-year-table" role="table" aria-label="Lịch ${domain.name}">
        <div class="destiny-table-row destiny-table-head" role="row"><span>Năm</span><span>Tuổi</span><span>Điểm</span><span>Đánh giá</span><span>Hành động chính</span></div>
        ${rows.map(item => `<button type="button" class="destiny-table-row ${destinyToneClass(item.tone)} ${Number(focusYear) === item.year ? 'focused' : ''}" data-destiny-detail="${domainKey}:${item.year}" role="row"><span><b>${item.year}</b><small>PY ${item.personalYear}</small></span><span>${item.age}</span><span><b>${item.score}</b>/100</span><span>${item.label}</span><span>${item.summary}</span></button>`).join('')}
      </div>`;
    $$('.destiny-domain-tab').forEach(button => button.classList.toggle('active', button.dataset.destinyDomain === domainKey));
    if (focusYear) {
      requestAnimationFrame(() => host.querySelector('.focused')?.scrollIntoView({ block: 'center', behavior: 'smooth' }));
    }
  }

  function showDestinyDetail(domainKey, year) {
    if (!lastDestinyReport) return;
    const row = lastDestinyReport.rows.find(item => item.year === Number(year));
    const item = row?.domains?.[domainKey];
    const host = $('#destinyFocusedDetail');
    if (!item || !host) return;
    host.innerHTML = `<article class="destiny-detail-panel ${destinyToneClass(item.tone)}"><button type="button" class="destiny-detail-close" aria-label="Đóng">×</button><div class="destiny-detail-score"><strong>${item.score}</strong><small>/100<br>độ sâu ${item.confidence}%</small></div><div><span class="kicker">${lastDestinyReport.domains[domainKey].icon} ${item.year} · ${item.age} TUỔI</span><h3>${item.headline}</h3><p>${item.summary}</p><h4>Các lớp dữ liệu đang tác động</h4><ul>${item.factors.map(text => `<li>${text}</li>`).join('')}</ul><p class="destiny-detail-caution"><strong>Nên kiểm tra:</strong> ${item.caution}</p></div></article>`;
    host.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }

  function renderMonthlyDecisionMatrix() {
    if (!lastDestinyReport) return '';
    const keys = ['love', 'career', 'startup', 'money', 'family'];
    const months = lastDestinyReport.months.months;
    const monthNames = Array.from({ length: 12 }, (_, i) => new Intl.DateTimeFormat('vi-VN', { month: 'short' }).format(new Date(lastDestinyReport.months.year, i, 1)));
    return `<div class="monthly-decision-table"><div class="monthly-header"><span>Tháng</span>${keys.map(key => `<span>${lastDestinyReport.domains[key].icon}<small>${lastDestinyReport.domains[key].name}</small></span>`).join('')}</div>${months.map((item, index) => `<div class="monthly-row"><b>${monthNames[index]}</b>${keys.map(key => { const cell = item.domains[key]; return `<button type="button" class="monthly-score ${destinyToneClass(cell.tone)}" title="${escapeHtml(cell.action)}"><strong>${cell.score}</strong><small>Tháng cá nhân ${cell.personalMonth}</small></button>`; }).join('')}</div>`).join('')}</div><p class="method-note">Chạm hoặc rê chuột lên từng ô để xem gợi ý hành động. Điểm tháng kết hợp nhịp tháng cá nhân với các góc hợp hành tinh đang hoạt động trong mô hình.</p>`;
  }

  function renderBirth(event) {
    event.preventDefault();
    const name = $('#birthName').value.trim();
    const dateValue = $('#birthDate').value;
    const timeValue = $('#birthTime').value || '12:00';
    const forecastYear = Number($('#birthForecastYear').value) || CURRENT_YEAR;
    if (!name || !dateValue) return;
    const date = dateAtNoon(dateValue);
    if (date > new Date()) return toast('Ngày sinh không thể ở tương lai.');

    const location = resolveBirthLocation();
    if (!Number.isFinite(location.latitude) || !Number.isFinite(location.longitude)) return toast('Tọa độ nơi sinh chưa hợp lệ.');
    const sign = getZodiac(date);
    const canchi = getCanChi(date.getFullYear());
    const num = calculateNumerology(name, dateValue);
    const extended = calculateExtendedNumerology(name, dateValue, num);
    const deep = X.numberDeep?.[num.lifePath] || X.numberDeep?.[reduceNumber(num.lifePath, false)] || {};
    const lifeProfile = profileForNumber(num.lifePath);
    const currentAge = ageAt(date);
    const natal = buildNatalSnapshot(dateValue, timeValue, location);
    lastDestinyReport = Y ? Y.buildReport({
      name,
      dateValue,
      forecastYear,
      currentYear: CURRENT_YEAR,
      num,
      extended,
      natal,
      sign,
      getPlanetLongitudes
    }) : null;
    const careerOptions = scoreCareerOptions(num, sign, natal);
    const milestones = buildLifeMilestones(dateValue, num, extended, currentAge);
    const months = buildMonthlyForecast(dateValue, forecastYear, natal);
    const topMonths = [...months].sort((a, b) => b.score - a.score).slice(0, 3);
    const cautionMonths = [...months].sort((a, b) => a.score - b.score).slice(0, 3);
    const yearNumber = personalYearNumber(dateValue, forecastYear);
    const yearProfile = D.personalYearProfiles[yearNumber];
    const yearAction = yearTheme(yearNumber);
    const [status, statusClass] = statusLabel(yearProfile.tone);
    const currentPinnacle = num.pinnacles.find(p => currentAge >= p.startAge && (p.endAge === null || currentAge <= p.endAge)) || num.pinnacles[3];
    const currentChallenge = num.challenges.find(c => !c.main && currentAge >= c.startAge && (c.endAge === null || currentAge <= c.endAge)) || num.challenges[3];
    const currentPeriod = extended.periods.find(p => currentAge >= p.startAge && (p.endAge === null || currentAge <= p.endAge)) || extended.periods[2];

    saveProfile({ ...loadProfile(), name, date: dateValue, time: timeValue, timezone: location.timezone, city: $('#birthCity').value, latitude: location.latitude, longitude: location.longitude, timeUnknown: location.timeUnknown });
    syncForms({ name, date: dateValue, time: timeValue, timezone: location.timezone, city: $('#birthCity').value, latitude: location.latitude, longitude: location.longitude, timeUnknown: location.timeUnknown });

    const accuracyParts = [
      { ok: true, label: 'Tên khai sinh' },
      { ok: true, label: 'Ngày sinh' },
      { ok: !location.timeUnknown, label: 'Giờ sinh chính xác' },
      { ok: Number.isFinite(location.latitude) && Number.isFinite(location.longitude), label: 'Nơi sinh' },
      { ok: natal.exact, label: 'Dữ liệu thiên văn' }
    ];
    const accuracyScore = accuracyParts.filter(item => item.ok).length;

    const periodCards = extended.periods.map(period => {
      const p = profileForNumber(period.number);
      const deepPeriod = X.numberDeep?.[period.number] || X.numberDeep?.[reduceNumber(period.number, false)] || {};
      const range = period.endAge === null ? `Từ ${period.startAge} tuổi` : `${period.startAge}–${period.endAge} tuổi`;
      return `<article class="life-chapter ${currentPeriod.index === period.index ? 'current' : ''}"><header><span>${period.label}</span><b>${range}</b></header><div class="phase-number">${period.number}</div><h4>${X.periodNames?.[period.number] || p.title}</h4><p>${p.core}</p><ul><li><b>Sự nghiệp:</b> ${p.career}</li><li><b>Tình cảm:</b> ${deepPeriod.love || p.love}</li><li><b>Bài học:</b> ${deepPeriod.shadow || p.shadow}</li></ul></article>`;
    }).join('');

    const phaseCards = num.pinnacles.map((phase, idx) => {
      const profile = profileForNumber(phase.number);
      const challenge = idx === 2 ? num.challenges[2] : num.challenges[Math.min(idx, 3)];
      const ageRange = phase.endAge === null ? `Từ ${phase.startAge} tuổi trở đi` : `${phase.startAge}–${phase.endAge} tuổi`;
      return `<article class="phase-card ${currentPinnacle.index === phase.index ? 'current' : ''}"><header><span>Đỉnh cao ${phase.index}</span><b>${ageRange}</b></header><div class="phase-number">${phase.number}</div><h4>${profile.title}</h4><p>${profile.core}</p><ul><li><strong>Tình yêu:</strong> ${profile.love}</li><li><strong>Sự nghiệp:</strong> ${profile.career}</li><li><strong>Tiền bạc:</strong> ${profile.money}</li></ul><div class="challenge-note"><strong>Thử thách ${challenge.number}:</strong> ${D.challengeProfiles[challenge.number]}</div></article>`;
    }).join('');

    const milestoneCards = milestones.map(row => {
      const strongest = row.items[0];
      const cls = strongest.tone === 'opportunity' ? 'status-opportunity' : strongest.tone === 'caution' ? 'status-caution' : 'status-balanced';
      return `<article class="milestone-card ${row.relation}"><header><div><strong>${row.year}</strong><small>${row.age} tuổi</small></div><span class="status-pill ${cls}">${strongest.domain}</span></header>${row.items.slice(0, 3).map(item => `<div class="milestone-event"><h4>${item.title}</h4><p>${item.text}</p></div>`).join('')}</article>`;
    }).join('');

    const careerCards = careerOptions.slice(0, 6).map((item, index) => `<article class="career-card"><header><span>#${index + 1}</span><b>${item.score}% phù hợp biểu tượng</b></header><h4>${item.title}</h4><p>${item.description}</p><div class="role-tags">${item.roles.map(role => `<span>${role}</span>`).join('')}</div><small><strong>Cơ sở:</strong> ${item.reasons.join(', ') || 'tổng hợp hồ sơ'}. <strong>Cần lưu ý:</strong> ${item.caution}</small></article>`).join('');

    const fiveYears = Array.from({ length: 7 }, (_, i) => forecastYear - 1 + i).map(year => {
      const n = personalYearNumber(dateValue, year);
      const profile = D.personalYearProfiles[n];
      const action = yearTheme(n);
      const [label, cls] = statusLabel(profile.tone);
      return `<article class="forecast-year ${year === forecastYear ? 'selected' : ''}"><header><b>${year}</b><span class="status-pill ${cls}">${label}</span></header><div>${n}</div><h4>${profile.title}</h4><p>${action.joy || profile.summary}</p><small>Cần tránh: ${action.avoid || profile.caution}</small></article>`;
    }).join('');

    const natalLove = natal.advanced ? `Sao Kim ở ${natal.venus.name}, Nhà ${natal.houses.Venus}; Nhà 7 mang sắc thái ${natal.seventh.name}.` : 'Chưa dùng Cung Mọc và Nhà 7 vì giờ sinh chưa được xác nhận.';
    const natalFamily = natal.advanced ? `Nhà 4 ${natal.fourth.name} mô tả gốc rễ; Nhà 5 ${natal.fifth.name} mô tả sáng tạo, niềm vui và chủ đề con cái trong truyền thống chiêm tinh.` : 'Nhập giờ sinh chính xác để bổ sung Nhà 4 và Nhà 5.';
    const natalCareer = natal.advanced ? `Nhà 10 ${natal.tenth.name}; Sao Mộc ở Nhà ${natal.houses.Jupiter}; Sao Thổ ở Nhà ${natal.houses.Saturn}.` : 'Phần nghề nghiệp đang dùng số học và cung Mặt Trời; chưa dùng Nhà 10.';
    const natalMoney = natal.advanced ? `Nhà 2 ${natal.second.name}; Sao Kim ở Nhà ${natal.houses.Venus}; Sao Mộc ở Nhà ${natal.houses.Jupiter}.` : 'Phần tiền bạc đang dùng số học; nhập giờ sinh để bổ sung Nhà 2.';

    const sourceCards = (X.sourceNotes || []).map(source => `<article><h4>${source.name}</h4><p>${source.scope}</p></article>`).join('');
    const decisionSummary = lastDestinyReport ? [
      destinySummaryCard('marriage', 'CỬA SỔ CAM KẾT'),
      destinySummaryCard('career', 'BƯỚC TIẾN NGHỀ NGHIỆP'),
      destinySummaryCard('startup', 'THỜI ĐIỂM KHỞI NGHIỆP'),
      destinySummaryCard('changeWork', 'ĐỔI VIỆC · ĐỔI VAI TRÒ'),
      destinySummaryCard('relocation', 'DỊCH CHUYỂN · NƠI Ở'),
      destinySummaryCard('money', 'TÀI CHÍNH · TÍCH LŨY')
    ].join('') : '';
    const workProfile = lastDestinyReport?.workProfile;
    const workProfileHtml = workProfile ? `<div class="work-profile-grid">
      ${renderDomainCard('⚙', 'Nhịp làm việc phù hợp', workProfile.pace)}
      ${renderDomainCard('⌘', 'Môi trường nên ưu tiên', workProfile.setting)}
      ${renderDomainCard('♜', 'Quy mô tổ chức', workProfile.organization)}
      ${renderDomainCard('⌂', 'Làm gần hay đi xa', workProfile.location)}
    </div><div class="skill-cloud">${workProfile.traits.map(item => `<span>${item}</span>`).join('')}</div>` : '';
    const destinyTabs = lastDestinyReport ? Object.entries(lastDestinyReport.domains).map(([key, domain], index) => `<button type="button" class="destiny-domain-tab ${index === 1 ? 'active' : ''}" data-destiny-domain="${key}"><span>${domain.icon}</span>${domain.name}</button>`).join('') : '';

    $('#birthResult').classList.remove('empty-state');
    $('#birthResult').innerHTML = `
      <div class="result-toolbar"><span>Hồ sơ cuộc đời 7.0 · ${escapeHtml(name)}</span><button class="ghost-btn mini" type="button" onclick="window.print()">In hồ sơ</button></div>
      <div class="result-hero"><div class="big-symbol">${sign.symbol}</div><div><span class="kicker">${escapeHtml(name.toUpperCase())}</span><h2>${sign.name} · Đường đời ${num.lifePath} · Biểu đạt ${num.expression}</h2><p>Sinh ${formatDate(date)} · ${weekdayName(date)} · ${canchi.label} · ${escapeHtml(location.label)}</p></div></div>
      <section class="accuracy-panel"><div><span class="kicker">ĐỘ SÂU DỮ LIỆU</span><h3>${accuracyScore}/5 lớp đã kích hoạt</h3><p>${location.timeUnknown ? 'Giờ sinh chưa chắc chắn: không dùng Cung Mọc, 12 nhà và mốc theo nhà.' : natal.exact ? 'Đã dùng tên, ngày, giờ, nơi sinh và vị trí hành tinh tính trong trình duyệt.' : 'Đã có giờ và nơi sinh nhưng thư viện thiên văn đang ở chế độ dự phòng.'}</p></div><div class="accuracy-chips">${accuracyParts.map(item => `<span class="${item.ok ? 'ok' : 'off'}">${item.ok ? '✓' : '○'} ${item.label}</span>`).join('')}</div></section>
      <div class="metric-grid"><div class="metric"><small>TUỔI HIỆN TẠI</small><strong>${currentAge}</strong></div><div class="metric"><small>CHƯƠNG HIỆN TẠI</small><strong>${currentPeriod.number}</strong></div><div class="metric"><small>ĐỈNH CAO</small><strong>${currentPinnacle.number}</strong></div><div class="metric"><small>THỬ THÁCH</small><strong>${currentChallenge.number}</strong></div><div class="metric"><small>NĂM ${forecastYear}</small><strong>${yearNumber}</strong></div><div class="metric"><small>NGŨ HÀNH CAN</small><strong>${canchi.element}</strong></div></div>

      <section class="report-section"><div class="report-title"><span>01</span><div><small>TỔNG QUAN TOÀN ĐỜI</small><h3>Sứ mệnh, điểm mạnh và khuôn mẫu cần thay đổi</h3></div></div><p class="lead-reading">${sign.core} Trục Đường đời ${num.lifePath} nhấn mạnh: <strong>${deep.mission || lifeProfile.core}</strong></p><div class="domain-grid">${renderDomainCard('✦', 'Năng lực nổi bật', (deep.gifts || sign.keywords).join(', '))}${renderDomainCard('↗', 'Kiểu bước ngoặt', deep.turning || sign.turning)}${renderDomainCard('◐', 'Điểm dễ vướng', `${deep.shadow || lifeProfile.shadow} ${sign.shadow}`)}${renderDomainCard('⌁', 'Chỉ dẫn phát triển', `${lifeProfile.advice} Hãy dùng các mốc như câu hỏi chuẩn bị, không như định mệnh.`)}</div></section>

      <section class="report-section"><div class="report-title"><span>02</span><div><small>BA CHƯƠNG LỚN</small><h3>Thời kỳ hình thành, tạo dựng và kết tinh</h3></div></div><div class="life-chapter-grid">${periodCards}</div><p class="method-note">Ba Chu kỳ Giai đoạn lấy tháng, ngày và năm sinh làm ba chủ đề dài hạn; tuổi chuyển được trình bày theo phương pháp đang dùng nhất quán trong LinhWinx.</p></section>

      <section class="report-section"><div class="report-title"><span>03</span><div><small>BỐN ĐỈNH CAO & THỬ THÁCH</small><h3>Các chương phát triển chi tiết hơn</h3></div></div><div class="phase-grid">${phaseCards}</div></section>

      <section class="report-section"><div class="report-title"><span>04</span><div><small>MỐC ĐÁNG NHỚ</small><h3>Dòng thời gian từ tuổi trưởng thành đến hậu vận</h3></div></div><div class="milestone-timeline">${milestoneCards}</div><div class="safety-note"><strong>Cách đọc mốc:</strong> “Thận trọng” không có nghĩa chắc chắn gặp tai nạn, bệnh tật hoặc mất mát. Đó là giai đoạn có nhiều thay đổi, trách nhiệm, kết thúc hoặc áp lực biểu tượng; nên kiểm tra hợp đồng, sức khỏe đời sống, dự phòng tài chính và cách phản ứng.</div></section>

      <section class="report-section"><div class="report-title"><span>05</span><div><small>SỰ NGHIỆP & NGHỀ PHÙ HỢP</small><h3>Sáu nhóm nghề được chấm điểm từ nhiều lớp</h3></div></div><div class="career-summary"><p><strong>Phong cách làm việc:</strong> ${lifeProfile.career} ${deep.money || ''}</p><p><strong>Lớp bản đồ sao:</strong> ${natalCareer}</p></div><div class="career-grid">${careerCards}</div><p class="method-note">Điểm phù hợp là điểm tổng hợp biểu tượng, không phải bài kiểm tra năng lực. Kinh nghiệm, học vấn, điều kiện thị trường và sở thích thực tế vẫn quyết định lựa chọn nghề.</p></section>

      <section class="report-section"><div class="report-title"><span>06</span><div><small>TÌNH YÊU · HÔN NHÂN · GIA ĐÌNH</small><h3>Cách yêu, bài học cam kết và chủ đề con cái</h3></div></div><div class="domain-grid">${renderDomainCard('♡', 'Cách yêu', `${deep.love || lifeProfile.love} ${natalLove}`)}${renderDomainCard('⚭', 'Hôn nhân', deep.marriage || 'Sự bền vững đến từ thỏa thuận rõ và giao tiếp nhất quán.')}${renderDomainCard('⌂', 'Gia đình', `${deep.family || ''} ${natalFamily}`)}${renderDomainCard('✿', 'Con cái & vai trò nuôi dưỡng', deep.children || 'Tập trung vào phong cách nuôi dưỡng và môi trường gia đình.', 'LinhWinx không dự đoán số con, giới tính, khả năng sinh sản hay thời điểm mang thai.')}</div></section>

      <section class="report-section"><div class="report-title"><span>07</span><div><small>TIỀN BẠC & NỀN TẢNG</small><h3>Cách tạo, giữ và sử dụng nguồn lực</h3></div></div><div class="domain-grid compact-domains">${renderDomainCard('◈', 'Khuôn mẫu lặp lại tiền bạc', deep.money || lifeProfile.money)}${renderDomainCard('♜', 'Lớp bản đồ sao', natalMoney)}${renderDomainCard('⚠', 'Rủi ro cần quản trị', `${lifeProfile.shadow} Không đưa quyết định đầu tư chỉ dựa trên kết quả này.`)}${renderDomainCard('✓', 'Nguyên tắc thực tế', 'Luôn có quỹ dự phòng, giới hạn nợ, tiêu chí ra quyết định và kiểm tra dữ liệu trước cam kết lớn.')}</div></section>

      <section class="report-section decision-command-center"><div class="report-title"><span>08</span><div><small>LỊCH QUYẾT ĐỊNH 18 NĂM</small><h3>Năm thuận để yêu, cam kết, đổi việc, khởi nghiệp và chuyển nơi ở</h3></div></div><p class="section-intro">Hệ thống xếp hạng từng năm bằng bốn lớp: Năm cá nhân, Đỉnh cao, Chu kỳ Giai đoạn và các góc hợp với bản đồ sao. Đây là gợi ý về thời điểm để chuẩn bị, không phải lời khẳng định chắc chắn sẽ cưới, giàu, sinh con hoặc thành công.</p><div class="decision-summary-grid">${decisionSummary}</div><div class="destiny-domain-tabs">${destinyTabs}</div><div id="destinyExplorer" class="destiny-explorer"></div><div class="safety-note"><strong>Cách đọc:</strong> năm điểm cao phù hợp để chủ động tạo điều kiện; năm điểm thấp phù hợp để rà soát nền tảng, giữ dự phòng và tránh quyết định vì áp lực. Sự kiện thực tế luôn phụ thuộc vào người liên quan, hoàn cảnh, sức khỏe, pháp lý và tài chính.</div></section>

      <section class="report-section"><div class="report-title"><span>09</span><div><small>BẢN ĐỒ MÔI TRƯỜNG NGHỀ NGHIỆP</small><h3>Nên làm kiểu công việc nào, ở môi trường nào</h3></div></div>${workProfileHtml}<div class="career-window-strip"><article><small>Năm thuận phát triển nghề</small><strong>${workProfile?.careerYears.join(' · ') || '—'}</strong></article><article><small>Năm thuận thử khởi nghiệp</small><strong>${workProfile?.startupYears.join(' · ') || '—'}</strong></article><article><small>Năm thuận cân nhắc đi xa</small><strong>${workProfile?.relocationYears.join(' · ') || '—'}</strong></article></div><p class="method-note">“Nên làm ở đâu” được diễn giải theo môi trường và mô hình làm việc, không chỉ định một công ty hoặc thành phố cụ thể. Hãy đối chiếu thu nhập, chi phí sống, thị trường lao động và mạng lưới hỗ trợ.</p></section>

      <section class="report-section"><div class="report-title"><span>10</span><div><small>KẾ HOẠCH 12 THÁNG · ${forecastYear}</small><h3>Ma trận tình cảm, công việc, khởi nghiệp, tiền bạc và gia đình</h3></div></div>${renderMonthlyDecisionMatrix()}</section>

      <section class="report-section"><div class="report-title"><span>11</span><div><small>NĂM ${forecastYear}</small><h3>Năm cá nhân ${yearNumber}: ${yearProfile.title}</h3></div></div><div class="forecast-banner ${statusClass}"><span>${status}</span><p>${yearAction.joy || yearProfile.summary}. Cần tránh: ${yearAction.avoid || yearProfile.caution}.</p></div><div class="quick-windows"><article><h4>Ba tháng thuận lợi nổi bật</h4>${topMonths.map(item => `<p><b>Tháng ${item.month}:</b> ${item.joy}</p>`).join('')}</article><article><h4>Ba giai đoạn cần chậm lại</h4>${cautionMonths.map(item => `<p><b>Tháng ${item.month}:</b> ${item.avoid}</p>`).join('')}</article></div><div class="deep-month-grid">${months.map(renderMonthCard).join('')}</div></section>

      <section class="report-section"><div class="report-title"><span>12</span><div><small>TẦM NHÌN 7 NĂM</small><h3>Từ ${forecastYear - 1} đến ${forecastYear + 5}</h3></div></div><div class="forecast-grid">${fiveYears}</div></section>

      <section class="report-section"><div class="report-title"><span>13</span><div><small>PHÂN TÍCH TÊN KHAI SINH</small><h3>Xu hướng nổi trội và bài học bổ sung</h3></div></div><div class="name-code-grid">${renderDomainCard('★', 'Xu hướng nổi trội', `Số nổi trội trong tên: ${extended.hiddenPassions.join(', ') || 'không có một số duy nhất'}. Đây là nhóm năng lực hoặc cách phản ứng thường xuyên được sử dụng.`)}${renderDomainCard('○', 'Bài học còn thiếu', extended.karmicLessons.length ? `Các giá trị chữ cái chưa xuất hiện: ${extended.karmicLessons.join(', ')}.` : 'Tên có đủ các giá trị 1–9 trong bảng quy đổi.')}${renderDomainCard('↔', 'Mức chênh Đường đời – Biểu đạt', `Độ chênh ${extended.lifeExpressionBridge}: khoảng cách giữa hướng đời và cách thể hiện tài năng.`)}${renderDomainCard('♡', 'Mức chênh Linh hồn – Nhân cách', `Độ chênh ${extended.soulPersonalityBridge}: khoảng cách giữa nhu cầu bên trong và hình ảnh bên ngoài.`)}${renderDomainCard('A', 'Chữ cái đầu', `${extended.cornerstone.letter} · số ${extended.cornerstone.number}: cách bạn thường bắt đầu việc mới.`)}${renderDomainCard('Ω', 'Chữ cái cuối', `${extended.capstone.letter} · số ${extended.capstone.number}: cách bạn có xu hướng hoàn tất và rời một chu kỳ.`)}</div></section>

      <section class="report-section"><div class="report-title"><span>14</span><div><small>PHƯƠNG PHÁP & NGUỒN</small><h3>Nhiều lớp dữ liệu, không tuyên bố định mệnh</h3></div></div><div class="source-grid">${sourceCards}</div><p class="method-note">LinhWinx tổng hợp các hệ thống huyền học truyền thống và viết lại nội dung theo hướng tự chiêm nghiệm. Chiêm tinh và thần số học không phải phương pháp khoa học để dự đoán chắc chắn cuộc đời; các kết quả không thay thế tư vấn y tế, pháp lý, tài chính, tâm lý hoặc quyết định an toàn.</p></section>`;
    renderDestinyExplorer('marriage');
  }

  function renderNumerology(event) {
    event.preventDefault();
    const name = $('#numName').value.trim();
    const dateValue = $('#numDate').value;
    if (!name || !dateValue) return;
    const date = dateAtNoon(dateValue);
    if (date > new Date()) return toast('Ngày sinh không thể ở tương lai.');
    const num = calculateNumerology(name, dateValue);
    saveProfile({ ...loadProfile(), name, date: dateValue });
    syncForms({ name, date: dateValue });

    const cards = [
      ['Đường đời', num.lifePath, 'Hành trình và bài học lớn'],
      ['Ngày sinh', num.birthday, 'Năng lực tự nhiên'],
      ['Thái độ', num.attitude, 'Phản ứng và ấn tượng ban đầu'],
      ['Biểu đạt', num.expression, 'Tài năng và cách đóng góp'],
      ['Linh hồn', num.soul, 'Động cơ sâu bên trong'],
      ['Nhân cách', num.personality, 'Lớp người khác thường cảm nhận'],
      ['Trưởng thành', num.maturity, 'Đặc điểm bộc lộ rõ hơn theo tuổi'],
      ['Cân bằng', num.balance, 'Cách phản ứng khi áp lực']
    ];

    const numberCards = cards.map(([label, number, sub]) => {
      const p = profileForNumber(number);
      return `<article class="number-card"><header><span class="number-badge">${number}</span><div><h3>${label}</h3><small>${sub}</small></div></header><h4>${p.title}</h4><p>${p.core}</p><div class="mini-domains"><span><b>♡</b> ${p.love}</span><span><b>♜</b> ${p.career}</span></div></article>`;
    }).join('');

    const chartOrder = [[3, 6, 9], [2, 5, 8], [1, 4, 7]];
    const birthChart = chartOrder.map(row => row.map(digit => {
      const count = num.digitCounts[digit];
      return `<div class="birth-digit ${count ? 'present' : 'missing'}"><strong>${digit}</strong><span>${count ? String(digit).repeat(count) : '—'}</span><small>${count ? `${count} lần` : 'khuyết'}</small></div>`;
    }).join('')).join('');

    const phaseRows = num.pinnacles.map((phase, idx) => {
      const p = profileForNumber(phase.number);
      const challenge = idx === 2 ? num.challenges[2] : num.challenges[Math.min(idx, 3)];
      const range = phase.endAge === null ? `${phase.startAge}+` : `${phase.startAge}–${phase.endAge}`;
      return `<article class="cycle-row"><div class="cycle-age">${range}<small>tuổi</small></div><div class="cycle-main"><span>Đỉnh cao ${phase.index}</span><h4>${phase.number} · ${p.title}</h4><p>${p.core}</p></div><div class="cycle-challenge"><span>Thử thách ${challenge.number}</span><p>${D.challengeProfiles[challenge.number]}</p></div></article>`;
    }).join('');

    const nineYears = Array.from({ length: 9 }, (_, i) => CURRENT_YEAR + i).map(year => {
      const n = personalYearNumber(dateValue, year);
      const p = D.personalYearProfiles[n];
      const [label, cls] = statusLabel(p.tone);
      return `<article class="forecast-year"><header><b>${year}</b><span class="status-pill ${cls}">${label}</span></header><div>${n}</div><h4>${p.title}</h4><p>${p.summary}</p><small>${p.caution}</small></article>`;
    }).join('');

    const months = Array.from({ length: 12 }, (_, i) => {
      const date = new Date(CURRENT_YEAR, new Date().getMonth() + i, 1);
      const year = date.getFullYear();
      const month = date.getMonth() + 1;
      const n = personalMonthNumber(dateValue, year, month);
      const p = D.personalYearProfiles[n];
      return `<article class="month-card"><span>${formatMonthYear(date)}</span><strong>${n}</strong><h4>${p.title}</h4><p>${p.summary}</p></article>`;
    }).join('');

    $('#numerologyResult').classList.remove('empty-state');
    $('#numerologyResult').innerHTML = `
      <div class="result-hero"><div class="big-symbol">${num.lifePath}</div><div><span class="kicker">BẢN ĐỒ SỐ CỦA ${escapeHtml(name.toUpperCase())}</span><h2>${profileForNumber(num.lifePath).title}</h2><p>Đường đời ${num.lifePath} · Biểu đạt ${num.expression} · Linh hồn ${num.soul}</p></div></div>
      <section class="report-section"><div class="report-title"><span>01</span><div><small>TÁM CHỈ SỐ</small><h3>Cấu trúc tính cách và hành trình</h3></div></div><div class="number-grid">${numberCards}</div></section>
      <section class="report-section"><div class="report-title"><span>02</span><div><small>BIỂU ĐỒ NGÀY SINH</small><h3>Mật độ các con số 1–9</h3></div></div><div class="birth-chart-layout"><div class="birth-chart-grid">${birthChart}</div><div class="chart-observations"><article><h4>Số khuyết</h4><p>${num.missingDigits.length ? num.missingDigits.join(', ') : 'Không có số khuyết.'}</p><small>Số khuyết được dùng như chủ đề cần chủ động rèn luyện, không phải khuyết điểm cố định.</small></article><article><h4>Số lặp</h4><p>${num.repeatedDigits.length ? num.repeatedDigits.join(', ') : 'Không có số lặp từ hai lần.'}</p><small>Số lặp cho thấy một xu hướng được nhấn mạnh; xuất hiện quá nhiều có thể tạo cách phản ứng thiếu cân bằng.</small></article><article><h4>Nợ nghiệp biểu tượng</h4><p>${num.karmicDebts.length ? num.karmicDebts.join(', ') : 'Không xuất hiện 13, 14, 16 hoặc 19 trong các tổng chính.'}</p><small>Đây là thuật ngữ truyền thống của thần số học, không phải phán xét đạo đức.</small></article></div></div></section>
      <section class="report-section"><div class="report-title"><span>03</span><div><small>ĐỈNH CAO & THỬ THÁCH</small><h3>Bốn chương phát triển</h3></div></div><div class="cycle-list">${phaseRows}</div></section>
      <section class="report-section"><div class="report-title"><span>04</span><div><small>CHU KỲ 9 NĂM</small><h3>Từ ${CURRENT_YEAR} đến ${CURRENT_YEAR + 8}</h3></div></div><div class="forecast-grid">${nineYears}</div></section>
      <section class="report-section"><div class="report-title"><span>05</span><div><small>12 THÁNG SẮP TỚI</small><h3>Nhịp tháng cá nhân</h3></div></div><div class="month-timeline">${months}</div></section>
      <div id="compatibilityResult"></div>`;

    if ($('#partnerDate').value) renderCompatibility();
  }

  function compatibilityPairScore(a, b) {
    const x = reduceNumber(a, false);
    const y = reduceNumber(b, false);
    if (x === y) return 82;
    const strong = new Set(['1-3','1-5','1-7','2-4','2-6','2-8','3-5','3-6','3-9','4-6','4-8','5-7','5-9','6-9','7-9']);
    const key = [x, y].sort((m, n) => m - n).join('-');
    if (strong.has(key)) return 78;
    const distance = Math.abs(x - y);
    return Math.max(48, 72 - distance * 3 + ((x + y) % 4) * 2);
  }

  function renderCompatibility() {
    const primaryName = $('#numName').value.trim();
    const primaryDate = $('#numDate').value;
    const partnerDate = $('#partnerDate').value;
    if (!primaryName || !primaryDate || !partnerDate) return toast('Hãy tính bản đồ số chính và nhập ngày sinh người kia.');
    const partnerName = $('#partnerName').value.trim() || 'Người kia';
    const a = calculateNumerology(primaryName, primaryDate).lifePath;
    const b = calculateNumerology(partnerName, partnerDate).lifePath;
    const score = compatibilityPairScore(a, b);
    const pa = profileForNumber(a);
    const pb = profileForNumber(b);
    const level = score >= 80 ? 'Hòa hợp mạnh' : score >= 68 ? 'Có nhiều điểm bổ trợ' : score >= 56 ? 'Cần học cách phối hợp' : 'Khác biệt cần nhiều chủ động';
    const tension = a === b ? 'Hai người dễ hiểu nhịp của nhau nhưng cũng có thể khuếch đại cùng một điểm yếu.' : `Đường đời ${a} thiên về “${pa.title}”, trong khi ${b} thiên về “${pb.title}”. Khác biệt này có thể bổ trợ nếu vai trò và kỳ vọng được nói rõ.`;
    const target = $('#compatibilityResult');
    if (!target) return toast('Hãy bấm “Tính bản đồ số” trước khi xem tương hợp.');
    target.innerHTML = `<section class="report-section compatibility-box"><div class="report-title"><span>♡</span><div><small>TƯƠNG HỢP BIỂU TƯỢNG</small><h3>${escapeHtml(primaryName)} & ${escapeHtml(partnerName)}</h3></div></div><div class="compatibility-score"><strong>${score}%</strong><div><h4>${level}</h4><p>${tension}</p></div></div><div class="domain-grid compact-domains">${renderDomainCard('♡', `Nhu cầu của ${escapeHtml(primaryName)}`, pa.love)}${renderDomainCard('♡', `Nhu cầu của ${escapeHtml(partnerName)}`, pb.love)}${renderDomainCard('↔', 'Điểm cần thống nhất', 'Nhịp giao tiếp, cách dùng tiền, mức độ riêng tư và cách xử lý xung đột nên được nói thành thỏa thuận cụ thể.')} ${renderDomainCard('✦', 'Cách phát triển', 'Dùng khác biệt như phân công thế mạnh thay vì bằng chứng rằng một người đúng và một người sai.')}</div><p class="method-note">Điểm phần trăm chỉ là chỉ báo vui dựa trên hai số Đường đời, không đo chất lượng thật của một mối quan hệ.</p></section>`;
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function secureRandom(max) {
    if (window.crypto?.getRandomValues) {
      const arr = new Uint32Array(1);
      window.crypto.getRandomValues(arr);
      return arr[0] % max;
    }
    return Math.floor(Math.random() * max);
  }

  function buildTarotDeck() {
    const majors = D.majorTarot.map(card => ({ ...card, arcana: 'Ẩn chính' }));
    const minors = [];
    Object.entries(D.tarotSuits).forEach(([suitKey, suit]) => {
      D.tarotRanks.forEach(rank => {
        minors.push({
          roman: rank.roman,
          name: `${rank.label} ${suit.name}`,
          symbol: suit.symbol,
          keywords: [suit.element, rank.label.toLowerCase(), suit.theme.split(',')[0]],
          upright: `${rank.upright}, thể hiện qua lĩnh vực ${suit.theme}.`,
          reversed: `${rank.reversed}, đặc biệt trong chủ đề ${suit.theme}.`,
          love: `${rank.upright}; trong tình cảm, lá bài nhấn mạnh ${suit.love}.`,
          career: `${rank.upright}; trong sự nghiệp, trọng tâm là ${suit.career}.`,
          money: `Về nguồn lực, lá bài liên hệ với ${suit.money}.`,
          caution: `${suit.caution}; khi ngược, xu hướng này dễ rõ hơn.`,
          advice: rank.advice,
          arcana: `Ẩn phụ · ${suit.element}`,
          suit: suitKey
        });
      });
    });
    return [...majors, ...minors];
  }

  const tarotDeck = buildTarotDeck();

  const spreadPositions = {
    1: ['Trọng tâm'],
    3: ['Nền quá khứ', 'Hiện trạng', 'Hướng phát triển'],
    5: ['Tình huống', 'Trở ngại', 'Nguồn lực', 'Lời khuyên', 'Xu hướng nếu giữ hướng hiện tại'],
    7: ['Bạn lúc này', 'Điều đã tạo nền', 'Điều đang hỗ trợ', 'Điều đang cản', 'Tình yêu & quan hệ', 'Sự nghiệp & nguồn lực', 'Hướng tổng hợp']
  };

  function cardTopicText(card, topic, reversed) {
    const base = reversed ? card.reversed : card.upright;
    if (topic === 'love') return `${base} ${card.love}`;
    if (topic === 'career') return `${base} ${card.career}`;
    if (topic === 'money') return `${base} ${card.money || card.career}`;
    if (topic === 'decision') return `${base} Hãy đối chiếu lựa chọn với dữ kiện, giá trị và cái giá dài hạn.`;
    return base;
  }

  function drawTarot() {
    const count = Number($('#tarotSpread').value);
    const topic = $('#tarotTopic').value;
    const question = $('#tarotQuestion').value.trim() || 'Thông điệp nào giúp tôi nhìn rõ giai đoạn này?';
    const pool = [...tarotDeck];
    const drawn = [];
    for (let i = 0; i < count; i += 1) {
      const index = secureRandom(pool.length);
      const card = pool.splice(index, 1)[0];
      drawn.push({ ...card, isReversed: secureRandom(2) === 1 });
    }
    const positions = spreadPositions[count];
    const majors = drawn.filter(c => c.arcana === 'Ẩn chính').length;
    const suitCounts = drawn.reduce((acc, c) => { if (c.suit) acc[c.suit] = (acc[c.suit] || 0) + 1; return acc; }, {});
    const dominantSuit = Object.entries(suitCounts).sort((a, b) => b[1] - a[1])[0]?.[0];
    const synthesis = majors >= Math.ceil(count / 2)
      ? 'Nhiều lá Ẩn chính cho thấy câu hỏi đang chạm một chủ đề phát triển lớn hơn sự kiện trước mắt.'
      : dominantSuit ? `Bộ ${D.tarotSuits[dominantSuit].name} xuất hiện nổi bật, nhấn mạnh ${D.tarotSuits[dominantSuit].theme}.` : 'Trải bài không bị một nhóm thông điệp lấn át; hãy chú ý thông điệp lặp lại giữa các vị trí.';

    $('#tarotTable').innerHTML = `<div class="tarot-results"><div class="question-banner">“${escapeHtml(question)}”</div><div class="reading-summary"><strong>Tổng hợp trải bài</strong><p>${synthesis}</p></div><div class="draw-grid" style="--draw-count:${Math.min(count, 4)}">${drawn.map((card, idx) => `
      <article class="draw-item">
        <div class="tarot-card-visual ${card.isReversed ? 'reversed' : ''}" style="animation-delay:${idx * 100}ms"><span class="roman">${card.roman}</span><span class="tarot-symbol">${card.symbol}</span><span class="tarot-name">${card.name}</span></div>
        <span class="position">${positions[idx].toUpperCase()} · ${card.arcana.toUpperCase()}</span>
        <h3>${card.name} ${card.isReversed ? '· Ngược' : '· Xuôi'}</h3>
        <div class="tag-row centered">${card.keywords.map(k => `<span class="tag">${k}</span>`).join('')}</div>
        <p class="tarot-main">${cardTopicText(card, topic, card.isReversed)}</p>
        <div class="tarot-detail"><p><strong>♡ Tình yêu:</strong> ${card.love}</p><p><strong>♜ Sự nghiệp:</strong> ${card.career}</p><p><strong>◈ Tài chính:</strong> ${card.money || card.career}</p><p><strong>⚠ Cần lưu ý:</strong> ${card.caution}</p></div>
        <p class="tarot-advice"><strong>Hành động:</strong> ${card.advice}</p>
      </article>`).join('')}</div><div class="safety-note"><strong>Cách dùng kết quả:</strong> Tarot phù hợp để gợi mở câu hỏi và nhận ra những khuôn mẫu đang lặp lại. Không dùng lá bài để xác nhận chắc chắn phản bội, bệnh tật, tai nạn, mang thai, kiện tụng hoặc quyết định tài chính.</div></div>`;
  }

  let faceObjectUrl = null;
  function showFacePhoto(file) {
    if (!file.type.startsWith('image/')) return toast('Vui lòng chọn một tệp ảnh JPG, PNG hoặc WebP.');
    if (file.size > 10 * 1024 * 1024) return toast('Ảnh nên nhỏ hơn 10 MB.');
    if (faceObjectUrl) URL.revokeObjectURL(faceObjectUrl);
    faceObjectUrl = URL.createObjectURL(file);
    $('#facePreview').src = faceObjectUrl;
    $('#facePreviewWrap').classList.remove('hidden');
    window.LW_FACE_AI?.reset?.();
  }
  function clearFacePhoto() {
    if (faceObjectUrl) URL.revokeObjectURL(faceObjectUrl);
    faceObjectUrl = null;
    $('#facePhoto').value = '';
    $('#facePreview').removeAttribute('src');
    $('#facePreviewWrap').classList.add('hidden');
    window.LW_FACE_AI?.reset?.();
  }

  function selectedFaceFeatures() {
    const ids = [
      'faceShape', 'symmetry', 'thirds', 'foreheadWidth', 'foreheadHeight', 'browShape', 'browSpacing', 'browDensity',
      'eyeShape', 'eyeSize', 'eyeSpacing', 'eyeTilt', 'noseWidth', 'noseLength', 'mouthWidth', 'lipFullness',
      'mouthCorner', 'jawWidth', 'chinShape'
    ];
    return Object.fromEntries(ids.map(id => [id, $(`#${id}`)?.value]).filter(([, value]) => value));
  }

  function uniqueSentences(items, max = 6) {
    const seen = new Set();
    return items.filter(Boolean).filter(text => {
      const key = text.trim().toLowerCase();
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    }).slice(0, max);
  }

  function faceDomainCard(icon, title, items, note = '') {
    const content = uniqueSentences(items, 7);
    return `<article class="face-domain-card"><header><span>${icon}</span><h4>${title}</h4></header><ul>${content.map(text => `<li>${text}</li>`).join('')}</ul>${note ? `<small>${note}</small>` : ''}</article>`;
  }

  function renderFace(event) {
    event.preventDefault();
    const FD = window.LW_FACE_DATA;
    if (!FD) return toast('Không tải được dữ liệu nhân tướng học.');
    const meta = window.LW_FACE_AI?.getAnalysisMeta?.() || { mode: 'manual', engine: 'Xác nhận thủ công' };
    if (meta.mode === 'pending') return toast('Hãy quét ảnh hoặc mở chế độ nhập tay trước khi tạo luận giải.');

    const values = selectedFaceFeatures();
    const selected = Object.entries(values).map(([key, value]) => ({
      key,
      value,
      feature: FD.featureLabels[key] || key,
      ...(FD.traits[key]?.[value] || {})
    })).filter(item => item.label);

    const profile = loadProfile();
    const displayName = profile.name?.trim() || 'Người xem';
    const byKey = Object.fromEntries(selected.map(item => [item.key, item]));
    const zones = {
      upper: ['foreheadWidth', 'foreheadHeight', 'browShape', 'browSpacing', 'browDensity'],
      middle: ['eyeShape', 'eyeSize', 'eyeSpacing', 'eyeTilt', 'noseWidth', 'noseLength'],
      lower: ['mouthWidth', 'lipFullness', 'mouthCorner', 'jawWidth', 'chinShape']
    };
    const allKeys = ['faceShape', 'symmetry', 'thirds'];
    const entriesFor = keys => keys.map(key => byKey[key]).filter(Boolean);
    const allEntries = selected;
    const confidenceFor = key => {
      const badge = document.querySelector(`[data-confidence-for="${key}"]`);
      return badge?.textContent || (meta.mode === 'manual' ? 'Tự chọn' : '—');
    };

    const traitRows = entries => entries.map(item => `
      <div class="face-confirmed-trait"><div><small>${item.feature}</small><strong>${item.label}</strong></div><span>${confidenceFor(item.key)}</span><p>${item.core}</p></div>`).join('');

    const zoneCard = (key, title, ages, theme) => {
      const entries = [...entriesFor(allKeys), ...entriesFor(zones[key])];
      return `<article class="face-zone deep-zone"><header><span>${ages}</span><div><small>${theme}</small><h3>${title}</h3></div></header><div class="confirmed-trait-list">${traitRows(entries)}</div><div class="zone-guidance"><p><strong>Công việc:</strong> ${uniqueSentences(entries.map(item => item.career), 4).join(' ')}</p><p><strong>Tình cảm:</strong> ${uniqueSentences(entries.map(item => item.love), 4).join(' ')}</p><p><strong>Điểm cần lưu ý:</strong> ${uniqueSentences(entries.map(item => item.caution), 4).join(' ')}</p></div></article>`;
    };

    const ageTimeline = FD.ageMap.map(period => {
      const entries = entriesFor(period.keys);
      return `<article class="face-age-card"><header><strong>${period.ages}</strong><span>${period.region}</span></header><h4>${period.theme}</h4><p>${uniqueSentences(entries.map(item => item.core), 3).join(' ') || 'Dữ liệu vùng này được đọc cùng tổng thể khuôn mặt.'}</p><div><b>Xu hướng thuận:</b> ${uniqueSentences(entries.map(item => item.advice), 2).join(' ')}</div><div><b>Cần tránh:</b> ${uniqueSentences(entries.map(item => item.caution), 2).join(' ')}</div></article>`;
    }).join('');

    const aiSummary = meta.mode === 'ai'
      ? `<span class="analysis-mode ai">Phân tích điểm mốc khuôn mặt</span><span>${escapeHtml(meta.engine)}</span><span>Chất lượng ảnh ${meta.quality?.score ?? '—'}/100</span>`
      : '<span class="analysis-mode manual">Nhập thủ công</span><span>Người dùng tự xác nhận đặc điểm</span>';

    const mainSummary = uniqueSentences([
      byKey.faceShape?.core,
      byKey.thirds?.core,
      byKey.symmetry?.core,
      byKey.eyeShape?.core,
      byKey.noseWidth?.core,
      byKey.jawWidth?.core
    ], 6).join(' ');

    const careerKeys = ['faceShape','thirds','foreheadWidth','browShape','eyeShape','noseWidth','noseLength','jawWidth'];
    const moneyKeys = ['faceShape','noseWidth','noseLength','mouthWidth','jawWidth','chinShape'];
    const loveKeys = ['faceShape','eyeShape','eyeSize','eyeTilt','lipFullness','mouthCorner','chinShape'];
    const familyKeys = ['thirds','browDensity','eyeSize','lipFullness','jawWidth','chinShape'];
    const cautionKeys = ['faceShape','symmetry','foreheadHeight','browSpacing','eyeSpacing','eyeTilt','mouthCorner','jawWidth'];

    $('#faceResult').classList.remove('empty-state');
    $('#faceResult').innerHTML = `
      <div class="result-hero face-result-hero"><div class="big-symbol">◉</div><div><span class="kicker">BẢN NHÂN TƯỚNG AI · LINHWINX 4.1</span><h2>${escapeHtml(displayName)} · Bản đồ đường nét đã xác nhận</h2><p>Kết quả chỉ được tạo sau khi người dùng xác nhận các đặc điểm AI đo hoặc tự chọn.</p></div></div>
      <div class="analysis-meta">${aiSummary}</div>
      <div class="safety-note"><strong>Giới hạn bắt buộc:</strong> AI chỉ đo hình học khuôn mặt. Phần luận giải phía dưới là liên tưởng của nhân tướng học truyền thống, không thể xác định chắc chắn tính cách, đạo đức, bệnh tật, tai nạn, hôn nhân, con cái hay tương lai. Không dùng kết quả để đưa ra quyết định y tế, pháp lý, tài chính hoặc đánh giá người khác.</div>

      <section class="report-section"><div class="report-title"><span>✦</span><div><small>TỔNG THỂ</small><h3>Tổng quan tướng diện biểu tượng</h3></div></div><p class="lead-reading">${mainSummary}</p><div class="face-feature-summary">${selected.map(item => `<span><small>${item.feature}</small><b>${item.label}</b></span>`).join('')}</div></section>

      <section class="report-section"><div class="report-title"><span>Ⅰ</span><div><small>BA GIAI ĐOẠN</small><h3>Tiền vận · Trung vận · Hậu vận</h3></div></div><div class="face-zone-stack">
        ${zoneCard('upper', 'Thượng đình', '0–30 tuổi', 'HỌC TẬP · NỀN TẢNG · ĐỊNH HƯỚNG')}
        ${zoneCard('middle', 'Trung đình', '31–50 tuổi', 'SỰ NGHIỆP · NGUỒN LỰC · QUAN HỆ XÃ HỘI')}
        ${zoneCard('lower', 'Hạ đình', '51 tuổi trở đi', 'CAM KẾT · GIA ĐÌNH · THÀNH QUẢ TÍCH LŨY')}
      </div></section>

      <section class="report-section"><div class="report-title"><span>☼</span><div><small>CÁC LĨNH VỰC</small><h3>Sự nghiệp, tài chính, tình cảm và gia đình</h3></div></div><div class="face-domain-grid">
        ${faceDomainCard('♜', 'Sự nghiệp & nghề nghiệp', entriesFor(careerKeys).map(item => item.career), 'Đây là định hướng biểu tượng, không phải kiểm tra năng lực nghề nghiệp.')}
        ${faceDomainCard('◈', 'Tài chính & nguồn lực', entriesFor(moneyKeys).map(item => item.money), 'Không phải khuyến nghị đầu tư hoặc cam kết tài chính.')}
        ${faceDomainCard('♡', 'Tình yêu & hôn nhân', entriesFor(loveKeys).map(item => item.love), 'Không dùng khuôn mặt để kết luận chung thủy, ly hôn hoặc thời điểm kết hôn.')}
        ${faceDomainCard('⌂', 'Gia đình & con cái', entriesFor(familyKeys).map(item => item.family), 'Không dự đoán khả năng sinh sản, số lượng hay giới tính con.')}
        ${faceDomainCard('⚠', 'Biến động cần tránh', entriesFor(cautionKeys).map(item => item.caution), '“Cần tránh” là lời nhắc hành vi, không phải dự báo tai họa.')}
        ${faceDomainCard('→', 'Hướng phát triển', allEntries.map(item => item.advice), 'Hãy chọn 1–2 gợi ý phù hợp với hoàn cảnh thực tế.')}
      </div></section>

      <section class="report-section"><div class="report-title"><span>∞</span><div><small>BẢN ĐỒ TUỔI BIỂU TƯỢNG</small><h3>Các chặng đời theo vùng khuôn mặt</h3></div></div><p class="section-intro">Bản đồ tuổi dưới đây là cách phân vùng dân gian, không phải lịch sự kiện chắc chắn. Mỗi giai đoạn nên được đối chiếu với ngày sinh, hoàn cảnh sống và lựa chọn cá nhân.</p><div class="face-age-timeline">${ageTimeline}</div></section>

      <section class="report-section"><div class="report-title"><span>⌁</span><div><small>MINH BẠCH</small><h3>Cách LinhWinx tạo kết quả</h3></div></div><div class="source-grid"><article><h4>1. Nhận diện hình học</h4><p>MediaPipe xác định các điểm mốc trên khuôn mặt. LinhWinx tính tỷ lệ tương đối để gợi ý dáng mặt và đường nét.</p></article><article><h4>2. Người dùng xác nhận</h4><p>Mọi đặc điểm đều có thể sửa. Các yếu tố như ánh sáng, góc chụp, biểu cảm và tóc có thể làm AI nhận diện sai.</p></article><article><h4>3. Luật diễn giải truyền thống</h4><p>Sau khi xác nhận, ứng dụng đối chiếu các lựa chọn với kho dữ liệu nhân tướng học được viết lại theo hướng trung tính.</p></article><article><h4>4. Không chấm điểm con người</h4><p>Ứng dụng không nhận diện danh tính, giới tính, sắc tộc, tuổi, bệnh tật, đạo đức hoặc độ thông minh từ ảnh.</p></article></div></section>`;
  }

  function normalizeDegrees(value) { return ((value % 360) + 360) % 360; }
  function degToRad(value) { return value * Math.PI / 180; }
  function radToDeg(value) { return value * 180 / Math.PI; }
  function angularDistance(a, b) {
    const d = Math.abs(normalizeDegrees(a) - normalizeDegrees(b));
    return Math.min(d, 360 - d);
  }

  function signFromLongitude(lon) {
    const index = Math.floor(normalizeDegrees(lon) / 30);
    const order = ['Bạch Dương', 'Kim Ngưu', 'Song Tử', 'Cự Giải', 'Sư Tử', 'Xử Nữ', 'Thiên Bình', 'Bọ Cạp', 'Nhân Mã', 'Ma Kết', 'Bảo Bình', 'Song Ngư'];
    const symbols = ['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
    return { name: order[index], symbol: symbols[index], degree: normalizeDegrees(lon) % 30, index, profile: D.zodiacSigns.find(s => s.name === order[index]) };
  }

  function utcDateFromInputs(dateValue, timeValue, timezone) {
    const { year, month, day } = parseDateParts(dateValue);
    const [hour, minute] = timeValue.split(':').map(Number);
    return new Date(Date.UTC(year, month - 1, day, hour - timezone, minute));
  }

  function julianDaysSinceJ2000(date) {
    return (date.getTime() - Date.UTC(2000, 0, 1, 12)) / 86400000;
  }

  function fallbackPlanetLongitudes(date) {
    const n = julianDaysSinceJ2000(date);
    const g = degToRad(normalizeDegrees(357.528 + 0.9856003 * n));
    const sun = normalizeDegrees(280.460 + 0.9856474 * n + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g));
    const moonAnomaly = degToRad(normalizeDegrees(134.963 + 13.064993 * n));
    const moon = normalizeDegrees(218.316 + 13.176396 * n + 6.289 * Math.sin(moonAnomaly));
    return {
      Sun: sun, Moon: moon,
      Mercury: normalizeDegrees(252.251 + 4.09233445 * n),
      Venus: normalizeDegrees(181.980 + 1.60213034 * n),
      Mars: normalizeDegrees(355.433 + 0.52402068 * n),
      Jupiter: normalizeDegrees(34.351 + 0.0830853 * n),
      Saturn: normalizeDegrees(50.077 + 0.03344414 * n),
      Uranus: normalizeDegrees(314.055 + 0.01172834 * n),
      Neptune: normalizeDegrees(304.348 + 0.00598103 * n),
      Pluto: normalizeDegrees(238.929 + 0.003964 * n)
    };
  }

  function astronomyPlanetLongitudes(date) {
    const A = window.Astronomy;
    if (!A?.Body || !A?.GeoVector || !A?.Ecliptic) throw new Error('Astronomy Engine chưa sẵn sàng');
    const output = { Sun: A.SunPosition(date).elon, Moon: A.EclipticGeoMoon(date).lon };
    ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'].forEach(name => {
      output[name] = A.Ecliptic(A.GeoVector(A.Body[name], date, true)).elon;
    });
    return output;
  }

  function getPlanetLongitudes(date) {
    try { return { positions: astronomyPlanetLongitudes(date), exact: true }; }
    catch { return { positions: fallbackPlanetLongitudes(date), exact: false }; }
  }

  function approximateAscendant(date, latitude, longitude) {
    let siderealDegrees;
    if (window.Astronomy?.SiderealTime) siderealDegrees = window.Astronomy.SiderealTime(date) * 15 + longitude;
    else siderealDegrees = 280.46061837 + 360.98564736629 * julianDaysSinceJ2000(date) + longitude;
    const theta = degToRad(normalizeDegrees(siderealDegrees));
    const phi = degToRad(latitude);
    const epsilon = degToRad(23.4393);
    const asc = radToDeg(Math.atan2(-Math.cos(theta), Math.sin(theta) * Math.cos(epsilon) + Math.tan(phi) * Math.sin(epsilon)));
    return normalizeDegrees(asc);
  }

  function houseFromLongitude(lon, ascendant) {
    return Math.floor(normalizeDegrees(lon - ascendant) / 30) + 1;
  }

  function findAspects(positions) {
    const entries = Object.entries(positions);
    const aspects = [];
    for (let i = 0; i < entries.length; i += 1) {
      for (let j = i + 1; j < entries.length; j += 1) {
        const [aName, aLon] = entries[i];
        const [bName, bLon] = entries[j];
        const distance = angularDistance(aLon, bLon);
        for (const type of D.aspectTypes) {
          const orb = Math.abs(distance - type.angle);
          if (orb <= type.orb) {
            aspects.push({ aName, bName, ...type, orb });
            break;
          }
        }
      }
    }
    return aspects.sort((a, b) => a.orb - b.orb);
  }

  function buildZodiacWheel(positions, ascendant) {
    const cx = 250, cy = 250, outer = 220, inner = 154;
    const signSymbols = ['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
    const signLines = [], houseLines = [], labels = [];
    for (let i = 0; i < 12; i += 1) {
      const angle = degToRad(i * 30 - 90);
      signLines.push(`<line class="wheel-line" x1="${cx + inner * Math.cos(angle)}" y1="${cy + inner * Math.sin(angle)}" x2="${cx + outer * Math.cos(angle)}" y2="${cy + outer * Math.sin(angle)}"/>`);
      const labelAngle = degToRad(i * 30 + 15 - 90);
      labels.push(`<text class="sign-label" x="${cx + 188 * Math.cos(labelAngle)}" y="${cy + 188 * Math.sin(labelAngle)}">${signSymbols[i]}</text>`);
      const houseAngle = degToRad(normalizeDegrees(ascendant + i * 30) - 90);
      houseLines.push(`<line class="house-line" x1="${cx + 72 * Math.cos(houseAngle)}" y1="${cy + 72 * Math.sin(houseAngle)}" x2="${cx + inner * Math.cos(houseAngle)}" y2="${cy + inner * Math.sin(houseAngle)}"/><text class="house-label" x="${cx + 111 * Math.cos(houseAngle + degToRad(15))}" y="${cy + 111 * Math.sin(houseAngle + degToRad(15))}">${i + 1}</text>`);
    }
    const pointParts = Object.entries(D.planetInfo).map(([key, info], idx) => {
      const lon = positions[key];
      const angle = degToRad(lon - 90);
      const r = 138 - (idx % 4) * 11;
      const x = cx + r * Math.cos(angle), y = cy + r * Math.sin(angle);
      return `<circle class="planet-dot" cx="${x}" cy="${y}" r="12"/><text class="planet-label" x="${x}" y="${y + 1}">${info.glyph}</text>`;
    }).join('');
    const ascAngle = degToRad(ascendant - 90);
    return `<svg class="zodiac-wheel" viewBox="0 0 500 500" role="img" aria-label="Vòng hoàng đạo, 12 nhà và vị trí hành tinh"><circle class="wheel-ring" cx="250" cy="250" r="220"/><circle class="wheel-ring" cx="250" cy="250" r="154"/><circle class="wheel-ring" cx="250" cy="250" r="72"/>${signLines.join('')}${labels.join('')}${houseLines.join('')}<line x1="${cx + 72 * Math.cos(ascAngle)}" y1="${cy + 72 * Math.sin(ascAngle)}" x2="${cx + 220 * Math.cos(ascAngle)}" y2="${cy + 220 * Math.sin(ascAngle)}" stroke="#9de2c2" stroke-width="3"/><text x="250" y="254" text-anchor="middle" fill="#e8c873" font-size="26">LW</text>${pointParts}</svg>`;
  }

  function aspectNarrative(aspect) {
    const a = D.planetInfo[aspect.aName];
    const b = D.planetInfo[aspect.bName];
    return `${a.vi} ${aspect.glyph} ${b.vi}: ${aspect.meaning}. Chủ đề kết hợp ${a.function} với ${b.function}.`;
  }

  function transitForecast(natalPositions, ascendant, exact) {
    const natalPoints = { Sun: natalPositions.Sun, Moon: natalPositions.Moon, Venus: natalPositions.Venus, Mars: natalPositions.Mars, Asc: ascendant };
    const transitPlanets = ['Venus', 'Mars', 'Jupiter', 'Saturn'];
    const today = new Date();
    return Array.from({ length: 12 }, (_, i) => {
      const date = new Date(Date.UTC(today.getFullYear(), today.getMonth() + i, 15, 12));
      const { positions } = exact ? getPlanetLongitudes(date) : { positions: fallbackPlanetLongitudes(date) };
      const candidates = [];
      transitPlanets.forEach(tp => {
        Object.entries(natalPoints).forEach(([np, natalLon]) => {
          const dist = angularDistance(positions[tp], natalLon);
          D.aspectTypes.forEach(type => {
            const orb = Math.abs(dist - type.angle);
            if (orb <= Math.min(type.orb, 6)) candidates.push({ tp, np, type, orb });
          });
        });
      });
      candidates.sort((a, b) => a.orb - b.orb);
      const best = candidates[0];
      if (!best) return { date, tone: 'balanced', title: 'Tháng cân bằng', text: 'Không có góc hợp nổi bật trong mô hình rút gọn; phù hợp duy trì kế hoạch và quan sát nhịp thực tế.' };
      const positivePlanet = ['Venus', 'Jupiter'].includes(best.tp);
      let tone = best.type.tone === 'challenge' ? 'caution' : positivePlanet ? 'opportunity' : 'balanced';
      if (best.tp === 'Saturn' && best.type.tone !== 'support') tone = 'caution';
      const planetName = D.planetInfo[best.tp].vi;
      const pointName = best.np === 'Asc' ? 'Điểm Mọc' : D.planetInfo[best.np].vi;
      const messages = {
        Venus: 'nhấn mạnh quan hệ, thẩm mỹ, khả năng kết nối và cách sử dụng nguồn lực',
        Mars: 'tăng động lực, cạnh tranh và nhu cầu hành động; nên quản lý phản ứng nóng',
        Jupiter: 'mở rộng cơ hội, học hỏi và niềm tin; cần tránh hứa hoặc mở rộng quá mức',
        Saturn: 'đòi hỏi kỷ luật, ranh giới và trách nhiệm; tiến bộ có thể chậm nhưng bền'
      };
      return { date, tone, title: `${planetName} ${best.type.glyph} ${pointName}`, text: `${messages[best.tp]}. Độ lệch biểu tượng ${best.orb.toFixed(1)}°.` };
    });
  }

  function renderChart(event) {
    event.preventDefault();
    const dateValue = $('#chartDate').value;
    const timeValue = $('#chartTime').value;
    const timezone = Number($('#chartTimezone').value);
    if (!dateValue || !timeValue) return;
    let latitude, longitude;
    const cityValue = $('#chartCity').value;
    if (cityValue === 'manual') {
      latitude = Number($('#chartLat').value);
      longitude = Number($('#chartLon').value);
    } else [latitude, longitude] = cityValue.split(',').map(Number);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return toast('Tọa độ chưa hợp lệ.');

    const utcDate = utcDateFromInputs(dateValue, timeValue, timezone);
    const { positions, exact } = getPlanetLongitudes(utcDate);
    const ascendant = approximateAscendant(utcDate, latitude, longitude);
    const houses = Object.fromEntries(Object.entries(positions).map(([key, lon]) => [key, houseFromLongitude(lon, ascendant)]));
    const aspects = findAspects(positions);
    const sun = signFromLongitude(positions.Sun);
    const moon = signFromLongitude(positions.Moon);
    const asc = signFromLongitude(ascendant);
    const venus = signFromLongitude(positions.Venus);
    const mars = signFromLongitude(positions.Mars);
    const secondSign = signFromLongitude(ascendant + 30);
    const sixthSign = signFromLongitude(ascendant + 150);
    const seventhSign = signFromLongitude(ascendant + 180);
    const tenthSign = signFromLongitude(ascendant + 270);
    const forecast = transitForecast(positions, ascendant, exact);

    const planetRows = Object.entries(D.planetInfo).map(([key, info]) => {
      const sign = signFromLongitude(positions[key]);
      return `<div class="planet-row"><span>${info.glyph}</span><div><strong>${info.vi}</strong><small>${info.function}</small></div><b>${sign.symbol} ${sign.name} ${sign.degree.toFixed(1)}° · Nhà ${houses[key]}</b></div>`;
    }).join('');

    const aspectRows = aspects.slice(0, 12).map(a => `<article class="aspect-row ${a.tone}"><span>${a.glyph}</span><div><h4>${D.planetInfo[a.aName].vi} ${a.name.toLowerCase()} ${D.planetInfo[a.bName].vi}</h4><p>${aspectNarrative(a)}</p></div><b>${a.orb.toFixed(1)}°</b></article>`).join('') || '<p class="method-note">Không có góc hợp chính trong ngưỡng orb đang dùng.</p>';

    const loveAspects = aspects.filter(a => ['Venus', 'Moon', 'Mars'].includes(a.aName) || ['Venus', 'Moon', 'Mars'].includes(a.bName)).slice(0, 2).map(aspectNarrative).join(' ');
    const careerAspects = aspects.filter(a => ['Sun', 'Saturn', 'Jupiter', 'Mars'].includes(a.aName) || ['Sun', 'Saturn', 'Jupiter', 'Mars'].includes(a.bName)).slice(0, 2).map(aspectNarrative).join(' ');

    const forecastCards = forecast.map(item => {
      const [label, cls] = statusLabel(item.tone);
      return `<article class="transit-card"><header><span>${formatMonthYear(item.date)}</span><b class="status-pill ${cls}">${label}</b></header><h4>${item.title}</h4><p>${item.text}</p></article>`;
    }).join('');

    $('#chartResult').innerHTML = `
      <div class="natal-header"><div><span class="kicker">BẦU TRỜI LÚC SINH · ${formatDate(dateAtNoon(dateValue))} · ${timeValue}</span><h2>Bản đồ sao theo hệ nhà bằng nhau</h2><p>Tọa độ ${latitude.toFixed(4)}, ${longitude.toFixed(4)} · UTC${timezone >= 0 ? '+' : ''}${timezone}</p></div><span class="engine-badge ${exact ? '' : 'fallback'}">${exact ? '● Astronomy Engine' : '◐ Chế độ minh họa ngoại tuyến'}</span></div>
      <div class="big-three"><div><small>MẶT TRỜI · BẢN SẮC</small><strong>${sun.symbol} ${sun.name}</strong></div><div><small>MẶT TRĂNG · CẢM XÚC</small><strong>${moon.symbol} ${moon.name}</strong></div><div><small>ĐIỂM MỌC GẦN ĐÚNG</small><strong>${asc.symbol} ${asc.name}</strong></div></div>
      <div class="natal-body"><div class="zodiac-wheel-wrap">${buildZodiacWheel(positions, ascendant)}</div><div class="planet-list">${planetRows}</div></div>
      <section class="report-section"><div class="report-title"><span>01</span><div><small>BA LỚP CỐT LÕI</small><h3>Bản sắc, cảm xúc và cách xuất hiện</h3></div></div><div class="domain-grid compact-domains">${renderDomainCard('☉', `Mặt Trời ${sun.name}`, sun.profile.core)}${renderDomainCard('☾', `Mặt Trăng ${moon.name}`, moon.profile.wellbeing)}${renderDomainCard('↑', `Điểm Mọc ${asc.name}`, `Cách bạn bước vào tình huống mới mang sắc thái ${asc.profile.keywords.join(', ')}. ${asc.profile.core}`)}${renderDomainCard('✦', 'Tổng hợp', `Bản sắc ${sun.name} cần hòa với nhu cầu cảm xúc ${moon.name} và phong cách thể hiện ${asc.name}. Mâu thuẫn giữa ba lớp thường là nơi phát triển mạnh nhất.`)}</div></section>
      <section class="report-section"><div class="report-title"><span>02</span><div><small>TÌNH YÊU · SỰ NGHIỆP · TIỀN BẠC · NHỊP SỐNG</small><h3>Bốn trục đời sống</h3></div></div><div class="domain-grid">
        ${renderDomainCard('♡', `Tình yêu: Sao Kim ${venus.name} · Nhà ${houses.Venus}`, `${venus.profile.love} Cung trên Nhà 7 là ${seventhSign.name}, gợi kiểu đối tác hoặc phẩm chất quan hệ bạn học cách cân bằng. ${loveAspects}`)}
        ${renderDomainCard('♜', `Sự nghiệp: Nhà 10 ${tenthSign.name}`, `${tenthSign.profile.career} Sao Thổ ở Nhà ${houses.Saturn} cho biết lĩnh vực cần kỷ luật; Sao Mộc ở Nhà ${houses.Jupiter} cho biết nơi dễ mở rộng. ${careerAspects}`)}
        ${renderDomainCard('◈', `Tiền bạc: Nhà 2 ${secondSign.name}`, `${secondSign.profile.money} Nhà 8 đối diện mô tả tài chính chung, nợ, đầu tư và sự phụ thuộc nguồn lực; nên dùng kết quả như câu hỏi quản trị, không phải khuyến nghị đầu tư.`)}
        ${renderDomainCard('✚', `Nhịp sống: Nhà 6 ${sixthSign.name}`, `${sixthSign.profile.wellbeing} Sao Hỏa ${mars.name} ở Nhà ${houses.Mars} cho biết lĩnh vực dễ có động lực hành động mạnh hơn.`, 'Không phải chẩn đoán y tế.')}
      </div></section>
      <section class="report-section"><div class="report-title"><span>03</span><div><small>GÓC HỢP</small><h3>Các dòng hỗ trợ và ma sát nổi bật</h3></div></div><div class="aspect-list">${aspectRows}</div></section>
      <section class="report-section"><div class="report-title"><span>04</span><div><small>DỰ BÁO 12 THÁNG</small><h3>Tháng thuận lợi và tháng cần thận trọng</h3></div></div><div class="transit-timeline">${forecastCards}</div><p class="method-note">Dự báo dùng các góc hợp gần nhất của Sao Kim, Sao Hỏa, Sao Mộc và Sao Thổ với một số điểm cá nhân. Đây không phải lịch sự kiện chắc chắn và không dự báo tai nạn hay bệnh tật.</p></section>
      ${exact ? '' : '<div class="safety-note"><strong>Độ chính xác giới hạn:</strong> Astronomy Engine chưa tải được. Các vị trí hành tinh đang dùng mô hình trung bình để minh họa; không nên dùng phần này làm bản luận giải chuyên sâu.</div>'}`;
  }

  function initDailyMessage() {
    const now = new Date();
    const profile = loadProfile();
    const seed = Number(`${now.getFullYear()}${now.getMonth() + 1}${now.getDate()}`);
    const messages = [
      ['Ngày của sự sáng rõ', 'Chậm lại một nhịp để nhìn thấy điều vốn đã ở trước mắt.'],
      ['Ngày của lựa chọn nhỏ', 'Một quyết định nhẹ nhưng nhất quán có thể thay đổi cả nhịp tuần.'],
      ['Ngày của kết nối', 'Một cuộc trò chuyện chân thành có thể mở nút thắt lâu nay.'],
      ['Ngày của sắp xếp', 'Dọn một khoảng trống bên ngoài để tạo chỗ cho suy nghĩ bên trong.'],
      ['Ngày của lòng can đảm', 'Hãy làm điều đúng với giá trị của bạn bằng một bước có thể kiểm chứng.'],
      ['Ngày của sự dịu lại', 'Không phải mọi việc đều cần giải quyết bằng cách cố mạnh hơn.'],
      ['Ngày của trí tò mò', 'Thay một phán đoán bằng một câu hỏi và quan sát điều thay đổi.'],
      ['Ngày để hoàn tất', 'Hoàn thành một việc nhỏ để lấy lại sự tập trung.']
    ];
    const item = messages[seed % messages.length];
    $('#dailyTitle').textContent = item[0];
    $('#dailyText').textContent = item[1];
    if (profile.date) {
      const py = personalYearNumber(profile.date, now.getFullYear());
      $('#dailyNumber').textContent = reduceNumber(py + now.getMonth() + 1 + now.getDate(), false);
    } else $('#dailyNumber').textContent = reduceNumber(seed, false);
  }

  function syncForms({ name, date, time, timezone, city, latitude, longitude, timeUnknown }) {
    if (name !== undefined) ['birthName', 'numName'].forEach(id => { $(`#${id}`).value = name; });
    if (date !== undefined) ['birthDate', 'numDate', 'chartDate'].forEach(id => { $(`#${id}`).value = date; });
    if (time !== undefined) ['birthTime', 'chartTime'].forEach(id => { $(`#${id}`).value = time || '12:00'; });
    if (timezone !== undefined) ['birthTimezone', 'chartTimezone'].forEach(id => { const el = $(`#${id}`); if (el) el.value = String(timezone); });
    if (city !== undefined) ['birthCity', 'chartCity'].forEach(id => { const el = $(`#${id}`); if (el && [...el.options].some(option => option.value === city)) el.value = city; });
    if (latitude !== undefined) ['birthLat', 'chartLat'].forEach(id => { const el = $(`#${id}`); if (el) el.value = latitude; });
    if (longitude !== undefined) ['birthLon', 'chartLon'].forEach(id => { const el = $(`#${id}`); if (el) el.value = longitude; });
    if (timeUnknown !== undefined && $('#birthTimeUnknown')) $('#birthTimeUnknown').checked = Boolean(timeUnknown);
  }

  function refreshBirthInputState() {
    const unknown = $('#birthTimeUnknown')?.checked;
    if ($('#birthTime')) $('#birthTime').disabled = Boolean(unknown);
    if ($('#birthManualCoords') && $('#birthCity')) $('#birthManualCoords').classList.toggle('hidden', $('#birthCity').value !== 'manual');
    if ($('#manualCoords') && $('#chartCity')) $('#manualCoords').classList.toggle('hidden', $('#chartCity').value !== 'manual');
  }

  function fillSavedProfile() {
    const profile = loadProfile();
    updateProfileChip(profile);
    syncForms(profile);
    refreshBirthInputState();
  }

  function fillForecastYears() {
    $('#birthForecastYear').innerHTML = Array.from({ length: 26 }, (_, i) => CURRENT_YEAR - 5 + i).map(year => `<option value="${year}" ${year === CURRENT_YEAR ? 'selected' : ''}>${year}</option>`).join('');
  }

  function clearStoredData() {
    safeStorageRemove(STORAGE_KEY);
    updateProfileChip({});
    ['birthName','birthDate','numName','numDate','chartDate','partnerName','partnerDate','birthLat','birthLon'].forEach(id => { const el = $(`#${id}`); if (el) el.value = ''; });
    $('#birthResult').className = 'result-card glass-card empty-state';
    $('#birthResult').innerHTML = '<div class="empty-orb">☼</div><h3>Chờ dữ liệu ngày sinh</h3><p>Kết quả sẽ gồm bản chất, các chương cuộc đời, lịch quyết định 18 năm, tình yêu, hôn nhân, sự nghiệp, khởi nghiệp, tiền bạc, nơi ở và nhịp sống.</p>';
    $('#numerologyResult').className = 'result-card glass-card empty-state';
    $('#numerologyResult').innerHTML = '<div class="empty-orb">∞</div><h3>Chưa có bản đồ số</h3><p>Kết quả sẽ có chỉ số cốt lõi, biểu đồ ngày sinh, Đỉnh cao, Thử thách, các năm và tháng cá nhân.</p>';
    if ($('#birthTimeUnknown')) $('#birthTimeUnknown').checked = false;
    if ($('#birthTime')) $('#birthTime').disabled = false;
    clearFacePhoto();
    const faceResult = $('#faceResult');
    if (faceResult) {
      faceResult.className = 'result-card glass-card empty-state face-ai-result';
      faceResult.innerHTML = '<div class="empty-orb">◉</div><h3>Chưa có bản luận giải nhân tướng</h3><p>Sau khi quét và xác nhận, kết quả sẽ gồm tổng quan tướng diện, ba giai đoạn đời người, sự nghiệp, tài chính, tình cảm – hôn nhân – gia đình, điểm thuận lợi và điều nên tránh.</p>';
    }
    toast('Đã xóa dữ liệu lưu trên thiết bị.');
  }

  function init() {
    if (!D) return;
    $$('[data-route]').forEach(button => button.addEventListener('click', () => routeTo(button.dataset.route)));
    $('#menuToggle')?.setAttribute('aria-expanded', 'false');
    $('#menuToggle')?.addEventListener('click', () => setMobileMenu(!document.body.classList.contains('menu-open')));
    $('#mobileMoreButton')?.addEventListener('click', () => setMobileMenu(!document.body.classList.contains('menu-open')));
    $('#mobileMenuBackdrop')?.addEventListener('click', closeMobileMenu);
    $('#sidebarCloseButton')?.addEventListener('click', closeMobileMenu);
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMobileMenu(); });
    const mobileTopButton = $('#mobileTopButton');
    const refreshTopButton = () => mobileTopButton?.classList.toggle('visible', window.scrollY > 560);
    window.addEventListener('scroll', refreshTopButton, { passive: true });
    refreshTopButton();
    mobileTopButton?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
    $('#dismissNotice').addEventListener('click', () => { $('.notice').classList.add('hidden'); safeStorageSet(NOTICE_KEY, '1'); });
    if (safeStorageGet(NOTICE_KEY)) $('.notice').classList.add('hidden');

    $('#birthForm').addEventListener('submit', renderBirth);
    $('#numerologyForm').addEventListener('submit', renderNumerology);
    $('#calculateCompatibility').addEventListener('click', renderCompatibility);
    if (window.LW_TAROT?.init) window.LW_TAROT.init(); else $('#drawTarot')?.addEventListener('click', drawTarot);
    $('#faceForm').addEventListener('submit', renderFace);
    $('#facePhoto').addEventListener('change', event => { const [file] = event.target.files; if (file) showFacePhoto(file); });
    $('#removeFacePhoto').addEventListener('click', clearFacePhoto);
    $('#chartForm').addEventListener('submit', renderChart);
    $('#chartCity').addEventListener('change', event => $('#manualCoords').classList.toggle('hidden', event.target.value !== 'manual'));
    $('#birthCity').addEventListener('change', refreshBirthInputState);
    $('#birthTimeUnknown').addEventListener('change', refreshBirthInputState);
    $('#clearData').addEventListener('click', clearStoredData);
    $('#printResult').addEventListener('click', () => window.print());
    document.addEventListener('click', event => {
      const tab = event.target.closest('[data-destiny-domain]');
      if (tab && lastDestinyReport) {
        renderDestinyExplorer(tab.dataset.destinyDomain, tab.dataset.destinyYear || null);
        if (tab.dataset.destinyYear) showDestinyDetail(tab.dataset.destinyDomain, tab.dataset.destinyYear);
        return;
      }
      const detail = event.target.closest('[data-destiny-detail]');
      if (detail && lastDestinyReport) {
        const [domainKey, year] = detail.dataset.destinyDetail.split(':');
        showDestinyDetail(domainKey, year);
        return;
      }
      if (event.target.closest('.destiny-detail-close')) $('#destinyFocusedDetail')?.replaceChildren();
    });

    const today = new Date().toISOString().slice(0, 10);
    ['birthDate', 'numDate', 'chartDate', 'partnerDate'].forEach(id => { $(`#${id}`).max = today; });
    fillForecastYears();
    fillSavedProfile();
    initDailyMessage();
    const initialRoute = location.hash.replace('#', '');
    routeTo($(`#view-${initialRoute}`) ? initialRoute : 'home');

    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').then(reg => reg.update()).catch(() => {});
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
