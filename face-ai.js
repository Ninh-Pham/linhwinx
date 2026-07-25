(() => {
  'use strict';

  const REMOTE_MODULE_URL = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35/vision_bundle.mjs';
  const REMOTE_WASM_URL = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35/wasm';
  const REMOTE_MODEL_URL = 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/latest/face_landmarker.task';
  const MODULE_URLS = ['./vendor/mediapipe/vision_bundle.mjs', REMOTE_MODULE_URL];
  const WASM_URLS = ['./vendor/mediapipe/wasm', REMOTE_WASM_URL];
  const MODEL_URLS = ['./models/face_landmarker.task', REMOTE_MODEL_URL];

  const state = {
    module: null,
    landmarker: null,
    loading: null,
    lastResult: null,
    lastFeatures: null,
    lastQuality: null,
    mode: 'pending'
  };

  const $ = selector => document.querySelector(selector);
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const round = (value, digits = 3) => Number(value.toFixed(digits));

  function status(kind, title, detail) {
    const panel = $('#faceScanStatus');
    if (!panel) return;
    panel.className = `scan-status ${kind}`;
    panel.innerHTML = `<span class="status-dot"></span><div><strong>${title}</strong><small>${detail}</small></div>`;
  }

  function setQuality(kind, title, detail, metrics = []) {
    const panel = $('#faceQualityPanel');
    if (!panel) return;
    panel.className = `quality-panel ${kind}`;
    panel.innerHTML = `<div><strong>${title}</strong><p>${detail}</p></div>${metrics.length ? `<div class="quality-metrics">${metrics.map(item => `<span><b>${item.value}</b><small>${item.label}</small></span>`).join('')}</div>` : ''}`;
  }

  function enableForm(enabled = true) {
    const form = $('#faceForm');
    if (!form) return;
    form.setAttribute('aria-disabled', String(!enabled));
    form.classList.toggle('is-ready', enabled);
    form.querySelectorAll('select, button[type="submit"]').forEach(el => { el.disabled = !enabled; });
  }

  function updateConfidence(name, value) {
    const badge = document.querySelector(`[data-confidence-for="${name}"]`);
    if (!badge) return;
    if (value == null) {
      badge.textContent = '—';
      badge.className = 'confidence';
      return;
    }
    const n = Math.round(value);
    badge.textContent = `AI ${n}%`;
    badge.className = `confidence ${n >= 82 ? 'high' : n >= 68 ? 'medium' : 'low'}`;
  }

  function setSelect(id, value, confidence) {
    const select = $(`#${id}`);
    if (!select) return;
    if ([...select.options].some(option => option.value === value)) select.value = value;
    updateConfidence(id, confidence);
  }

  async function loadModel() {
    if (state.landmarker) return state.landmarker;
    if (state.loading) return state.loading;

    state.loading = (async () => {
      status('loading', 'Đang tải AI nhận diện khuôn mặt…', 'Lần đầu có thể mất vài giây vì trình duyệt cần tải mô hình khoảng 4 MB.');
      let lastError = null;
      for (const moduleUrl of MODULE_URLS) {
        let visionModule;
        try {
          visionModule = await import(moduleUrl);
        } catch (error) {
          lastError = error;
          continue;
        }
        for (const wasmUrl of WASM_URLS) {
          let vision;
          try {
            vision = await visionModule.FilesetResolver.forVisionTasks(wasmUrl);
          } catch (error) {
            lastError = error;
            continue;
          }
          for (const modelUrl of MODEL_URLS) {
            const options = {
              baseOptions: { modelAssetPath: modelUrl, delegate: 'GPU' },
              runningMode: 'IMAGE',
              numFaces: 2,
              minFaceDetectionConfidence: 0.55,
              minFacePresenceConfidence: 0.55,
              outputFaceBlendshapes: false,
              outputFacialTransformationMatrixes: false
            };
            try {
              state.landmarker = await visionModule.FaceLandmarker.createFromOptions(vision, options);
              state.module = visionModule;
              state.assetSource = modelUrl.startsWith('.') ? 'local' : 'remote';
              return state.landmarker;
            } catch (gpuError) {
              try {
                options.baseOptions = { modelAssetPath: modelUrl, delegate: 'CPU' };
                state.landmarker = await visionModule.FaceLandmarker.createFromOptions(vision, options);
                state.module = visionModule;
                state.assetSource = modelUrl.startsWith('.') ? 'local' : 'remote';
                return state.landmarker;
              } catch (cpuError) {
                lastError = cpuError;
              }
            }
          }
        }
      }
      throw lastError || new Error('Không tải được mô hình Face Landmarker.');
    })().catch(error => {
      state.loading = null;
      throw error;
    });

    return state.loading;
  }

  function point(landmarks, index) {
    const p = landmarks[index];
    if (!p) throw new Error(`Thiếu điểm khuôn mặt ${index}`);
    return p;
  }

  function distance(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y, (a.z || 0) - (b.z || 0));
  }

  function distance2D(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  function midpoint(a, b) {
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, z: ((a.z || 0) + (b.z || 0)) / 2 };
  }

  function lineDistance(pointValue, start, end) {
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const length = Math.hypot(dx, dy) || 1;
    return Math.abs(dy * pointValue.x - dx * pointValue.y + end.x * start.y - end.y * start.x) / length;
  }

  function choiceByThreshold(value, low, high, below, middle, above) {
    if (value < low) return below;
    if (value > high) return above;
    return middle;
  }

  function confidenceFromMargin(value, thresholds, baseQuality) {
    const nearest = Math.min(...thresholds.map(t => Math.abs(value - t)));
    const marginBonus = clamp(nearest * 160, 0, 10);
    return clamp(baseQuality + marginBonus, 55, 96);
  }

  function measureFace(landmarks, image) {
    const p = index => point(landmarks, index);
    const top = p(10);
    const chin = p(152);
    const leftCheek = p(234);
    const rightCheek = p(454);
    const leftTemple = p(127);
    const rightTemple = p(356);
    const leftJaw = p(172);
    const rightJaw = p(397);
    const leftChin = p(149);
    const rightChin = p(378);

    const leftEyeOuter = p(33);
    const leftEyeInner = p(133);
    const rightEyeInner = p(362);
    const rightEyeOuter = p(263);
    const leftEyeTop = p(159);
    const leftEyeBottom = p(145);
    const rightEyeTop = p(386);
    const rightEyeBottom = p(374);

    const leftBrowOuter = p(70);
    const leftBrowInner = p(107);
    const leftBrowApex = p(105);
    const rightBrowInner = p(336);
    const rightBrowOuter = p(300);
    const rightBrowApex = p(334);

    const noseTop = p(168);
    const noseBase = p(2);
    const noseTip = p(1);
    const noseLeft = p(98);
    const noseRight = p(327);

    const mouthLeft = p(61);
    const mouthRight = p(291);
    const lipUpper = p(13);
    const lipLower = p(14);
    const lipOuterTop = p(0);
    const lipOuterBottom = p(17);

    const faceHeight = distance2D(top, chin);
    const cheekWidth = distance2D(leftCheek, rightCheek);
    const foreheadWidth = distance2D(leftTemple, rightTemple);
    const jawWidth = distance2D(leftJaw, rightJaw);
    const chinWidth = distance2D(leftChin, rightChin);
    const leftEyeWidth = distance2D(leftEyeOuter, leftEyeInner);
    const rightEyeWidth = distance2D(rightEyeInner, rightEyeOuter);
    const eyeWidth = (leftEyeWidth + rightEyeWidth) / 2;
    const eyeHeight = (distance2D(leftEyeTop, leftEyeBottom) + distance2D(rightEyeTop, rightEyeBottom)) / 2;
    const eyeGap = distance2D(leftEyeInner, rightEyeInner);
    const leftEyeCenter = midpoint(leftEyeOuter, leftEyeInner);
    const rightEyeCenter = midpoint(rightEyeInner, rightEyeOuter);
    const eyeMid = midpoint(leftEyeCenter, rightEyeCenter);
    const browMidY = (leftBrowInner.y + rightBrowInner.y + leftBrowApex.y + rightBrowApex.y) / 4;

    const rollDegrees = Math.abs(Math.atan2(rightEyeCenter.y - leftEyeCenter.y, rightEyeCenter.x - leftEyeCenter.x) * 180 / Math.PI);
    const yawRatio = Math.abs(distance2D(noseTip, leftCheek) - distance2D(noseTip, rightCheek)) / cheekWidth;
    const bboxWidth = Math.max(...landmarks.map(item => item.x)) - Math.min(...landmarks.map(item => item.x));
    const bboxHeight = Math.max(...landmarks.map(item => item.y)) - Math.min(...landmarks.map(item => item.y));
    const faceArea = bboxWidth * bboxHeight;

    let quality = 94;
    quality -= clamp(rollDegrees - 2, 0, 20) * 1.7;
    quality -= clamp(yawRatio - 0.03, 0, 0.25) * 120;
    if (faceArea < 0.09) quality -= 18;
    if (faceArea < 0.05) quality -= 18;
    quality = clamp(quality, 42, 96);

    const faceRatio = faceHeight / cheekWidth;
    const foreheadRatio = foreheadWidth / cheekWidth;
    const jawRatio = jawWidth / cheekWidth;
    const chinRatio = chinWidth / jawWidth;
    const foreheadHeightRatio = (browMidY - top.y) / faceHeight;

    let faceShape = 'oval';
    if (jawRatio > foreheadRatio * 1.07) faceShape = 'triangle';
    else if (foreheadRatio > jawRatio + 0.12 && chinRatio < 0.58) faceShape = 'heart';
    else if (foreheadRatio < 0.78 && jawRatio < 0.78 && faceRatio >= 1.22) faceShape = 'diamond';
    else if (faceRatio > 1.43) faceShape = 'long';
    else if (faceRatio < 1.23 && jawRatio > 0.79) faceShape = 'round';
    else if (faceRatio < 1.34 && jawRatio > 0.86) faceShape = 'square';

    const foreheadWidthType = choiceByThreshold(foreheadRatio, 0.76, 0.88, 'narrow', 'balanced', 'wide');
    const foreheadHeightType = choiceByThreshold(foreheadHeightRatio, 0.225, 0.285, 'low', 'balanced', 'high');

    const eyeSizeRatio = eyeWidth / cheekWidth;
    const eyeRoundness = eyeHeight / eyeWidth;
    const eyeSpacingRatio = eyeGap / eyeWidth;
    const eyeSize = choiceByThreshold(eyeSizeRatio, 0.225, 0.275, 'small', 'balanced', 'large');
    const eyeShape = choiceByThreshold(eyeRoundness, 0.255, 0.345, 'narrow', 'almond', 'round');
    const eyeSpacing = choiceByThreshold(eyeSpacingRatio, 0.80, 1.13, 'close', 'balanced', 'wide');
    const leftTilt = (leftEyeOuter.y - leftEyeInner.y) / leftEyeWidth;
    const rightTilt = (rightEyeOuter.y - rightEyeInner.y) / rightEyeWidth;
    const eyeTiltRatio = (leftTilt + rightTilt) / 2;
    const eyeTilt = choiceByThreshold(eyeTiltRatio, -0.035, 0.035, 'up', 'level', 'down');

    const leftBrowLength = distance2D(leftBrowOuter, leftBrowInner);
    const rightBrowLength = distance2D(rightBrowOuter, rightBrowInner);
    const browLength = (leftBrowLength + rightBrowLength) / 2;
    const browArch = (lineDistance(leftBrowApex, leftBrowOuter, leftBrowInner) + lineDistance(rightBrowApex, rightBrowInner, rightBrowOuter)) / 2 / browLength;
    const browShape = choiceByThreshold(browArch, 0.055, 0.115, 'straight', 'soft', 'arched');
    const browSpacingRatio = distance2D(leftBrowInner, rightBrowInner) / browLength;
    const browSpacing = choiceByThreshold(browSpacingRatio, 0.70, 1.02, 'close', 'balanced', 'wide');

    const noseWidthRatio = distance2D(noseLeft, noseRight) / cheekWidth;
    const noseLengthRatio = distance2D(noseTop, noseBase) / faceHeight;
    const noseWidth = choiceByThreshold(noseWidthRatio, 0.235, 0.295, 'narrow', 'balanced', 'wide');
    const noseLength = choiceByThreshold(noseLengthRatio, 0.315, 0.38, 'short', 'balanced', 'long');

    const mouthWidthRatio = distance2D(mouthLeft, mouthRight) / cheekWidth;
    const lipHeightRatio = distance2D(lipOuterTop, lipOuterBottom) / distance2D(mouthLeft, mouthRight);
    const mouthWidth = choiceByThreshold(mouthWidthRatio, 0.39, 0.51, 'narrow', 'balanced', 'wide');
    const lipFullness = choiceByThreshold(lipHeightRatio, 0.115, 0.175, 'thin', 'balanced', 'full');
    const mouthMidY = (lipUpper.y + lipLower.y) / 2;
    const cornerDelta = ((mouthLeft.y + mouthRight.y) / 2 - mouthMidY) / distance2D(mouthLeft, mouthRight);
    const mouthCorner = choiceByThreshold(cornerDelta, -0.015, 0.015, 'up', 'level', 'down');

    const jawWidthType = choiceByThreshold(jawRatio, 0.74, 0.85, 'narrow', 'balanced', 'wide');
    let chinShape = 'rounded';
    if (chinRatio < 0.57) chinShape = 'pointed';
    else if (chinRatio > 0.73 && jawRatio > 0.82) chinShape = 'square';

    const upperThird = (browMidY - top.y) / faceHeight;
    const middleThird = (noseBase.y - browMidY) / faceHeight;
    const lowerThird = (chin.y - noseBase.y) / faceHeight;
    const thirdsValues = { upper: upperThird, middle: middleThird, lower: lowerThird };
    const thirdsSorted = Object.entries(thirdsValues).sort((a, b) => b[1] - a[1]);
    const thirds = thirdsSorted[0][1] - thirdsSorted[1][1] > 0.045 ? thirdsSorted[0][0] : 'balanced';

    const midlineX = (top.x + chin.x + noseTip.x) / 3;
    const pairDiffs = [
      Math.abs(Math.abs(leftEyeCenter.x - midlineX) - Math.abs(rightEyeCenter.x - midlineX)),
      Math.abs(Math.abs(leftCheek.x - midlineX) - Math.abs(rightCheek.x - midlineX)),
      Math.abs(Math.abs(leftJaw.x - midlineX) - Math.abs(rightJaw.x - midlineX)),
      Math.abs(Math.abs(mouthLeft.x - midlineX) - Math.abs(mouthRight.x - midlineX)),
      Math.abs(Math.abs(leftBrowApex.x - midlineX) - Math.abs(rightBrowApex.x - midlineX))
    ];
    const asymmetryRatio = pairDiffs.reduce((sum, value) => sum + value, 0) / pairDiffs.length / cheekWidth;
    const symmetry = choiceByThreshold(asymmetryRatio, 0.025, 0.055, 'high', 'balanced', 'visible');

    const features = {
      faceShape, symmetry, thirds,
      foreheadWidth: foreheadWidthType, foreheadHeight: foreheadHeightType,
      browShape, browSpacing,
      eyeShape, eyeSize, eyeSpacing, eyeTilt,
      noseWidth, noseLength,
      mouthWidth, lipFullness, mouthCorner,
      jawWidth: jawWidthType, chinShape
    };

    const confidences = {
      faceShape: clamp(quality - (faceShape === 'oval' ? 7 : 2), 55, 94),
      symmetry: clamp(quality - 8, 52, 90),
      thirds: confidenceFromMargin(thirdsSorted[0][1] - thirdsSorted[1][1], [0.045], quality - 5),
      foreheadWidth: confidenceFromMargin(foreheadRatio, [0.76, 0.88], quality),
      foreheadHeight: confidenceFromMargin(foreheadHeightRatio, [0.225, 0.285], quality),
      browShape: confidenceFromMargin(browArch, [0.055, 0.115], quality - 4),
      browSpacing: confidenceFromMargin(browSpacingRatio, [0.70, 1.02], quality - 3),
      eyeShape: confidenceFromMargin(eyeRoundness, [0.255, 0.345], quality),
      eyeSize: confidenceFromMargin(eyeSizeRatio, [0.225, 0.275], quality),
      eyeSpacing: confidenceFromMargin(eyeSpacingRatio, [0.80, 1.13], quality),
      eyeTilt: confidenceFromMargin(eyeTiltRatio, [-0.035, 0.035], quality - 4),
      noseWidth: confidenceFromMargin(noseWidthRatio, [0.235, 0.295], quality),
      noseLength: confidenceFromMargin(noseLengthRatio, [0.315, 0.38], quality),
      mouthWidth: confidenceFromMargin(mouthWidthRatio, [0.39, 0.51], quality),
      lipFullness: confidenceFromMargin(lipHeightRatio, [0.115, 0.175], quality - 5),
      mouthCorner: confidenceFromMargin(cornerDelta, [-0.015, 0.015], quality - 8),
      jawWidth: confidenceFromMargin(jawRatio, [0.74, 0.85], quality),
      chinShape: clamp(quality - 5, 55, 91)
    };

    return {
      features,
      confidences,
      quality: {
        score: Math.round(quality),
        rollDegrees: round(rollDegrees, 1),
        yawPercent: Math.round(yawRatio * 100),
        faceAreaPercent: Math.round(faceArea * 100),
        needsRetake: quality < 66 || rollDegrees > 12 || yawRatio > 0.15
      },
      metrics: {
        faceRatio: round(faceRatio), foreheadRatio: round(foreheadRatio), jawRatio: round(jawRatio),
        upperThird: round(upperThird), middleThird: round(middleThird), lowerThird: round(lowerThird),
        asymmetryRatio: round(asymmetryRatio)
      },
      image: { width: image.naturalWidth || image.width, height: image.naturalHeight || image.height }
    };
  }

  function drawLandmarks(landmarks) {
    const canvas = $('#faceOverlay');
    const image = $('#facePreview');
    if (!canvas || !image || !image.naturalWidth) return;
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineWidth = Math.max(1.4, canvas.width / 700);
    ctx.strokeStyle = 'rgba(232, 200, 115, .92)';
    ctx.fillStyle = 'rgba(157, 226, 194, .92)';

    const FaceLandmarker = state.module?.FaceLandmarker;
    const groups = FaceLandmarker ? [
      FaceLandmarker.FACE_LANDMARKS_FACE_OVAL,
      FaceLandmarker.FACE_LANDMARKS_LEFT_EYE,
      FaceLandmarker.FACE_LANDMARKS_RIGHT_EYE,
      FaceLandmarker.FACE_LANDMARKS_LEFT_EYEBROW,
      FaceLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW,
      FaceLandmarker.FACE_LANDMARKS_LIPS
    ] : [];

    groups.forEach(connections => {
      ctx.beginPath();
      connections.forEach(connection => {
        const a = landmarks[connection.start];
        const b = landmarks[connection.end];
        if (!a || !b) return;
        ctx.moveTo(a.x * canvas.width, a.y * canvas.height);
        ctx.lineTo(b.x * canvas.width, b.y * canvas.height);
      });
      ctx.stroke();
    });

    const keyPoints = [10, 152, 234, 454, 127, 356, 172, 397, 33, 133, 362, 263, 168, 1, 2, 98, 327, 61, 291, 13, 14];
    const radius = Math.max(2.3, canvas.width / 430);
    keyPoints.forEach(index => {
      const p = landmarks[index];
      if (!p) return;
      ctx.beginPath();
      ctx.arc(p.x * canvas.width, p.y * canvas.height, radius, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function clearCanvas() {
    const canvas = $('#faceOverlay');
    if (canvas) canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
  }

  function applyFeatures(result) {
    Object.entries(result.features).forEach(([id, value]) => setSelect(id, value, result.confidences[id]));
    state.lastFeatures = result.features;
    state.lastQuality = result.quality;
    state.mode = 'ai';
    enableForm(true);

    const q = result.quality;
    const detail = q.needsRetake
      ? 'AI vẫn điền kết quả, nhưng ảnh hơi nghiêng hoặc khuôn mặt nhỏ. Bạn nên chụp lại để ổn định hơn, hoặc tự chỉnh các ô bên dưới.'
      : 'Ảnh đủ tốt để đo tỷ lệ hình học. Hãy kiểm tra và chỉnh lại các đặc điểm trước khi tạo luận giải.';
    setQuality(q.needsRetake ? 'warning' : 'good', `Chất lượng quét ${q.score}/100`, detail, [
      { value: `${q.rollDegrees}°`, label: 'độ nghiêng' },
      { value: `${q.yawPercent}%`, label: 'lệch trái/phải' },
      { value: `${q.faceAreaPercent}%`, label: 'diện tích ảnh' }
    ]);
    status(q.needsRetake ? 'warning' : 'success', 'Đã quét xong 478 điểm khuôn mặt', q.needsRetake ? 'Nên kiểm tra kỹ các kết quả có nhãn AI thấp.' : 'Hãy xác nhận hoặc chỉnh sửa trước khi xem luận giải.');
  }

  async function scan() {
    const image = $('#facePreview');
    const button = $('#scanFaceButton');
    if (!image?.src) {
      status('error', 'Chưa có ảnh', 'Hãy chọn một ảnh chân dung trước khi quét.');
      return;
    }
    if (!image.complete || !image.naturalWidth) {
      status('loading', 'Đang đọc ảnh…', 'Vui lòng chờ ảnh tải xong rồi thử lại.');
      await new Promise(resolve => image.addEventListener('load', resolve, { once: true }));
    }

    if (button) button.disabled = true;
    try {
      const landmarker = await loadModel();
      status('loading', 'Đang phân tích 478 điểm khuôn mặt…', 'Mọi phép đo diễn ra trong trình duyệt của bạn.');
      await new Promise(resolve => requestAnimationFrame(resolve));
      const result = landmarker.detect(image);
      const faces = result.faceLandmarks || [];
      if (!faces.length) throw new Error('AI không tìm thấy khuôn mặt. Hãy dùng ảnh rõ, chính diện và đủ sáng.');
      if (faces.length > 1) throw new Error('Ảnh có nhiều hơn một khuôn mặt. Hãy dùng ảnh chỉ có một người.');
      const analysis = measureFace(faces[0], image);
      state.lastResult = result;
      drawLandmarks(faces[0]);
      applyFeatures(analysis);
      window.dispatchEvent(new CustomEvent('linhwinx:face-analyzed', { detail: analysis }));
    } catch (error) {
      console.error('LinhWinx Face AI:', error);
      status('error', 'Không thể quét ảnh', error?.message || 'Mô hình AI chưa tải được. Kiểm tra kết nối mạng hoặc dùng chế độ nhập tay.');
      setQuality('warning', 'AI chưa tạo được kết quả', 'Bạn có thể thử ảnh khác hoặc mở chế độ nhập tay. Không có ảnh nào được gửi đến máy chủ LinhWinx.');
    } finally {
      if (button) button.disabled = false;
    }
  }

  function enableManual() {
    state.mode = 'manual';
    enableForm(true);
    clearCanvas();
    document.querySelectorAll('.confidence').forEach(badge => {
      badge.textContent = 'Tự chọn';
      badge.className = 'confidence manual';
    });
    setQuality('manual', 'Chế độ nhập thủ công', 'Hãy tự quan sát và chọn đặc điểm gần đúng nhất. Kết quả sẽ không mang nhãn AI.');
    status('manual', 'Đã bật chế độ nhập tay', 'Bạn có thể tạo luận giải mà không cần tải hoặc quét ảnh.');
  }

  function reset() {
    state.lastResult = null;
    state.lastFeatures = null;
    state.lastQuality = null;
    state.mode = 'pending';
    clearCanvas();
    enableForm(false);
    document.querySelectorAll('.confidence').forEach(badge => {
      badge.textContent = '—';
      badge.className = 'confidence';
    });
    setQuality('pending', 'Chưa có kết quả quét', 'AI sẽ kiểm tra độ thẳng của khuôn mặt, độ nghiêng và kích thước khuôn mặt trước khi phân loại.');
    status('idle', 'AI chưa khởi động', 'Chọn ảnh rồi bấm “Quét đặc điểm khuôn mặt”.');
  }

  function getAnalysisMeta() {
    return {
      mode: state.mode,
      quality: state.lastQuality,
      features: state.lastFeatures,
      engine: state.lastResult ? `MediaPipe Face Landmarker · 478 điểm mốc · ${state.assetSource === 'local' ? 'tài nguyên cục bộ' : 'tải qua mạng phân phối nội dung (CDN)'}` : state.mode === 'manual' ? 'Xác nhận thủ công' : 'Chưa phân tích'
    };
  }

  window.LW_FACE_AI = { scan, enableManual, reset, getAnalysisMeta, model: { module: REMOTE_MODULE_URL, wasm: REMOTE_WASM_URL, asset: REMOTE_MODEL_URL } };

  document.addEventListener('DOMContentLoaded', () => {
    enableForm(false);
    $('#scanFaceButton')?.addEventListener('click', scan);
    $('#manualFaceMode')?.addEventListener('click', enableManual);
  });
})();
