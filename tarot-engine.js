(() => {
  'use strict';

  const STORAGE_KEY = 'linhwinx_tarot_history_v5';
  const MAX_HISTORY = 20;
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const escapeHtml = value => String(value ?? '').replace(/[&<>'"]/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', "'":'&#39;', '"':'&quot;' }[char]));
  const stripHtml = value => {
    const node = document.createElement('div');
    node.innerHTML = value;
    return node.textContent || '';
  };

  const topicLabels = {
    auto: 'Tự động nhận diện',
    general: 'Cuộc sống tổng quan',
    love: 'Tình yêu & mối quan hệ',
    career: 'Công việc & sự nghiệp',
    money: 'Tài chính & nguồn lực',
    decision: 'Quyết định quan trọng',
    self: 'Bản thân & phục hồi tinh thần'
  };

  const topicKeywords = {
    love: ['yêu', 'tình yêu', 'tình cảm', 'người yêu', 'vợ', 'chồng', 'hôn nhân', 'kết hôn', 'mối quan hệ', 'người ấy', 'crush', 'chia tay', 'quay lại', 'độc thân', 'gia đình'],
    career: ['công việc', 'sự nghiệp', 'nghề', 'việc làm', 'thăng tiến', 'sếp', 'đồng nghiệp', 'phỏng vấn', 'nghỉ việc', 'chuyển việc', 'dự án', 'kinh doanh', 'khởi nghiệp'],
    money: ['tiền', 'tài chính', 'đầu tư', 'thu nhập', 'lương', 'nợ', 'vay', 'mua', 'bán', 'tài sản', 'chi tiêu', 'lợi nhuận'],
    decision: ['nên chọn', 'quyết định', 'lựa chọn', 'phương án', 'a hay b', 'có nên', 'tiếp tục hay', 'ở lại hay', 'đi hay'],
    self: ['bản thân', 'phục hồi', 'phát triển', 'nội tâm', 'thói quen', 'bài học', 'sợ', 'lo', 'mất phương hướng', 'ý nghĩa', 'trưởng thành']
  };

  const intentionLabels = {
    clarity: 'Hiểu rõ điều đang diễn ra',
    action: 'Biết bước tiếp theo',
    pattern: 'Nhìn khuôn mẫu lặp lại',
    outcome: 'Xem xu hướng nếu giữ hướng hiện tại',
    decision: 'So sánh lựa chọn'
  };

  const horizonLabels = {
    now: 'Hiện tại – 4 tuần',
    m3: 'Khoảng 3 tháng',
    m6: 'Khoảng 6 tháng',
    y1: 'Khoảng 12 tháng',
    open: 'Không giới hạn thời gian'
  };

  const spreads = {
    auto: { name: 'Tự động chọn theo câu hỏi', description: 'LinhWinx chọn trải bài dựa trên chủ đề, mục tiêu và độ phức tạp của câu hỏi.', positions: [] },
    focus1: {
      name: 'La bàn một lá',
      description: 'Một thông điệp trọng tâm và một hành động ngay.',
      positions: [
        { title: 'Thông điệp trọng tâm', role: 'core', prompt: 'Điều quan trọng nhất cần nhận ra lúc này.' }
      ]
    },
    insight3: {
      name: 'Hiện trạng – Trở ngại – Hướng đi',
      description: 'Trải ba lá thực tế để hiểu vấn đề và biết bước tiếp.',
      positions: [
        { title: 'Hiện trạng', role: 'present', prompt: 'Điều đang thực sự định hình tình huống.' },
        { title: 'Trở ngại hoặc điều chưa thấy', role: 'obstacle', prompt: 'Yếu tố làm tình huống khó đọc hoặc khó tiến.' },
        { title: 'Hướng đi hữu ích', role: 'advice', prompt: 'Cách phản hồi giúp bạn lấy lại quyền chủ động.' }
      ]
    },
    timeline3: {
      name: 'Nền cũ – Hiện tại – Xu hướng tới',
      description: 'Đọc chuyển động của một tình huống theo ba giai đoạn.',
      positions: [
        { title: 'Điều tạo nền', role: 'past', prompt: 'Khuôn mẫu lặp lại hoặc sự kiện đang ảnh hưởng từ phía sau.' },
        { title: 'Hiện trạng', role: 'present', prompt: 'Điều đang rõ nhất trong thời điểm này.' },
        { title: 'Xu hướng nếu giữ hướng hiện tại', role: 'outcome', prompt: 'Kết quả có khả năng phát triển nếu không có thay đổi lớn.' }
      ]
    },
    love5: {
      name: 'Mối quan hệ năm lá',
      description: 'Đọc nhu cầu hai phía, động lực chung, điểm khó và hướng phát triển.',
      topics: ['love'],
      positions: [
        { title: 'Bạn trong mối quan hệ', role: 'self', prompt: 'Nhu cầu, nỗi sợ hoặc cách bạn đang tham gia.' },
        { title: 'Biểu hiện của phía bên kia', role: 'other', prompt: 'Cách người kia hoặc cách mối quan hệ đang vận hành; không phải đọc tâm trí chắc chắn.' },
        { title: 'Sợi dây giữa hai người', role: 'connection', prompt: 'Điều đang kết nối hoặc tạo hấp lực.' },
        { title: 'Điểm cần chữa hoặc nói rõ', role: 'obstacle', prompt: 'Khuôn mẫu lặp lại cần đối thoại và ranh giới.' },
        { title: 'Hướng phát triển lành mạnh', role: 'advice', prompt: 'Việc có thể làm để quan hệ rõ và bền hơn.' }
      ]
    },
    career5: {
      name: 'La bàn sự nghiệp năm lá',
      description: 'Nhìn vị trí hiện tại, thế mạnh, điểm nghẽn, cơ hội và hành động.',
      topics: ['career'],
      positions: [
        { title: 'Vị trí nghề nghiệp hiện tại', role: 'present', prompt: 'Thực trạng và nhịp công việc.' },
        { title: 'Thế mạnh nên dùng', role: 'support', prompt: 'Năng lực hoặc nguồn lực đang có lợi.' },
        { title: 'Điểm nghẽn', role: 'obstacle', prompt: 'Điều làm chậm hoặc làm sai hướng.' },
        { title: 'Cơ hội đáng theo dõi', role: 'opportunity', prompt: 'Cánh cửa có thể mở nếu chủ động.' },
        { title: 'Bước nghề nghiệp kế tiếp', role: 'advice', prompt: 'Hành động thực tế và tiêu chí quyết định.' }
      ]
    },
    money5: {
      name: 'Bản đồ tài chính năm lá',
      description: 'Đọc thói quen, rủi ro, nguồn lực, cơ hội và nguyên tắc hành động.',
      topics: ['money'],
      positions: [
        { title: 'Tình trạng nguồn lực', role: 'present', prompt: 'Cách tiền và nguồn lực đang vận động.' },
        { title: 'Thói quen ảnh hưởng', role: 'pattern', prompt: 'Khuôn mẫu lặp lại đang làm mạnh hoặc làm yếu nền tài chính.' },
        { title: 'Rủi ro cần quản lý', role: 'obstacle', prompt: 'Điều cần kiểm tra thay vì phớt lờ.' },
        { title: 'Nguồn lực có thể tận dụng', role: 'support', prompt: 'Kỹ năng, người hỗ trợ hoặc lựa chọn thực tế.' },
        { title: 'Nguyên tắc hành động', role: 'advice', prompt: 'Việc nên làm trước khi ra quyết định tiền bạc.' }
      ]
    },
    decision6: {
      name: 'So sánh hai lựa chọn',
      description: 'Không phán “đúng/sai”; làm rõ lợi ích, cái giá và điều kiện của hai hướng.',
      topics: ['decision'],
      positions: [
        { title: 'Điều bạn thật sự cần', role: 'core', prompt: 'Giá trị hoặc nhu cầu nằm dưới câu hỏi.' },
        { title: 'Lợi thế của lựa chọn A', role: 'optionAplus', prompt: 'Điều hướng A có thể đem lại.' },
        { title: 'Cái giá của lựa chọn A', role: 'optionAminus', prompt: 'Rủi ro hoặc trách nhiệm đi kèm A.' },
        { title: 'Lợi thế của lựa chọn B', role: 'optionBplus', prompt: 'Điều hướng B có thể đem lại.' },
        { title: 'Cái giá của lựa chọn B', role: 'optionBminus', prompt: 'Rủi ro hoặc trách nhiệm đi kèm B.' },
        { title: 'Tiêu chí để quyết định', role: 'advice', prompt: 'Câu hỏi thực tế bạn cần trả lời trước khi chọn.' }
      ]
    },
    horseshoe7: {
      name: 'Móng ngựa bảy lá',
      description: 'Bức tranh rộng gồm nền, hiện tại, điều ẩn, hỗ trợ, trở ngại, hành động và xu hướng.',
      positions: [
        { title: 'Nền quá khứ', role: 'past', prompt: 'Điều đã tạo quán tính cho hiện tại.' },
        { title: 'Hiện tại', role: 'present', prompt: 'Chủ đề trung tâm lúc này.' },
        { title: 'Điều chưa nhìn thấy', role: 'hidden', prompt: 'Yếu tố ẩn hoặc giả định cần kiểm tra.' },
        { title: 'Điều đang hỗ trợ', role: 'support', prompt: 'Nguồn lực, người hoặc thái độ có lợi.' },
        { title: 'Điều đang cản', role: 'obstacle', prompt: 'Khó khăn hoặc khuôn mẫu lặp lại cần xử lý.' },
        { title: 'Hành động nên ưu tiên', role: 'advice', prompt: 'Bước có thể làm trong đời thực.' },
        { title: 'Xu hướng', role: 'outcome', prompt: 'Hướng có khả năng phát triển nếu tiếp tục như hiện tại.' }
      ]
    },
    celtic10: {
      name: 'Thập Tự Celtic mười lá',
      description: 'Trải bài sâu cho tình huống nhiều lớp; đọc hiện trạng, ảnh hưởng, nội tâm, môi trường và xu hướng.',
      positions: [
        { title: 'Trái tim vấn đề', role: 'present', prompt: 'Chủ đề trung tâm của câu hỏi.' },
        { title: 'Lực giao cắt', role: 'obstacle', prompt: 'Điều thách thức hoặc thay đổi hướng đi.' },
        { title: 'Nền sâu', role: 'root', prompt: 'Động lực gốc hoặc điều chưa được gọi tên.' },
        { title: 'Quá khứ gần', role: 'past', prompt: 'Điều đang rời khỏi ảnh hưởng trực tiếp.' },
        { title: 'Điều bạn hướng tới', role: 'conscious', prompt: 'Mục tiêu, kỳ vọng hoặc điều đang nghĩ nhiều.' },
        { title: 'Tương lai gần', role: 'nearFuture', prompt: 'Bước phát triển kế tiếp nếu không đổi hướng lớn.' },
        { title: 'Bạn đang đứng ở đâu', role: 'self', prompt: 'Thái độ và cách bạn tác động tình huống.' },
        { title: 'Môi trường và người khác', role: 'environment', prompt: 'Ảnh hưởng bên ngoài và điều không hoàn toàn kiểm soát.' },
        { title: 'Hy vọng và nỗi sợ', role: 'hopes', prompt: 'Điều mong muốn hoặc lo lắng đang tô màu cách nhìn.' },
        { title: 'Kết quả tổng hợp', role: 'outcome', prompt: 'Kết quả có khả năng nếu các xu hướng hiện tại tiếp tục.' }
      ]
    }
  };

  const suggestedQuestions = {
    general: [
      'Tôi cần hiểu điều gì quan trọng nhất trong giai đoạn hiện tại?',
      'Khuôn mẫu lặp lại nào đang ảnh hưởng đến lựa chọn của tôi và tôi có thể thay đổi thế nào?',
      'Trong ba tháng tới, tôi nên ưu tiên điều gì để tiến về phía trước?'
    ],
    love: [
      'Tôi cần hiểu gì về động lực hiện tại của mối quan hệ này?',
      'Tôi có thể làm gì để xây một mối quan hệ lành mạnh và rõ ràng hơn?',
      'Khuôn mẫu lặp lại tình cảm nào tôi đang lặp lại và cần thay đổi?'
    ],
    career: [
      'Ba tháng tới tôi nên ưu tiên năng lực nào để phát triển sự nghiệp?',
      'Điều gì đang cản tôi tiến lên trong công việc và bước thực tế tiếp theo là gì?',
      'Môi trường nghề nghiệp nào phù hợp nhất với năng lực hiện tại của tôi?'
    ],
    money: [
      'Thói quen nào đang ảnh hưởng mạnh nhất đến nền tài chính của tôi?',
      'Tôi cần kiểm tra điều gì trước khi đưa ra quyết định tài chính này?',
      'Nguồn lực nào tôi đang bỏ quên và có thể sử dụng tốt hơn?'
    ],
    decision: [
      'Tôi cần cân nhắc điều gì để lựa chọn giữa phương án A và phương án B?',
      'Lợi ích, cái giá và điều kiện thành công của từng lựa chọn là gì?',
      'Quyết định nào phù hợp hơn với giá trị và mục tiêu dài hạn của tôi?'
    ],
    self: [
      'Bài học nội tâm nào đang cần được nhìn rõ trong giai đoạn này?',
      'Tôi cần buông điều gì và nuôi dưỡng điều gì để hồi phục?',
      'Bước nhỏ nào giúp tôi lấy lại sự tự tin và quyền chủ động?'
    ]
  };

  let currentReading = null;
  let isInitialized = false;
  let lastPromptTopic = null;

  function secureRandom(max) {
    if (window.crypto?.getRandomValues) {
      const array = new Uint32Array(1);
      window.crypto.getRandomValues(array);
      return array[0] % max;
    }
    return Math.floor(Math.random() * max);
  }

  function normalizeText(value) {
    return String(value || '').toLocaleLowerCase('vi-VN').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  }

  function countTopicMatches(normalized, topic) {
    return topicKeywords[topic].reduce((score, phrase) => score + (normalized.includes(normalizeText(phrase)) ? 2 : 0), 0);
  }

  function inferTopic(question, selectedTopic = 'auto') {
    if (selectedTopic && selectedTopic !== 'auto') return selectedTopic;
    const normalized = normalizeText(question);
    const scored = Object.keys(topicKeywords).map(topic => [topic, countTopicMatches(normalized, topic)]).sort((a, b) => b[1] - a[1]);
    return scored[0]?.[1] > 0 ? scored[0][0] : 'general';
  }

  function isClosedQuestion(question) {
    const normalized = normalizeText(question).trim();
    return /^(co|lieu|se|bao gio|khi nao|anh ay co|co ay co|toi co nen|nen hay khong|co phai)/.test(normalized) || normalized.includes(' co nen ') || normalized.includes(' co khong');
  }

  function extractFocus(question) {
    const stop = new Set(['toi','cua','va','la','co','nen','gi','trong','voi','de','mot','nhung','dang','se','nay','the','nao','khi','ve','cho','theo','duoc','khong','can','bao','gio','lieu','sap','thang','tuan','nam','uu','tien','dieu','phat','trien','hien','tai','muon','biet','hay','neu','thi','ma','tu','den','gan']);
    const words = normalizeText(question).replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(word => word.length > 2 && !stop.has(word));
    return [...new Set(words)].slice(0, 5);
  }

  function rewriteQuestion(question, topic, horizon) {
    let cleaned = question.trim().replace(/[?？]+$/, '');
    cleaned = cleaned
      .replace(/^(liệu|có phải|có|sẽ|bao giờ|khi nào)\s+/i, '')
      .replace(/^tôi có nên\s+/i, '')
      .replace(/\s+(có không|hay không|không)$/i, '')
      .trim();
    if (isClosedQuestion(question)) cleaned = cleaned.replace(/\bcó\b/gi, ' ').replace(/\s+/g, ' ').trim();
    const horizonText = horizonLabels[horizon] || horizonLabels.open;
    if (!cleaned) return suggestedQuestions[topic]?.[0] || suggestedQuestions.general[0];
    if (topic === 'love') return `Tôi cần hiểu điều gì về động lực của ${cleaned.toLocaleLowerCase('vi-VN')} và tôi có thể hành động thế nào để rõ ràng, lành mạnh hơn trong ${horizonText.toLocaleLowerCase('vi-VN')}?`;
    if (topic === 'career') return `Điều gì đang ảnh hưởng đến ${cleaned.toLocaleLowerCase('vi-VN')}, và bước nghề nghiệp thực tế nào tôi nên ưu tiên trong ${horizonText.toLocaleLowerCase('vi-VN')}?`;
    if (topic === 'money') return `Tôi cần kiểm tra rủi ro, nguồn lực và nguyên tắc nào trước khi xử lý ${cleaned.toLocaleLowerCase('vi-VN')} trong ${horizonText.toLocaleLowerCase('vi-VN')}?`;
    if (topic === 'decision') return `Lợi ích, cái giá và điều kiện thành công của các lựa chọn liên quan đến ${cleaned.toLocaleLowerCase('vi-VN')} là gì?`;
    if (topic === 'self') return `Khuôn mẫu lặp lại nào bên trong đang ảnh hưởng đến ${cleaned.toLocaleLowerCase('vi-VN')}, và tôi có thể thay đổi bằng bước nào?`;
    return `Tôi cần hiểu điều gì về ${cleaned.toLocaleLowerCase('vi-VN')}, và bước tiếp theo hữu ích nhất trong ${horizonText.toLocaleLowerCase('vi-VN')} là gì?`;
  }

  function scoreQuestion(question, topic, horizon, intention) {
    const length = question.trim().length;
    let score = 0;
    if (length >= 12) score += 25;
    if (length >= 35) score += 20;
    if (/\b(điều gì|làm gì|như thế nào|thế nào|bằng cách nào|cần hiểu|cần biết|cần thay đổi)\b/i.test(question)) score += 25;
    if (!isClosedQuestion(question)) score += 15;
    if (topic !== 'general') score += 5;
    if (horizon !== 'open') score += 5;
    if (intention) score += 5;
    return Math.min(100, score);
  }

  function recommendSpread(topic, intention, question) {
    const length = question.trim().length;
    if (topic === 'decision' || intention === 'decision') return 'decision6';
    if (topic === 'love' && length > 20) return 'love5';
    if (topic === 'career' && length > 20) return 'career5';
    if (topic === 'money' && length > 20) return 'money5';
    if (intention === 'outcome') return length > 65 ? 'horseshoe7' : 'timeline3';
    if (intention === 'pattern' || length > 120) return 'horseshoe7';
    if (length < 25) return 'focus1';
    return 'insight3';
  }

  function analyzeQuestionInput(question, selectedTopic = 'auto', horizon = 'm3', intention = 'clarity', requestedSpread = 'auto') {
    const cleanQuestion = String(question || '').trim();
    const topic = inferTopic(cleanQuestion, selectedTopic);
    const spreadKey = requestedSpread === 'auto' ? recommendSpread(topic, intention, cleanQuestion) : requestedSpread;
    return {
      question: cleanQuestion,
      selectedTopic,
      topic,
      horizon,
      intention,
      spreadKey,
      spread: spreads[spreadKey] || spreads.insight3,
      focus: extractFocus(cleanQuestion),
      questionScore: scoreQuestion(cleanQuestion, topic, horizon, intention),
      closed: isClosedQuestion(cleanQuestion),
      rewrite: rewriteQuestion(cleanQuestion, topic, horizon)
    };
  }

  function readContext() {
    return analyzeQuestionInput(
      $('#tarotQuestion')?.value || '',
      $('#tarotTopic')?.value || 'auto',
      $('#tarotHorizon')?.value || 'm3',
      $('#tarotIntention')?.value || 'clarity',
      $('#tarotSpread')?.value || 'auto'
    );
  }

  function updatePromptChips(topic) {
    const box = $('#tarotPromptChips');
    if (!box) return;
    lastPromptTopic = topic;
    const prompts = suggestedQuestions[topic] || suggestedQuestions.general;
    box.innerHTML = prompts.map((prompt, index) => `<button type="button" class="tarot-prompt-chip" data-prompt-index="${index}">${escapeHtml(prompt)}</button>`).join('');
  }

  function updateQuestionCoach() {
    const context = readContext();
    if (context.topic !== lastPromptTopic) updatePromptChips(context.topic);
    const box = $('#tarotQuestionCoach');
    if (!box) return;
    const scoreClass = context.questionScore >= 75 ? 'excellent' : context.questionScore >= 50 ? 'good' : 'weak';
    const scoreLabel = context.questionScore >= 75 ? 'Câu hỏi rõ và có thể hành động' : context.questionScore >= 50 ? 'Câu hỏi dùng được, có thể làm rõ hơn' : 'Nên cụ thể và mở hơn';
    const recommended = spreads[context.spreadKey];
    const closedNote = context.closed ? `<div class="question-rewrite"><span>↻</span><div><strong>Câu hỏi đang thiên về Có/Không</strong><p>Tarot hữu ích hơn khi làm rõ nguyên nhân, lựa chọn và hành động.</p><button type="button" id="applyTarotRewrite">Dùng câu hỏi gợi ý</button></div></div>` : '';
    box.innerHTML = `
      <div class="question-score ${scoreClass}">
        <div class="score-ring" style="--score:${context.questionScore}"><strong>${context.questionScore}</strong><span>/100</span></div>
        <div><strong>${scoreLabel}</strong><p>Chủ đề nhận diện: ${escapeHtml(topicLabels[context.topic])}. Trải bài phù hợp: ${escapeHtml(recommended.name)}.</p></div>
      </div>
      ${closedNote}
      <div class="spread-recommendation"><span>✦</span><div><strong>${escapeHtml(recommended.name)}</strong><p>${escapeHtml(recommended.description)}</p></div></div>`;
    const rewriteButton = $('#applyTarotRewrite');
    if (rewriteButton) rewriteButton.addEventListener('click', () => {
      $('#tarotQuestion').value = context.rewrite;
      updateQuestionCoach();
    });
    updateSpreadPreview();
  }

  function updateSpreadPreview() {
    const context = readContext();
    const preview = $('#tarotSpreadPreview');
    if (!preview) return;
    preview.innerHTML = `<div class="spread-preview-head"><strong>${escapeHtml(context.spread.name)}</strong><span>${context.spread.positions.length} lá</span></div><div class="spread-position-pills">${context.spread.positions.map((position, index) => `<span><b>${index + 1}</b>${escapeHtml(position.title)}</span>`).join('')}</div>`;
  }

  function drawCards(count, excludedIds = []) {
    const data = window.LW_TAROT_DATA;
    const pool = data.cards.filter(card => !excludedIds.includes(card.id));
    const cards = [];
    for (let index = 0; index < count && pool.length; index += 1) {
      const chosenIndex = secureRandom(pool.length);
      const card = pool.splice(chosenIndex, 1)[0];
      cards.push({ id: card.id, reversed: secureRandom(100) < 30 });
    }
    return cards;
  }

  function orientedText(card, reversed) {
    return reversed ? card.reversed : card.upright;
  }

  function domainText(card, topic) {
    if (topic === 'love') return card.love;
    if (topic === 'career') return card.career;
    if (topic === 'money') return card.money;
    if (topic === 'self') return card.wellbeing || card.advice;
    if (topic === 'decision') return `${card.advice} ${card.warning ? `Điều phải kiểm tra: ${card.warning}` : ''}`;
    return card.lesson || card.advice;
  }

  function orientationLens(card, reversed) {
    if (!reversed) return 'Thông điệp của lá đang thể hiện khá trực tiếp qua hoàn cảnh và hành động.';
    if ((card.polarity ?? 0) > 0) return 'Khi ngược, tiềm năng tích cực có thể bị chặn, diễn ra bên trong hoặc cần điều chỉnh trước khi bộc lộ.';
    if ((card.polarity ?? 0) < 0) return 'Khi ngược, khó khăn có thể đang được nhận ra và tháo gỡ, hoặc bị dồn nén nên cần xử lý có ý thức.';
    return 'Khi lá xuất hiện ngược, vấn đề có thể bị trì hoãn, dồn nén hoặc cần xem lại cách tiếp cận.';
  }

  const roleBridges = {
    core: 'Ở vị trí trọng tâm, lá này trả lời trực tiếp điều cần nhận ra trước tiên.',
    present: 'Ở vị trí hiện tại, lá này mô tả chủ đề đang nổi bật nhất, không nhất thiết là toàn bộ sự thật.',
    obstacle: 'Ở vị trí trở ngại, mặt bóng và cảnh báo của lá cần được ưu tiên hơn lời hứa tích cực.',
    advice: 'Ở vị trí lời khuyên, hãy đọc lá như một hành động hoặc nguyên tắc có thể áp dụng.',
    outcome: 'Ở vị trí xu hướng, đây là hướng có khả năng phát triển nếu các lựa chọn hiện tại không đổi đáng kể.',
    past: 'Ở vị trí nền quá khứ, lá cho biết quán tính hoặc bài học vẫn còn ảnh hưởng.',
    support: 'Ở vị trí hỗ trợ, lá chỉ nguồn lực có thể chủ động dùng chứ không phải may mắn tự đến.',
    opportunity: 'Ở vị trí cơ hội, lá cho biết cánh cửa cần được nhận ra và đáp ứng bằng hành động.',
    hidden: 'Ở vị trí điều ẩn, lá gợi ý giả định hoặc yếu tố cần kiểm chứng thay vì kết luận vội.',
    self: 'Ở vị trí của bạn, lá phản ánh thái độ, nhu cầu hoặc cách bạn đang góp phần tạo nên tình huống.',
    other: 'Ở vị trí phía bên kia, đây là biểu hiện có thể quan sát trong mối quan hệ, không phải đọc tâm trí hay ý định chắc chắn.',
    connection: 'Ở vị trí sợi dây kết nối, lá cho biết cơ chế đang kéo hai phía lại gần hoặc khiến họ lặp lại cùng một khuôn mẫu.',
    pattern: 'Ở vị trí khuôn mẫu lặp lại, lá cần được đọc như một thói quen lặp lại có thể thay đổi.',
    optionAplus: 'Đối với lợi thế của A, lá chỉ điều có thể phát triển nếu A được thực hiện tốt.',
    optionAminus: 'Đối với cái giá của A, lá chỉ rủi ro, trách nhiệm hoặc phần dễ bị xem nhẹ.',
    optionBplus: 'Đối với lợi thế của B, lá chỉ điều có thể phát triển nếu B được thực hiện tốt.',
    optionBminus: 'Đối với cái giá của B, lá chỉ rủi ro, trách nhiệm hoặc phần dễ bị xem nhẹ.',
    root: 'Ở vị trí nền sâu, lá chỉ động lực gốc có thể chưa được nói thành lời.',
    conscious: 'Ở vị trí ý thức, lá phản ánh điều bạn đang cố đạt hoặc cách bạn muốn câu chuyện kết thúc.',
    nearFuture: 'Ở vị trí tương lai gần, lá mô tả bước tiếp theo có khả năng xuất hiện chứ không phải sự kiện cố định.',
    environment: 'Ở vị trí môi trường, lá phản ánh lực bên ngoài, người liên quan hoặc bối cảnh bạn không kiểm soát hoàn toàn.',
    hopes: 'Ở vị trí hy vọng và nỗi sợ, lá cho biết điều đang tô màu cách bạn diễn giải mọi dấu hiệu.'
  };

  function interpretCard(card, draw, position, context) {
    const orientation = draw.reversed ? 'Ngược' : 'Xuôi';
    const focusText = context.focus.length ? `Trọng tâm được nối với các từ khóa “${context.focus.join(', ')}”.` : 'Trọng tâm được nối với toàn bộ câu hỏi đã viết.';
    return {
      core: orientedText(card, draw.reversed),
      domain: domainText(card, context.topic),
      bridge: roleBridges[position.role] || position.prompt,
      lens: orientationLens(card, draw.reversed),
      focus: focusText,
      action: position.role === 'obstacle' ? `Kiểm tra: ${card.warning}` : card.advice,
      orientation
    };
  }

  function effectivePolarity(card, reversed) {
    let score = card.polarity ?? 0;
    if (reversed && score > 0) score -= 1;
    else if (reversed && score < 0) score += 0.5;
    return score;
  }

  function summarizeReading(reading) {
    const cards = reading.draws.map(draw => ({ ...window.LW_TAROT_DATA.byId[draw.id], reversed: draw.reversed }));
    const majors = cards.filter(card => card.arcana === 'Ẩn chính');
    const reversals = cards.filter(card => card.reversed);
    const suitCounts = cards.reduce((acc, card) => {
      if (card.suit) acc[card.suit] = (acc[card.suit] || 0) + 1;
      return acc;
    }, {});
    const dominantSuitEntry = Object.entries(suitCounts).sort((a, b) => b[1] - a[1])[0];
    const dominantSuit = dominantSuitEntry ? window.LW_TAROT_DATA.suits[dominantSuitEntry[0]] : null;
    const score = cards.reduce((total, card) => total + effectivePolarity(card, card.reversed), 0) / Math.max(cards.length, 1);
    const tone = score > 0.45 ? 'thuận lợi nhưng cần chủ động' : score < -0.45 ? 'nhiều áp lực và cần điều chỉnh' : 'pha trộn, kết quả phụ thuộc cách phản hồi';
    const keywordCounts = {};
    cards.flatMap(card => card.keywords || []).forEach(keyword => { keywordCounts[keyword] = (keywordCounts[keyword] || 0) + 1; });
    const themes = Object.entries(keywordCounts).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([keyword]) => keyword);
    const outcomeIndex = reading.context.spread.positions.findIndex(position => ['outcome', 'nearFuture'].includes(position.role));
    const decisiveDraw = reading.draws[outcomeIndex >= 0 ? outcomeIndex : reading.draws.length - 1];
    const decisiveCard = window.LW_TAROT_DATA.byId[decisiveDraw.id];
    const direct = reading.context.closed
      ? `Nếu buộc phải trả lời theo xu hướng, trải bài nghiêng về: “${decisiveCard.yesNo}” Tuy nhiên câu trả lời có điều kiện và phụ thuộc vào hành động được nêu trong trải bài.`
      : `Câu trả lời cốt lõi: ${domainText(decisiveCard, reading.context.topic)} ${decisiveDraw.reversed ? 'Thông điệp tích cực của lá hiện chưa thể hiện đầy đủ và cần được điều chỉnh trước.' : ''}`;

    const patternNotes = [];
    if (majors.length >= Math.ceil(cards.length / 2)) patternNotes.push(`${majors.length}/${cards.length} lá Ẩn chính: câu hỏi chạm một bài học hoặc bước chuyển lớn hơn sự kiện trước mắt.`);
    if (dominantSuit) patternNotes.push(`Bộ ${dominantSuit.name} nổi bật: trọng tâm nghiêng về ${dominantSuit.element === 'Lửa' ? 'động lực và hành động' : dominantSuit.element === 'Nước' ? 'cảm xúc và kết nối' : dominantSuit.element === 'Khí' ? 'tư duy, lời nói và quyết định' : 'công việc, tiền bạc và nền tảng thực tế'}.`);
    if (reversals.length >= Math.ceil(cards.length / 2)) patternNotes.push(`${reversals.length} lá ngược: nhiều vấn đề đang bị dồn nén, trì hoãn hoặc cần thay đổi cách thể hiện.`);
    if (!patternNotes.length) patternNotes.push('Trải bài không bị một nhóm thông điệp lấn át; cần đọc sự liên kết giữa từng vị trí hơn là tìm một lá “quyết định tất cả”.');

    const adviceCards = reading.context.spread.positions.map((position, index) => ({ position, card: cards[index] })).filter(item => ['advice','support','opportunity','core'].includes(item.position.role));
    const actionPool = [...adviceCards, ...cards.map(card => ({ card }))];
    const actions = [];
    for (const item of actionPool) {
      const advice = item.card?.advice;
      if (advice && !actions.includes(advice)) actions.push(advice);
      if (actions.length >= 3) break;
    }
    const warnings = cards.map(card => card.warning).filter(Boolean).filter((value, index, array) => array.indexOf(value) === index).slice(0, 3);

    return { tone, themes, direct, patternNotes, actions, warnings, majors: majors.length, reversals: reversals.length, dominantSuit };
  }

  function cardMarkup(draw, position, index, context) {
    const card = window.LW_TAROT_DATA.byId[draw.id];
    const reading = interpretCard(card, draw, position, context);
    const color = card.color || 'violet';
    return `
      <article class="tarot-reading-card" data-card-id="${escapeHtml(card.id)}">
        <div class="tarot-card-column">
          <div class="tarot-card-visual tarot-v5 ${draw.reversed ? 'reversed' : ''} suit-${escapeHtml(color)}" style="animation-delay:${index * 90}ms">
            <span class="roman">${escapeHtml(card.roman || card.numeral || card.number)}</span>
            <span class="tarot-symbol">${escapeHtml(card.symbol)}</span>
            <span class="tarot-name">${escapeHtml(card.name)}</span>
          </div>
          <div class="card-orientation ${draw.reversed ? 'is-reversed' : ''}">${draw.reversed ? '↻ Lá ngược' : '↑ Lá xuôi'}</div>
        </div>
        <div class="tarot-card-reading">
          <div class="position-kicker"><span>${index + 1}</span><div><small>VỊ TRÍ</small><strong>${escapeHtml(position.title)}</strong></div></div>
          <h3>${escapeHtml(card.name)}</h3>
          <div class="tag-row">${(card.keywords || []).map(keyword => `<span class="tag">${escapeHtml(keyword)}</span>`).join('')}</div>
          <p class="position-purpose">${escapeHtml(position.prompt)}</p>
          <div class="reading-block primary-reading"><strong>Thông điệp tại vị trí này</strong><p>${escapeHtml(reading.bridge)} ${escapeHtml(reading.core)}</p></div>
          <div class="reading-block"><strong>Liên hệ trực tiếp với câu hỏi</strong><p>${escapeHtml(reading.domain)} ${escapeHtml(reading.focus)}</p></div>
          <details class="tarot-deep-detail">
            <summary>Phân tích sâu hơn</summary>
            <div class="deep-grid">
              <p><b>Chiều xuôi/ngược:</b> ${escapeHtml(reading.lens)}</p>
              <p><b>Tình yêu:</b> ${escapeHtml(card.love)}</p>
              <p><b>Sự nghiệp:</b> ${escapeHtml(card.career)}</p>
              <p><b>Tài chính:</b> ${escapeHtml(card.money)}</p>
              <p><b>Nhịp sống:</b> ${escapeHtml(card.wellbeing || 'Giữ nhịp sống thực tế và tìm hỗ trợ chuyên môn khi cần.')}</p>
              <p><b>Thời điểm biểu tượng:</b> ${escapeHtml(card.timing)}</p>
            </div>
          </details>
          <div class="card-action"><span>→</span><p><strong>Hành động:</strong> ${escapeHtml(reading.action)}</p></div>
        </div>
      </article>`;
  }

  function summaryMarkup(reading) {
    const summary = summarizeReading(reading);
    return `
      <section class="tarot-synthesis">
        <div class="synthesis-hero">
          <div><span class="kicker">CÂU TRẢ LỜI TỔNG HỢP</span><h2>${escapeHtml(summary.direct)}</h2></div>
          <div class="tone-badge"><small>NHỊP TRẢI BÀI</small><strong>${escapeHtml(summary.tone)}</strong></div>
        </div>
        <div class="synthesis-grid">
          <article><span>✦</span><h3>Chủ đề lặp lại</h3><p>${summary.themes.length ? summary.themes.map(escapeHtml).join(' · ') : 'Cần đọc theo vị trí cụ thể'}</p></article>
          <article><span>◈</span><h3>Cấu trúc bộ bài</h3><p>${summary.majors} lá Ẩn chính · ${summary.reversals} lá ngược${summary.dominantSuit ? ` · ${escapeHtml(summary.dominantSuit.name)} nổi bật` : ''}</p></article>
          <article><span>⌁</span><h3>Khung thời gian</h3><p>${escapeHtml(horizonLabels[reading.context.horizon])}. Thời điểm Tarot là biểu tượng, không phải lịch hẹn chắc chắn.</p></article>
        </div>
        <div class="pattern-list">${summary.patternNotes.map(note => `<p><span>•</span>${escapeHtml(note)}</p>`).join('')}</div>
        <div class="tarot-plan-grid">
          <article class="action-plan"><span class="kicker">KẾ HOẠCH HÀNH ĐỘNG</span><ol>${summary.actions.map(action => `<li>${escapeHtml(action)}</li>`).join('')}</ol></article>
          <article class="watch-plan"><span class="kicker">ĐIỀU CẦN KIỂM TRA</span><ul>${summary.warnings.map(warning => `<li>${escapeHtml(warning)}</li>`).join('')}</ul></article>
        </div>
      </section>`;
  }

  function readingToText(reading) {
    const summary = summarizeReading(reading);
    const lines = [
      'LINHWINX TAROT 78 LÁ',
      `Câu hỏi: ${reading.context.question}`,
      `Chủ đề: ${topicLabels[reading.context.topic]}`,
      `Trải bài: ${reading.context.spread.name}`,
      `Khung thời gian: ${horizonLabels[reading.context.horizon]}`,
      '',
      `TỔNG HỢP: ${summary.direct}`,
      ...summary.patternNotes.map(note => `- ${note}`),
      ''
    ];
    reading.draws.forEach((draw, index) => {
      const card = window.LW_TAROT_DATA.byId[draw.id];
      const position = reading.context.spread.positions[index] || { title: 'Lá làm rõ', role: 'core', prompt: 'Thông tin bổ sung.' };
      const interpretation = interpretCard(card, draw, position, reading.context);
      lines.push(`${index + 1}. ${position.title}: ${card.name} (${draw.reversed ? 'Ngược' : 'Xuôi'})`);
      lines.push(`   ${interpretation.core}`);
      lines.push(`   Liên hệ: ${interpretation.domain}`);
      lines.push(`   Hành động: ${interpretation.action}`);
    });
    lines.push('', 'Kết quả mang tính biểu tượng và tự suy ngẫm, không phải dự đoán chắc chắn hoặc thay thế tư vấn chuyên môn.');
    return lines.join('\n');
  }

  function renderReading(reading, options = {}) {
    const table = $('#tarotTable');
    if (!table) return;
    currentReading = reading;
    const cardsHtml = reading.draws.map((draw, index) => {
      const position = reading.context.spread.positions[index] || { title: `Lá làm rõ ${index - reading.context.spread.positions.length + 1}`, role: 'core', prompt: 'Thông tin bổ sung giúp làm rõ điểm còn mơ hồ.' };
      return cardMarkup(draw, position, index, reading.context);
    }).join('');
    table.innerHTML = `
      <div class="tarot-results tarot-v5-results">
        <div class="reading-context-bar">
          <div><small>CÂU HỎI</small><strong>“${escapeHtml(reading.context.question)}”</strong></div>
          <div class="context-tags"><span>${escapeHtml(topicLabels[reading.context.topic])}</span><span>${escapeHtml(horizonLabels[reading.context.horizon])}</span><span>${escapeHtml(reading.context.spread.name)}</span></div>
        </div>
        ${summaryMarkup(reading)}
        <div class="tarot-reading-list">${cardsHtml}</div>
        <div class="tarot-result-actions">
          <button type="button" class="primary-btn" id="drawClarifier">Rút 1 lá làm rõ ✦</button>
          <button type="button" class="ghost-btn" id="saveTarotReading">Lưu vào nhật ký</button>
          <button type="button" class="ghost-btn" id="copyTarotReading">Sao chép kết quả</button>
          <button type="button" class="ghost-btn" id="repeatTarotReading">Trải lại cùng câu hỏi</button>
        </div>
        <div class="safety-note"><strong>Cách dùng đúng:</strong> Tarot gợi mở những khuôn mẫu và lựa chọn. Không dùng kết quả để khẳng định chắc chắn người khác phản bội, dự đoán tai nạn, bệnh tật, mang thai, kiện tụng hoặc lợi nhuận đầu tư. Với quyết định quan trọng, hãy kiểm tra dữ kiện và tìm chuyên gia phù hợp.</div>
      </div>`;

    $('#drawClarifier')?.addEventListener('click', drawClarifier);
    $('#saveTarotReading')?.addEventListener('click', () => saveReading(currentReading));
    $('#copyTarotReading')?.addEventListener('click', copyCurrentReading);
    $('#repeatTarotReading')?.addEventListener('click', () => drawTarot(true));
    if (!options.skipScroll) table.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function drawTarot(isRepeat = false) {
    const context = readContext();
    if (context.question.length < 8) {
      $('#tarotQuestion')?.focus();
      showInlineError('Hãy viết một câu hỏi có ít nhất 8 ký tự. Câu hỏi càng rõ, phần tổng hợp càng hữu ích.');
      return;
    }
    clearInlineError();
    const button = $('#drawTarot');
    if (button) {
      button.disabled = true;
      button.innerHTML = '<span class="shuffle-glyph">✦</span> Đang xáo bộ bài và ghép câu chuyện…';
    }
    const delay = isRepeat ? 350 : 700;
    setTimeout(() => {
      const reading = {
        id: `tarot-${Date.now()}-${secureRandom(100000)}`,
        createdAt: new Date().toISOString(),
        context: {
          question: context.question,
          topic: context.topic,
          horizon: context.horizon,
          intention: context.intention,
          focus: context.focus,
          closed: context.closed,
          spreadKey: context.spreadKey,
          spread: context.spread
        },
        draws: drawCards(context.spread.positions.length)
      };
      renderReading(reading);
      if (button) {
        button.disabled = false;
        button.innerHTML = 'XÁO BỘ BÀI & BẮT ĐẦU LUẬN GIẢI <span>✦</span>';
      }
    }, delay);
  }

  function drawClarifier() {
    if (!currentReading || currentReading.draws.length >= 12) return;
    const excluded = currentReading.draws.map(draw => draw.id);
    const [extra] = drawCards(1, excluded);
    if (!extra) return;
    currentReading.draws.push(extra);
    renderReading(currentReading, { skipScroll: true });
    const items = $$('.tarot-reading-card');
    items.at(-1)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function showInlineError(message) {
    const box = $('#tarotInlineError');
    if (!box) return;
    box.textContent = message;
    box.classList.remove('hidden');
  }

  function clearInlineError() {
    $('#tarotInlineError')?.classList.add('hidden');
  }

  function loadHistory() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveReading(reading) {
    if (!reading) return;
    const history = loadHistory().filter(item => item.id !== reading.id);
    history.unshift(reading);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(0, MAX_HISTORY)));
    renderHistory();
    const button = $('#saveTarotReading');
    if (button) button.textContent = 'Đã lưu ✓';
  }

  function renderHistory() {
    const container = $('#tarotHistoryList');
    if (!container) return;
    const history = loadHistory();
    if (!history.length) {
      container.innerHTML = '<div class="tarot-history-empty">Chưa có trải bài đã lưu. Sau khi xem kết quả, bấm “Lưu vào nhật ký”.</div>';
      return;
    }
    container.innerHTML = history.map(item => {
      const date = new Date(item.createdAt);
      const cardNames = item.draws.slice(0, 4).map(draw => window.LW_TAROT_DATA.byId[draw.id]?.name).filter(Boolean).join(' · ');
      return `<article class="tarot-history-item"><button type="button" data-history-open="${escapeHtml(item.id)}"><small>${date.toLocaleDateString('vi-VN')} · ${escapeHtml(topicLabels[item.context.topic] || '')}</small><strong>${escapeHtml(item.context.question)}</strong><span>${escapeHtml(cardNames)}${item.draws.length > 4 ? '…' : ''}</span></button><button type="button" class="history-delete" data-history-delete="${escapeHtml(item.id)}" aria-label="Xóa trải bài">×</button></article>`;
    }).join('');
  }

  function openHistory(id) {
    const reading = loadHistory().find(item => item.id === id);
    if (!reading) return;
    if (!reading.context.spread && reading.context.spreadKey) reading.context.spread = spreads[reading.context.spreadKey];
    $('#tarotQuestion').value = reading.context.question;
    $('#tarotTopic').value = reading.context.topic;
    $('#tarotHorizon').value = reading.context.horizon;
    $('#tarotIntention').value = reading.context.intention;
    $('#tarotSpread').value = reading.context.spreadKey;
    updateQuestionCoach();
    renderReading(reading);
  }

  function deleteHistory(id) {
    const history = loadHistory().filter(item => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    renderHistory();
  }

  async function copyCurrentReading() {
    if (!currentReading) return;
    const text = readingToText(currentReading);
    try {
      await navigator.clipboard.writeText(text);
      const button = $('#copyTarotReading');
      if (button) button.textContent = 'Đã sao chép ✓';
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
  }

  function renderLibrary(filter = '') {
    const grid = $('#tarotLibraryGrid');
    if (!grid || !window.LW_TAROT_DATA) return;
    const normalized = normalizeText(filter);
    const suit = $('#tarotLibrarySuit')?.value || 'all';
    const cards = window.LW_TAROT_DATA.cards.filter(card => {
      const matchesText = !normalized || normalizeText(`${card.name} ${(card.keywords || []).join(' ')}`).includes(normalized);
      const matchesSuit = suit === 'all' || (suit === 'major' ? card.arcana === 'Ẩn chính' : card.suit === suit);
      return matchesText && matchesSuit;
    });
    grid.innerHTML = cards.map(card => `<details class="tarot-library-card"><summary><span>${escapeHtml(card.symbol)}</span><div><strong>${escapeHtml(card.name)}</strong><small>${escapeHtml(card.arcana)}${card.suitName ? ` · ${escapeHtml(card.suitName)}` : ''}</small></div></summary><div><p><b>Xuôi:</b> ${escapeHtml(card.upright)}</p><p><b>Ngược:</b> ${escapeHtml(card.reversed)}</p><p><b>Tình yêu:</b> ${escapeHtml(card.love)}</p><p><b>Sự nghiệp:</b> ${escapeHtml(card.career)}</p><p><b>Tài chính:</b> ${escapeHtml(card.money)}</p><p><b>Hành động:</b> ${escapeHtml(card.advice)}</p></div></details>`).join('');
    $('#tarotLibraryCount').textContent = `${cards.length}/78 lá`;
  }

  function populateSpreadOptions() {
    const select = $('#tarotSpread');
    if (!select) return;
    select.innerHTML = Object.entries(spreads).map(([key, spread]) => `<option value="${escapeHtml(key)}">${escapeHtml(spread.name)}${spread.positions.length ? ` · ${spread.positions.length} lá` : ''}</option>`).join('');
  }

  function init() {
    if (isInitialized || !window.LW_TAROT_DATA) return;
    isInitialized = true;
    populateSpreadOptions();
    updatePromptChips('general');
    updateQuestionCoach();
    renderHistory();
    renderLibrary();

    $('#tarotQuestion')?.addEventListener('input', updateQuestionCoach);
    $('#tarotTopic')?.addEventListener('change', () => {
      const topic = inferTopic($('#tarotQuestion').value, $('#tarotTopic').value);
      updatePromptChips(topic);
      updateQuestionCoach();
    });
    $('#tarotHorizon')?.addEventListener('change', updateQuestionCoach);
    $('#tarotIntention')?.addEventListener('change', updateQuestionCoach);
    $('#tarotSpread')?.addEventListener('change', updateSpreadPreview);
    $('#drawTarot')?.addEventListener('click', () => drawTarot(false));
    $('#tarotPromptChips')?.addEventListener('click', event => {
      const button = event.target.closest('[data-prompt-index]');
      if (!button) return;
      const topic = inferTopic($('#tarotQuestion').value, $('#tarotTopic').value);
      const prompt = (suggestedQuestions[topic] || suggestedQuestions.general)[Number(button.dataset.promptIndex)];
      $('#tarotQuestion').value = prompt;
      updateQuestionCoach();
    });
    $('#tarotHistoryList')?.addEventListener('click', event => {
      const open = event.target.closest('[data-history-open]');
      const remove = event.target.closest('[data-history-delete]');
      if (open) openHistory(open.dataset.historyOpen);
      if (remove) deleteHistory(remove.dataset.historyDelete);
    });
    $('#clearTarotHistory')?.addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY);
      renderHistory();
    });
    $('#tarotLibrarySearch')?.addEventListener('input', event => renderLibrary(event.target.value));
    $('#tarotLibrarySuit')?.addEventListener('change', () => renderLibrary($('#tarotLibrarySearch').value));
  }

  window.LW_TAROT = { init, drawTarot, spreads, renderLibrary, analyzeQuestion: analyzeQuestionInput, summarizeReading };
})();
