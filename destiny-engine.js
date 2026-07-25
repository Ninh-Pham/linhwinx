(() => {
  'use strict';

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const normalizeDegrees = value => ((Number(value) % 360) + 360) % 360;
  const angularDistance = (a, b) => {
    const diff = Math.abs(normalizeDegrees(a) - normalizeDegrees(b));
    return Math.min(diff, 360 - diff);
  };
  const reduce = value => {
    let n = Math.abs(Number(value)) || 0;
    while (n > 9) n = String(n).split('').reduce((sum, digit) => sum + Number(digit), 0);
    return n;
  };

  const DOMAINS = {
    love: { icon: '♡', name: 'Tình yêu', short: 'Mở lòng, gặp gỡ và nuôi dưỡng kết nối', color: 'rose' },
    marriage: { icon: '⚭', name: 'Hôn nhân', short: 'Cam kết, xây gia đình và định hình quan hệ dài hạn', color: 'gold' },
    career: { icon: '♜', name: 'Sự nghiệp', short: 'Thăng tiến, ghi nhận và định vị nghề nghiệp', color: 'violet' },
    startup: { icon: '↗', name: 'Khởi nghiệp', short: 'Bắt đầu dự án, tự chủ và chấp nhận rủi ro có tính toán', color: 'amber' },
    changeWork: { icon: '⇄', name: 'Chuyển việc', short: 'Đổi vai trò, môi trường hoặc cách làm việc', color: 'blue' },
    money: { icon: '◈', name: 'Tài chính', short: 'Tích lũy, mở rộng nguồn thu và quản trị nguồn lực', color: 'green' },
    relocation: { icon: '⌂', name: 'Chuyển nơi ở', short: 'Dịch chuyển, thay đổi môi trường sống hoặc làm việc', color: 'cyan' },
    study: { icon: '✎', name: 'Học tập', short: 'Học sâu, nâng kỹ năng và mở rộng thế giới quan', color: 'indigo' },
    family: { icon: '✿', name: 'Gia đình', short: 'Nhà cửa, trách nhiệm, con cái và sự gắn kết', color: 'pink' },
    wellbeing: { icon: '☘', name: 'Nhịp sống', short: 'Cân bằng, nghỉ ngơi và thói quen bền vững', color: 'mint' }
  };

  const PERSONAL_YEAR_WEIGHTS = {
    love:       { 1: 5, 2: 18, 3: 13, 4: 3, 5: 8, 6: 22, 7: -8, 8: 2, 9: -3 },
    marriage:   { 1: -2, 2: 14, 3: 6, 4: 10, 5: -9, 6: 24, 7: -7, 8: 7, 9: -10 },
    career:     { 1: 18, 2: 3, 3: 10, 4: 15, 5: 10, 6: 5, 7: 4, 8: 24, 9: 1 },
    startup:    { 1: 24, 2: -5, 3: 10, 4: 9, 5: 15, 6: -1, 7: -5, 8: 21, 9: -13 },
    changeWork: { 1: 20, 2: -4, 3: 6, 4: -10, 5: 24, 6: -5, 7: 2, 8: 12, 9: 14 },
    money:      { 1: 7, 2: 2, 3: 4, 4: 14, 5: -5, 6: 7, 7: -3, 8: 24, 9: -8 },
    relocation: { 1: 9, 2: -3, 3: 6, 4: -9, 5: 24, 6: -5, 7: 2, 8: 4, 9: 13 },
    study:      { 1: 11, 2: 6, 3: 12, 4: 8, 5: 10, 6: 2, 7: 24, 8: 1, 9: 7 },
    family:     { 1: -3, 2: 12, 3: 6, 4: 12, 5: -7, 6: 24, 7: 1, 8: 5, 9: 9 },
    wellbeing:  { 1: 4, 2: 8, 3: 12, 4: 8, 5: -1, 6: 8, 7: 22, 8: -3, 9: 13 }
  };

  const CYCLE_AFFINITY = {
    love:       { 2: 10, 3: 7, 6: 13, 9: 4, 11: 8, 33: 9 },
    marriage:   { 2: 9, 4: 7, 6: 15, 8: 4, 22: 8, 33: 9 },
    career:     { 1: 10, 3: 5, 4: 10, 8: 15, 11: 4, 22: 12 },
    startup:    { 1: 15, 3: 8, 5: 12, 8: 13, 11: 5, 22: 10 },
    changeWork: { 1: 10, 3: 5, 5: 15, 7: 3, 9: 7, 11: 4 },
    money:      { 4: 11, 6: 4, 8: 15, 22: 13 },
    relocation: { 1: 7, 3: 4, 5: 15, 9: 8, 11: 4 },
    study:      { 3: 6, 5: 7, 7: 15, 9: 6, 11: 12 },
    family:     { 2: 7, 4: 7, 6: 15, 9: 6, 33: 12 },
    wellbeing:  { 2: 6, 4: 7, 6: 8, 7: 15, 9: 8, 11: 8 }
  };

  const CHALLENGE_NOTES = {
    0: 'Nhiều bài học có thể xuất hiện cùng lúc; cần ưu tiên và giữ nhịp ổn định.',
    1: 'Bài học về tự tin và tự quyết; tránh phản ứng quá nhanh để chứng minh bản thân.',
    2: 'Bài học về nhạy cảm và ranh giới; tránh phụ thuộc vào tín hiệu mơ hồ từ người khác.',
    3: 'Bài học về biểu đạt; nói rõ thay vì giấu cảm xúc hoặc phân tán sự tập trung.',
    4: 'Bài học về kỷ luật và linh hoạt; đừng biến kế hoạch thành chiếc lồng.',
    5: 'Bài học về tự do và hệ quả; mọi thay đổi lớn cần phương án dự phòng.',
    6: 'Bài học về trách nhiệm và kỳ vọng; không ôm hết phần việc của người khác.',
    7: 'Bài học về niềm tin và cô lập; cần kiểm chứng nhưng không đóng cửa với hỗ trợ.',
    8: 'Bài học về quyền lực và tiền bạc; giữ minh bạch, giới hạn và đạo đức quyết định.'
  };

  const DOMAIN_ACTIONS = {
    love: {
      bright: 'Mở rộng vòng kết nối, nói rõ nhu cầu và tạo cơ hội gặp gỡ trong môi trường phù hợp giá trị sống.',
      steady: 'Nuôi dưỡng quan hệ bằng giao tiếp đều, quan sát hành động hơn lời hứa và giữ ranh giới lành mạnh.',
      caution: 'Không vội gắn nhãn quan hệ khi thông tin còn thiếu; tránh quay lại khuôn mẫu cũ chỉ vì cô đơn.'
    },
    marriage: {
      bright: 'Phù hợp bàn chuyện cam kết, tài chính chung, nơi ở và kế hoạch gia đình sau khi hai bên thống nhất kỳ vọng.',
      steady: 'Xây nền bằng thỏa thuận thực tế, xử lý mâu thuẫn nhỏ và kiểm tra khả năng cùng chịu trách nhiệm.',
      caution: 'Không cưới chỉ vì áp lực tuổi tác hoặc gia đình; trì hoãn quyết định nếu ranh giới và tiền bạc chưa rõ.'
    },
    career: {
      bright: 'Chủ động nhận dự án có độ hiện diện cao, thương lượng vai trò và ghi lại thành quả bằng số liệu.',
      steady: 'Tập trung kỹ năng lõi, quan hệ nghề nghiệp và hệ thống làm việc trước khi đòi một bước nhảy lớn.',
      caution: 'Tránh bỏ việc vì một tuần tồi tệ; kiểm tra thị trường, hợp đồng và quỹ dự phòng trước khi đổi hướng.'
    },
    startup: {
      bright: 'Thử nghiệm mô hình nhỏ, xác minh nhu cầu khách hàng và đặt mốc vốn, doanh thu, thời gian rõ ràng.',
      steady: 'Dùng giai đoạn này để nghiên cứu, xây đội, hoàn thiện sản phẩm và tạo nguồn thu thử nghiệm.',
      caution: 'Không vay lớn hoặc mở rộng chỉ từ hứng thú; cần dữ liệu khách hàng, dòng tiền và kịch bản xấu.'
    },
    changeWork: {
      bright: 'Cập nhật hồ sơ, phỏng vấn thị trường và ưu tiên nơi có vai trò, quản lý, văn hóa phù hợp hơn.',
      steady: 'Chuyển nội bộ, học thêm hoặc tái thiết kế công việc hiện tại có thể hiệu quả hơn nghỉ ngay.',
      caution: 'Tránh quyết định bốc đồng; đọc kỹ thời gian thử việc, thu nhập thực nhận và điều khoản chấm dứt.'
    },
    money: {
      bright: 'Tăng tỷ lệ tiết kiệm, đa dạng nguồn thu có kiểm soát và ưu tiên tài sản hiểu rõ.',
      steady: 'Củng cố quỹ dự phòng, giảm nợ lãi cao và theo dõi dòng tiền theo tháng.',
      caution: 'Không dùng kết quả bói để đầu tư; tránh đòn bẩy, vay hộ và cam kết tài chính thiếu văn bản.'
    },
    relocation: {
      bright: 'Khảo sát chi phí sống, cơ hội việc làm, mạng lưới hỗ trợ và thử ở ngắn hạn trước khi chuyển hẳn.',
      steady: 'Chuẩn bị giấy tờ, tài chính, kỹ năng và kế hoạch thích nghi; chưa cần vội rời nền tảng hiện tại.',
      caution: 'Không chuyển đi chỉ để chạy khỏi vấn đề chưa xử lý; kiểm tra hợp đồng nhà, việc và quyền cư trú.'
    },
    study: {
      bright: 'Bắt đầu chứng chỉ, chương trình học hoặc dự án nghiên cứu có đầu ra nghề nghiệp rõ.',
      steady: 'Học theo lộ trình ngắn, thực hành đều và chọn một kỹ năng có thể chứng minh bằng sản phẩm.',
      caution: 'Tránh đăng ký quá nhiều khóa hoặc học chỉ để trì hoãn quyết định nghề nghiệp.'
    },
    family: {
      bright: 'Phù hợp củng cố nhà cửa, lịch sinh hoạt, vai trò chăm sóc và các cuộc trò chuyện quan trọng.',
      steady: 'Giữ nhịp ổn định, chia việc rõ và tạo thời gian chất lượng thay vì chỉ giải quyết trách nhiệm.',
      caution: 'Không hứa thay phần người khác; các quyết định về con cái và sức khỏe sinh sản cần tư vấn chuyên môn.'
    },
    wellbeing: {
      bright: 'Thiết lập thói quen bền: ngủ, vận động, kiểm tra sức khỏe định kỳ và giới hạn công việc.',
      steady: 'Duy trì nếp sống đơn giản, theo dõi dấu hiệu quá tải và dành khoảng nghỉ có chủ đích.',
      caution: 'Không dùng dự báo để chẩn đoán bệnh; khi có triệu chứng hoặc lo âu kéo dài, hãy gặp chuyên gia.'
    }
  };

  const TRANSIT_PLANETS = ['Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
  const MONTH_PLANETS = ['Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus'];
  const ASPECTS = [
    { name: 'đồng vị', angle: 0, orb: 5, tone: 'intense', glyph: '☌' },
    { name: 'lục hợp', angle: 60, orb: 4, tone: 'support', glyph: '⚹' },
    { name: 'vuông', angle: 90, orb: 5, tone: 'challenge', glyph: '□' },
    { name: 'tam hợp', angle: 120, orb: 5, tone: 'support', glyph: '△' },
    { name: 'đối đỉnh', angle: 180, orb: 5, tone: 'challenge', glyph: '☍' }
  ];

  const PLANET_NAMES = { Venus: 'Sao Kim', Mars: 'Sao Hỏa', Jupiter: 'Sao Mộc', Saturn: 'Sao Thổ', Uranus: 'Thiên Vương', Neptune: 'Hải Vương', Pluto: 'Diêm Vương' };
  const TARGET_NAMES = { Sun: 'Mặt Trời gốc', Moon: 'Mặt Trăng gốc', Mercury: 'Sao Thủy gốc', Venus: 'Sao Kim gốc', Mars: 'Sao Hỏa gốc', Jupiter: 'Sao Mộc gốc', Saturn: 'Sao Thổ gốc', Asc: 'Điểm Mọc', Desc: 'Điểm Lặn/Nhà 7', MC: 'Thiên đỉnh/Nhà 10', IC: 'Đáy trời/Nhà 4', Second: 'đỉnh Nhà 2', Fifth: 'đỉnh Nhà 5', Sixth: 'đỉnh Nhà 6', Ninth: 'đỉnh Nhà 9' };

  const DOMAIN_TARGETS = {
    love: ['Venus', 'Moon', 'Desc'],
    marriage: ['Venus', 'Moon', 'Desc', 'Saturn'],
    career: ['Sun', 'MC', 'Saturn', 'Jupiter'],
    startup: ['Sun', 'Mars', 'MC', 'Jupiter'],
    changeWork: ['Sun', 'MC', 'Uranus'],
    money: ['Venus', 'Second', 'Jupiter'],
    relocation: ['Moon', 'IC', 'Asc'],
    study: ['Mercury', 'Sun', 'Ninth'],
    family: ['Moon', 'IC', 'Fifth'],
    wellbeing: ['Sun', 'Moon', 'Asc', 'Sixth']
  };

  const TRANSIT_DOMAIN_EFFECT = {
    Jupiter: { support: 12, challenge: -2, intense: 9 },
    Saturn: { support: 8, challenge: -12, intense: -5 },
    Uranus: { support: 8, challenge: -12, intense: 4 },
    Neptune: { support: 5, challenge: -10, intense: -3 },
    Pluto: { support: 7, challenge: -12, intense: -4 },
    Venus: { support: 8, challenge: -4, intense: 7 },
    Mars: { support: 6, challenge: -8, intense: 3 }
  };

  const PLANET_DOMAIN_MULTIPLIER = {
    love: { Venus: 1.35, Jupiter: 1.15, Saturn: 1.1, Uranus: 1.05, Neptune: 1.1, Pluto: 1 },
    marriage: { Venus: 1.2, Jupiter: 1.15, Saturn: 1.35, Uranus: 1.1, Neptune: 1, Pluto: 1.05 },
    career: { Jupiter: 1.3, Saturn: 1.3, Uranus: 1.05, Pluto: 1.15, Mars: 1.1 },
    startup: { Jupiter: 1.25, Saturn: 1.05, Uranus: 1.35, Pluto: 1.05, Mars: 1.25 },
    changeWork: { Jupiter: 1.05, Saturn: 1.05, Uranus: 1.45, Pluto: 1.15, Mars: 1.1 },
    money: { Jupiter: 1.3, Saturn: 1.25, Uranus: 1.05, Pluto: 1.1, Venus: 1.2 },
    relocation: { Jupiter: 1.1, Saturn: 1.05, Uranus: 1.45, Pluto: 1.05, Mars: 1.05 },
    study: { Jupiter: 1.4, Saturn: 1.1, Uranus: 1.15, Neptune: 1.05, Mars: 1 },
    family: { Jupiter: 1.1, Saturn: 1.25, Uranus: 1.1, Neptune: 1.05, Pluto: 1.05 },
    wellbeing: { Jupiter: 1.05, Saturn: 1.2, Uranus: 1, Neptune: 1.1, Pluto: 1.05 }
  };

  function cycleAtAge(cycles, age, includeMain = false) {
    const usable = (cycles || []).filter(item => includeMain || !item.main);
    return usable.find(item => age >= item.startAge && (item.endAge == null || age <= item.endAge)) || usable.at(-1) || null;
  }

  function targetLongitudes(natal) {
    const positions = natal?.positions || {};
    const result = { ...positions };
    if (Number.isFinite(natal?.ascendant)) {
      result.Asc = normalizeDegrees(natal.ascendant);
      result.Desc = normalizeDegrees(natal.ascendant + 180);
      result.MC = normalizeDegrees(natal.ascendant + 270);
      result.IC = normalizeDegrees(natal.ascendant + 90);
      result.Second = normalizeDegrees(natal.ascendant + 30);
      result.Fifth = normalizeDegrees(natal.ascendant + 120);
      result.Sixth = normalizeDegrees(natal.ascendant + 150);
      result.Ninth = normalizeDegrees(natal.ascendant + 240);
    }
    return result;
  }

  function aspectBetween(a, b) {
    const distance = angularDistance(a, b);
    let best = null;
    for (const aspect of ASPECTS) {
      const orb = Math.abs(distance - aspect.angle);
      if (orb <= aspect.orb && (!best || orb < best.orb)) best = { ...aspect, orb };
    }
    return best;
  }

  function transitMessage(hit) {
    const planet = PLANET_NAMES[hit.planet] || hit.planet;
    const target = TARGET_NAMES[hit.target] || hit.target;
    const base = `${planet} ${hit.aspect.glyph} ${target}`;
    if (hit.aspect.tone === 'support') return `${base} tạo điều kiện thuận lợi hơn, nhưng vẫn cần chủ động hành động.`;
    if (hit.aspect.tone === 'challenge') return `${base} báo hiệu ma sát hoặc trách nhiệm cần xử lý tỉnh táo.`;
    return `${base} làm chủ đề này nổi bật và khó bỏ qua trong giai đoạn.`;
  }

  function collectTransitHits(positions, targets, domainKey, planetList) {
    const allowedTargets = DOMAIN_TARGETS[domainKey] || [];
    const hits = [];
    for (const planet of planetList) {
      const moving = positions?.[planet];
      if (!Number.isFinite(moving)) continue;
      for (const target of allowedTargets) {
        const natalLon = targets[target];
        if (!Number.isFinite(natalLon)) continue;
        const aspect = aspectBetween(moving, natalLon);
        if (!aspect) continue;
        const effect = TRANSIT_DOMAIN_EFFECT[planet]?.[aspect.tone] || 0;
        const multiplier = PLANET_DOMAIN_MULTIPLIER[domainKey]?.[planet] || 1;
        const closeness = 1 - aspect.orb / (aspect.orb + 4);
        const score = effect * multiplier * (0.65 + closeness * 0.35);
        hits.push({ planet, target, aspect, score, text: transitMessage({ planet, target, aspect }) });
      }
    }
    return hits.sort((a, b) => Math.abs(b.score) - Math.abs(a.score));
  }

  function annualTransits(year, birthParts, natal, getPlanetLongitudes) {
    if (!natal?.positions || typeof getPlanetLongitudes !== 'function') return { exact: false, samples: [] };
    const months = [birthParts.month, ((birthParts.month + 2) % 12) + 1, ((birthParts.month + 5) % 12) + 1, ((birthParts.month + 8) % 12) + 1];
    const samples = [];
    let allExact = true;
    for (const month of [...new Set(months)]) {
      const date = new Date(Date.UTC(year, month - 1, Math.min(birthParts.day, 28), 12));
      const result = getPlanetLongitudes(date);
      if (!result?.positions) continue;
      allExact = allExact && Boolean(result.exact);
      samples.push({ date, positions: result.positions });
    }
    return { exact: allExact && samples.length > 0, samples };
  }

  function domainTransitScore(domainKey, annual, targets) {
    const allHits = annual.samples.flatMap(sample => collectTransitHits(sample.positions, targets, domainKey, TRANSIT_PLANETS).map(hit => ({ ...hit, date: sample.date })));
    const deduped = [];
    const seen = new Set();
    for (const hit of allHits) {
      const key = `${hit.planet}-${hit.target}-${hit.aspect.name}`;
      if (seen.has(key)) continue;
      seen.add(key);
      deduped.push(hit);
    }
    const top = deduped.slice(0, 4);
    const total = top.reduce((sum, hit, index) => sum + hit.score * (index === 0 ? 1 : index === 1 ? 0.7 : 0.45), 0);
    return { score: clamp(total, -22, 22), hits: top };
  }

  function scoreLabel(score) {
    if (score >= 80) return { label: 'Rất thuận lợi', tone: 'excellent', tier: 'bright' };
    if (score >= 68) return { label: 'Thuận lợi để chủ động', tone: 'opportunity', tier: 'bright' };
    if (score >= 55) return { label: 'Có thể tiến từng bước', tone: 'balanced', tier: 'steady' };
    if (score >= 43) return { label: 'Nên chuẩn bị thêm', tone: 'watch', tier: 'steady' };
    return { label: 'Cần thận trọng', tone: 'caution', tier: 'caution' };
  }

  function yearNarrative(domainKey, row, cycleInfo) {
    const domain = DOMAINS[domainKey];
    const label = scoreLabel(row.score);
    const action = DOMAIN_ACTIONS[domainKey][label.tier];
    const factors = row.factors.slice(0, 4).join(' ');
    const challenge = cycleInfo.challenge ? CHALLENGE_NOTES[cycleInfo.challenge.number] : '';
    return {
      headline: `${domain.name} ${row.year}: ${label.label.toLowerCase()}`,
      summary: `${factors} ${action}`.trim(),
      caution: challenge || DOMAIN_ACTIONS[domainKey].caution,
      label
    };
  }

  function scoreYearDomain(domainKey, context) {
    const { year, age, personalYear, pinnacle, period, challenge, annualTransit, targets, exactTime } = context;
    let score = 50;
    const factors = [];

    const pyWeight = PERSONAL_YEAR_WEIGHTS[domainKey]?.[personalYear] || 0;
    score += pyWeight;
    factors.push(`Năm cá nhân ${personalYear} ${pyWeight >= 8 ? 'hỗ trợ mạnh' : pyWeight <= -7 ? 'yêu cầu chậm và kiểm tra' : 'tạo nhịp trung tính'} cho ${DOMAINS[domainKey].name.toLowerCase()}.`);

    if (pinnacle) {
      const value = CYCLE_AFFINITY[domainKey]?.[pinnacle.number] || CYCLE_AFFINITY[domainKey]?.[reduce(pinnacle.number)] || 0;
      score += value;
      if (value >= 7) factors.push(`Đỉnh cao ${pinnacle.number} đồng điệu với chủ đề này.`);
    }
    if (period) {
      const value = Math.round((CYCLE_AFFINITY[domainKey]?.[period.number] || CYCLE_AFFINITY[domainKey]?.[reduce(period.number)] || 0) * 0.55);
      score += value;
      if (value >= 5) factors.push(`Chu kỳ Giai đoạn ${period.number} tạo nền dài hạn phù hợp.`);
    }

    const transit = domainTransitScore(domainKey, annualTransit, targets);
    score += transit.score;
    transit.hits.slice(0, 2).forEach(hit => factors.push(hit.text));

    if (challenge) {
      const penalty = [0, 5].includes(challenge.number) ? 4 : [2, 6, 8].includes(challenge.number) ? 3 : 2;
      score -= penalty;
    }

    if (domainKey === 'marriage' && age < 20) score -= 18;
    if (['career', 'startup', 'changeWork', 'money'].includes(domainKey) && age < 18) score -= 15;
    if (domainKey === 'startup' && age > 65) score -= 2;

    const confidence = clamp(52 + (annualTransit.exact ? 16 : 6) + (exactTime ? 12 : 0) + (pinnacle ? 5 : 0) + (period ? 4 : 0) - (challenge?.number === 0 ? 3 : 0), 35, 91);
    const finalScore = clamp(Math.round(score), 20, 94);
    const result = { year, age, score: finalScore, confidence, factors, personalYear, pinnacle: pinnacle?.number, period: period?.number, challenge: challenge?.number, transitHits: transit.hits };
    return { ...result, ...yearNarrative(domainKey, result, { challenge }) };
  }

  function personalYear(dateValue, year) {
    const [birthYear, month, day] = dateValue.split('-').map(Number);
    void birthYear;
    return reduce(month + day + String(year).split('').reduce((sum, digit) => sum + Number(digit), 0));
  }

  function personalMonth(dateValue, year, month) {
    return reduce(personalYear(dateValue, year) + month);
  }

  function buildYearRows(input) {
    const birthParts = (() => { const [year, month, day] = input.dateValue.split('-').map(Number); return { year, month, day }; })();
    const currentYear = input.currentYear || new Date().getFullYear();
    const startYear = Math.max(birthParts.year + 18, currentYear - 3);
    const endYear = currentYear + 18;
    const targets = targetLongitudes(input.natal);
    const rows = [];
    const ephemerisCache = new Map();

    for (let year = startYear; year <= endYear; year += 1) {
      const age = year - birthParts.year;
      const pinnacle = cycleAtAge(input.num?.pinnacles, age, true);
      const period = cycleAtAge(input.extended?.periods, age, true);
      const challenge = cycleAtAge(input.num?.challenges, age, false);
      let annualTransit = ephemerisCache.get(year);
      if (!annualTransit) {
        annualTransit = annualTransits(year, birthParts, input.natal, input.getPlanetLongitudes);
        ephemerisCache.set(year, annualTransit);
      }
      const py = personalYear(input.dateValue, year);
      const domains = {};
      for (const domainKey of Object.keys(DOMAINS)) {
        domains[domainKey] = scoreYearDomain(domainKey, {
          year,
          age,
          personalYear: py,
          pinnacle,
          period,
          challenge,
          annualTransit,
          targets,
          exactTime: Boolean(input.natal?.advanced)
        });
      }
      rows.push({ year, age, personalYear: py, pinnacle: pinnacle?.number, period: period?.number, challenge: challenge?.number, domains });
    }
    return rows;
  }

  function selectTopYears(rows, currentYear) {
    const future = rows.filter(row => row.year >= currentYear);
    const output = {};
    for (const key of Object.keys(DOMAINS)) {
      output[key] = [...future]
        .sort((a, b) => {
          const aAdjusted = a.domains[key].score - Math.max(0, a.year - currentYear - 10) * 0.35;
          const bAdjusted = b.domains[key].score - Math.max(0, b.year - currentYear - 10) * 0.35;
          return bAdjusted - aAdjusted;
        })
        .slice(0, 4)
        .map(row => row.domains[key]);
    }
    return output;
  }

  function buildMonthMatrix(input, yearRows) {
    const year = Number(input.forecastYear) || input.currentYear || new Date().getFullYear();
    const annualRow = yearRows.find(row => row.year === year);
    const targets = targetLongitudes(input.natal);
    const months = [];
    for (let month = 1; month <= 12; month += 1) {
      const pm = personalMonth(input.dateValue, year, month);
      const result = typeof input.getPlanetLongitudes === 'function'
        ? input.getPlanetLongitudes(new Date(Date.UTC(year, month - 1, 15, 12)))
        : { positions: null, exact: false };
      const domains = {};
      for (const key of Object.keys(DOMAINS)) {
        const base = annualRow?.domains[key]?.score || 50;
        const pyEffect = (PERSONAL_YEAR_WEIGHTS[key]?.[pm] || 0) * 0.62;
        const hits = result.positions ? collectTransitHits(result.positions, targets, key, MONTH_PLANETS).slice(0, 3) : [];
        const transitEffect = hits.reduce((sum, hit, index) => sum + hit.score * (index === 0 ? 0.7 : 0.35), 0);
        const score = clamp(Math.round(base * 0.55 + 22 + pyEffect + transitEffect), 20, 95);
        const label = scoreLabel(score);
        domains[key] = {
          month,
          score,
          personalMonth: pm,
          label: label.label,
          tone: label.tone,
          action: DOMAIN_ACTIONS[key][label.tier],
          transit: hits[0]?.text || 'Không có góc hợp nổi bật trong mô hình rút gọn.'
        };
      }
      months.push({ month, personalMonth: pm, domains });
    }
    return { year, months };
  }

  function numberWorkTraits(number) {
    const map = {
      1: ['tự chủ', 'quyền quyết định', 'vai trò mở đường'],
      2: ['hợp tác', 'điều phối', 'môi trường ít đối đầu'],
      3: ['giao tiếp', 'sáng tạo', 'không gian biểu đạt'],
      4: ['cấu trúc', 'quy trình', 'mục tiêu đo được'],
      5: ['linh hoạt', 'di chuyển', 'nhiều trải nghiệm'],
      6: ['dịch vụ', 'trách nhiệm', 'giá trị con người'],
      7: ['nghiên cứu', 'chuyên môn sâu', 'thời gian tập trung'],
      8: ['quản trị', 'thương mại', 'quy mô và kết quả'],
      9: ['ý nghĩa xã hội', 'sáng tạo', 'phạm vi rộng'],
      11: ['truyền cảm hứng', 'trực giác', 'ý tưởng mới'],
      22: ['hệ thống lớn', 'xây dựng dài hạn', 'quản trị phức tạp'],
      33: ['giáo dục', 'chăm sóc', 'tạo ảnh hưởng tích cực']
    };
    return map[number] || map[reduce(number)] || map[5];
  }

  function buildWorkProfile(input, rows) {
    const primary = [...new Set([
      ...numberWorkTraits(input.num?.lifePath),
      ...numberWorkTraits(input.num?.expression),
      ...numberWorkTraits(input.num?.maturity)
    ])].slice(0, 7);
    const elementMap = {
      'Lửa': { pace: 'nhanh, có quyền chủ động và thấy tác động trực tiếp', setting: 'đội tăng trưởng, kinh doanh, dự án mới hoặc vai trò lãnh đạo tuyến đầu' },
      'Đất': { pace: 'ổn định, có quy trình và tiêu chuẩn chất lượng', setting: 'tổ chức bền vững, vận hành, tài chính, sản phẩm hoặc tài sản hữu hình' },
      'Khí': { pace: 'nhiều trao đổi, học nhanh và kết nối thông tin', setting: 'truyền thông, công nghệ, tư vấn, thương mại hoặc môi trường quốc tế' },
      'Nước': { pace: 'có chiều sâu, quan hệ tin cậy và ý nghĩa cảm xúc', setting: 'dịch vụ con người, sáng tạo, giáo dục, cộng đồng hoặc chăm sóc' }
    };
    const element = elementMap[input.sign?.element] || elementMap['Khí'];
    const currentYear = input.currentYear || new Date().getFullYear();
    const careerYears = selectTopYears(rows, currentYear).career.slice(0, 3).map(item => item.year);
    const startupYears = selectTopYears(rows, currentYear).startup.slice(0, 3).map(item => item.year);
    const relocationYears = selectTopYears(rows, currentYear).relocation.slice(0, 3).map(item => item.year);
    return {
      traits: primary,
      pace: element.pace,
      setting: element.setting,
      organization: [1, 5, 8].includes(reduce(input.num?.lifePath)) ? 'Hợp môi trường trao quyền, đội nhỏ hoặc mô hình có cơ hội tự chủ.' : [4, 6, 22].includes(input.num?.lifePath) ? 'Hợp tổ chức có hệ thống, trách nhiệm rõ và khả năng xây dài hạn.' : 'Hợp mô hình lai: có cộng tác nhưng vẫn có vùng chuyên môn độc lập.',
      location: ['Khí', 'Lửa'].includes(input.sign?.element) ? 'Có thể phát triển tốt trong môi trường kết nối rộng, năng động hoặc đa văn hóa; nên thử dự án từ xa hoặc chuyến công tác trước khi chuyển hẳn.' : 'Có thể phát triển tốt khi có nền tảng sống ổn định; chỉ nên chuyển nơi ở khi công việc, chi phí và mạng lưới hỗ trợ đều rõ.',
      careerYears,
      startupYears,
      relocationYears
    };
  }

  function buildExecutiveSummary(input, rows, topYears, workProfile) {
    const year = input.currentYear || new Date().getFullYear();
    const current = rows.find(row => row.year === year) || rows.find(row => row.year > year) || rows[0];
    const strongest = Object.entries(current?.domains || {}).sort((a, b) => b[1].score - a[1].score).slice(0, 3);
    const cautious = Object.entries(current?.domains || {}).sort((a, b) => a[1].score - b[1].score).slice(0, 2);
    return {
      currentYear: year,
      currentStrengths: strongest.map(([key, value]) => ({ key, domain: DOMAINS[key], ...value })),
      currentCautions: cautious.map(([key, value]) => ({ key, domain: DOMAINS[key], ...value })),
      relationshipWindow: topYears.marriage.slice(0, 3),
      startupWindow: topYears.startup.slice(0, 3),
      careerWindow: topYears.career.slice(0, 3),
      relocationWindow: topYears.relocation.slice(0, 3),
      workProfile
    };
  }

  function buildReport(input) {
    if (!input?.dateValue || !input?.num) throw new Error('Thiếu dữ liệu ngày sinh hoặc thần số học.');
    const currentYear = Number(input.currentYear) || new Date().getFullYear();
    const normalized = { ...input, currentYear };
    const rows = buildYearRows(normalized);
    const topYears = selectTopYears(rows, currentYear);
    const months = buildMonthMatrix(normalized, rows);
    const workProfile = buildWorkProfile(normalized, rows);
    const summary = buildExecutiveSummary(normalized, rows, topYears, workProfile);
    return {
      version: '7.1',
      generatedAt: new Date().toISOString(),
      domains: DOMAINS,
      rows,
      topYears,
      months,
      workProfile,
      summary,
      caveat: 'Các năm được xếp hạng là gợi ý về thời điểm để lập kế hoạch, không phải cam kết sự kiện. Hôn nhân, sinh con, sức khỏe, đầu tư và nghề nghiệp luôn phụ thuộc lựa chọn, hoàn cảnh và thông tin thực tế.'
    };
  }

  window.LW_DESTINY = { DOMAINS, buildReport, scoreLabel };
})();
