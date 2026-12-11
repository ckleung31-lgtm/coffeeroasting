// ================= 多語言字典 =================
const i18n = {
  zh: {
    app_title: "咖啡豆色度分析",
    status_init: "請點擊下方開啟鏡頭",
    status_req_perm: "要求鏡頭權限中…",
    status_cam_ready: "✅ 鏡頭已開啟，請先對準白紙",
    status_wb_ready: "✅ 白平衡完成，請選擇樣本並測量",
    status_wb_reset: "↺ 白平衡已重設，請重新對準白紙",
    status_done: "✅ 測量完成，可儲存紀錄",
    status_fail: "❌ 失敗：",
    iframe_warn: "⚠️ 為確保鏡頭正常運作，建議",
    iframe_open_btn: "點擊此處全螢幕開啟",
    btn_camera: "📷 開啟鏡頭",
    btn_install: "📲 安裝為手機 App",
    btn_torch: "🔦 補光",
    btn_white: "📄 白平衡",
    btn_reset_wb: "↺ 重設",
    btn_bean_bean: "🫘 測量原豆",
    btn_bean_ground: "☕ 測量咖啡粉",
    seg_bean: "🫘 原豆",
    seg_ground: "☕ 咖啡粉",
    live_data: "ANALYZER OUTPUT / 實時分析",
    roast_wait: "等待測量",
    label_sd: "均勻度 SD",
    tip_bean_mode: "原豆模式：自動剔除豆縫陰影與反光；2x 放大可拉遠手機減少遮光。",
    tip_ground_mode: "咖啡粉模式：建議鋪平刮平、減少顆粒深坑（假設粉測較貼近內部色度）。",
    guide_title: "📦 暗盒製作與拍攝圖解（點擊展開）",
    guide_intro: "固定光線與距離是準確測量的關鍵（假設咖啡粉比原豆更貼近內部真實色度）：",
    svg_top_label: "iPhone (鏡頭 + 閃光燈同時露出)",
    svg_diffuser: "霧面膠帶柔光",
    svg_bottom_label: "樣本平鋪單層、鋪滿取樣框",
    svg_good: "✓ 單層緊密鋪滿",
    svg_bad: "✗ 過疏露底 / 堆疊",
    svg_compare_note: "露白會拉高 L*；堆疊會產生深陰影",
    guide_li1: "<b>箱頂開孔：</b>開約 3.5 × 2.5 cm 孔，確保鏡頭與閃光燈同時無遮擋。",
    guide_li2: "<b>光線調節：</b>控制中心長按手電筒調至<b>第 1–2 格（低亮度）</b>，並在閃光燈貼一層霧面膠帶柔光，避免油光過曝。",
    guide_li3: "<b>同平面校準：</b>先放白紙按「白平衡」，再原位換上原豆或刮平嘅咖啡粉按「測量」。",
    hint_shadow: "💡 每次測量會連續取樣 3 次取平均，減少單幀對焦或光線波動。",
    wb_uncorrected: "白平衡：未校正",
    wb_done: "白平衡校正：<span class='highlight'>完成</span> ｜ 白紙基準 RGB=",
    bean_unmeasured: "樣本數據：未測量",
    bean_raw: "有效 RGB=",
    bean_cal: "校正 RGB=",
    save_title: "📝 儲存測量記錄",
    label_name: "豆名 / 產地",
    ph_name: "例：耶加雪菲",
    label_process: "處理法 (影響表面質地)",
    opt_washed: "水洗 (Washed)",
    opt_natural: "日曬 (Natural)",
    opt_honey: "蜜處理 (Honey)",
    opt_other: "其他 (Other)",
    label_temp: "烘焙完成溫度 (Drop Temp °C)",
    ph_temp: "例：205",
    label_date: "烘焙日期",
    label_note: "備註（可選）",
    ph_note: "例：2x 拍攝、DTR 16%",
    btn_save: "➕ 將數值加入紀錄",
    btn_export: "📥 匯出 CSV (給 Google Sheet)",
    btn_undo: "↩ 刪最後一筆",
    btn_clear: "🗑️ 清除全部",
    records_count: "目前紀錄：0 筆",
    records_count_num: "目前紀錄：{num} 筆",
    table_title: "📊 L* 與 Agtron 參考對照表",
    table_desc: "L* 值 (明度) 越低，代表豆子越深。不同相機/光源會有少許偏差，建議建立自己的基準。",
    th_lstar: "L* 值範圍", th_roast: "烘焙度 (粗略)", th_agtron: "Agtron 參考",
    roast_light: "淺焙 (Light)", roast_ml: "中淺焙 (Medium-Light)", roast_med: "中焙 (Medium)", roast_md: "中深焙 (Medium-Dark)", roast_dark: "深焙 (Dark)",
    note_process: "💡 備註：日曬豆表面較粗糙且帶有銀皮，同一烘焙度下，L* 值通常會比水洗豆稍微偏低；磨粉後測通常較穩定。",
    t_cam_fail: "開鏡頭失敗，請確認權限",
    t_wait: "畫面未準備好，請稍等",
    t_over: "⚠️ 白紙過曝！請調低補光或加柔光貼",
    t_bean_glare: "⚠️ 偵測到較多反光，建議加霧面膠帶柔光",
    t_wb_ok: "✅ 白平衡校正完成",
    t_wb_reset: "↺ 白平衡已重設",
    t_need_wb: "請先校正白平衡",
    t_zoom_recal: "🔍 已切換 {zoom}x，建議重新做白平衡",
    t_mode_recal: "🔄 已切換模式，建議確認白平衡是否需重做",
    t_measured: "✅ 測量完成（3 次平均）",
    t_saved: "已儲存：{name}",
    t_undone: "已刪除最後一筆紀錄",
    t_exported: "📥 已匯出 CSV",
    t_cleared: "已清除所有本地紀錄",
    t_copied: "🔗 網址已複製，請貼上 Safari 打開並加入主畫面",
    confirm_clear: "確定要清除所有已儲存的紀錄嗎？",
    footer_install_title: "📲 將此工具加入手機主畫面（免 App Store）",
    guide_ios_title: "🍎 iPhone (Safari)",
    guide_ios_1: "撳底部嘅 <b>分享掣</b> <span class='icon-share'></span>",
    guide_ios_2: "向下捲，揀 <b>加入主畫面</b> <span class='icon-plus'></span>",
    guide_ios_3: "撳右上角 <b>加入</b> 搞掂！",
    guide_android_title: "🤖 Android (Chrome)",
    guide_android_1: "撳右上角 <b>三點選單</b> <span class='icon-dots'></span>",
    guide_android_2: "揀 <b>安裝應用程式</b> 或 <b>加到主畫面</b>",
    guide_android_3: "撳 <b>安裝</b> 搞掂！",
    btn_copy_url: "🔗 複製獨立網址（方便加到主畫面）",
    modal_ios_title: "📲 安裝到 iPhone",
    modal_ios_body: "請跟隨以下步驟：<br><br>1. 撳底部嘅 <b>分享 (Share)</b> 掣<br>2. 向下捲，揀 <b>加入主畫面 (Add to Home Screen)</b><br>3. 撳右上角 <b>加入</b>",
    modal_ok: "明白",
    csv_date: "日期", csv_name: "豆名/產地", csv_sample: "樣本類型", csv_process: "處理法", csv_temp: "烘焙完成溫度", csv_lstar: "L*值", csv_agtron: "估算Agtron", csv_sd: "色差SD", csv_note: "備註", csv_time: "測量時間"
  },
  en: {
    app_title: "Coffee Color Meter",
    status_init: "Click below to start camera",
    status_req_perm: "Requesting camera permission...",
    status_cam_ready: "✅ Camera ready. Point at white paper.",
    status_wb_ready: "✅ White balance done. Select sample & measure.",
    status_wb_reset: "↺ White balance reset. Point at white paper.",
    status_done: "✅ Measurement done. Ready to save.",
    status_fail: "❌ Failed: ",
    iframe_warn: "⚠️ For reliable camera access,",
    iframe_open_btn: "open in full screen",
    btn_camera: "📷 Start Camera",
    btn_install: "📲 Install as App",
    btn_torch: "🔦 Torch",
    btn_white: "📄 White Balance",
    btn_reset_wb: "↺ Reset WB",
    btn_bean_bean: "🫘 Measure Bean",
    btn_bean_ground: "☕ Measure Ground",
    seg_bean: "🫘 Bean",
    seg_ground: "☕ Ground",
    live_data: "ANALYZER OUTPUT",
    roast_wait: "READY",
    label_sd: "UNIFORMITY SD",
    tip_bean_mode: "Bean mode: Excludes shadow gaps & glare; 2x zoom helps pull phone back to avoid shadow.",
    tip_ground_mode: "Ground mode: Level surface & smooth out pockets (assumes ground reflects interior roast better).",
    guide_title: "📦 Light Box & Lighting Guide (Tap to expand)",
    guide_intro: "Consistent lighting and distance are essential (assumes ground is closer to interior roast):",
    svg_top_label: "iPhone (Expose both lens & flash)",
    svg_diffuser: "Matte tape diffuser",
    svg_bottom_label: "Single flat layer filling reticle",
    svg_good: "✓ Dense Single Layer",
    svg_bad: "✗ Sparse / Stacked",
    svg_compare_note: "Gaps raise L*; stacking casts deep shadows",
    guide_li1: "<b>Top Cutout:</b> Cut a ~3.5 × 2.5 cm hole so both lens and flash are unobstructed.",
    guide_li2: "<b>Lighting:</b> Long-press flashlight in Control Center to <b>Level 1–2 (Low)</b>, and diffuse flash with matte tape to prevent oil glare.",
    guide_li3: "<b>Same Plane Calibration:</b> Calibrate on white paper first, then swap in beans or leveled grounds at the exact same spot.",
    hint_shadow: "💡 Averages 3 consecutive captures per measurement to reduce focus or light fluctuation.",
    wb_uncorrected: "White Balance: Uncorrected",
    wb_done: "White Balance: <span class='highlight'>Done</span> ｜ Ref RGB=",
    bean_unmeasured: "Sample Data: Unmeasured",
    bean_raw: "Valid RGB=",
    bean_cal: "Calibrated RGB=",
    save_title: "📝 Save Record",
    label_name: "Bean Name / Origin",
    ph_name: "e.g., Yirgacheffe",
    label_process: "Process (Affects texture)",
    opt_washed: "Washed",
    opt_natural: "Natural",
    opt_honey: "Honey",
    opt_other: "Other",
    label_temp: "Drop Temp (°C)",
    ph_temp: "e.g., 205",
    label_date: "Roast Date",
    label_note: "Note (Optional)",
    ph_note: "e.g., 2x zoom, DTR 16%",
    btn_save: "➕ Add to Records",
    btn_export: "📥 Export CSV (for Google Sheet)",
    btn_undo: "↩ Undo Last",
    btn_clear: "🗑️ Clear All",
    records_count: "Records: 0",
    records_count_num: "Records: {num}",
    table_title: "📊 L* & Agtron Reference Table",
    table_desc: "Lower L* means darker roast. Values may vary by device/lighting. Build your own baseline.",
    th_lstar: "L* Range", th_roast: "Roast Level (Approx)", th_agtron: "Agtron Ref",
    roast_light: "Light", roast_ml: "Medium-Light", roast_med: "Medium", roast_md: "Medium-Dark", roast_dark: "Dark",
    note_process: "💡 Note: Natural beans are rougher with chaff. L* is usually slightly lower than washed; ground samples are typically steadier.",
    t_cam_fail: "Camera failed. Please check permission.",
    t_wait: "Frame not ready, please wait.",
    t_over: "⚠️ White paper overexposed! Dim light or diffuse flash.",
    t_bean_glare: "⚠️ High glare detected. Add matte tape over flash.",
    t_wb_ok: "✅ White balance completed.",
    t_wb_reset: "↺ White balance reset.",
    t_need_wb: "Please calibrate white balance first.",
    t_zoom_recal: "🔍 Switched to {zoom}x. Consider recalibrating white balance.",
    t_mode_recal: "🔄 Sample mode switched. Verify white balance if needed.",
    t_measured: "✅ Measurement completed (3-shot avg)",
    t_saved: "Saved: {name}",
    t_undone: "Removed last record.",
    t_exported: "📥 CSV Exported",
    t_cleared: "All local records cleared.",
    t_copied: "🔗 URL copied! Paste in Safari to add to Home Screen.",
    confirm_clear: "Clear all saved records?",
    footer_install_title: "📲 Add to Home Screen (No App Store needed)",
    guide_ios_title: "🍎 iPhone (Safari)",
    guide_ios_1: "Tap <b>Share</b> <span class='icon-share'></span> at the bottom",
    guide_ios_2: "Scroll down and tap <b>Add to Home Screen</b> <span class='icon-plus'></span>",
    guide_ios_3: "Tap <b>Add</b> in the top-right corner",
    guide_android_title: "🤖 Android (Chrome)",
    guide_android_1: "Tap the <b>three-dot menu</b> <span class='icon-dots'></span> in top-right",
    guide_android_2: "Select <b>Install app</b> or <b>Add to Home screen</b>",
    guide_android_3: "Tap <b>Install</b> to finish",
    btn_copy_url: "🔗 Copy URL (for Home Screen)",
    modal_ios_title: "📲 Install on iPhone",
    modal_ios_body: "Follow these steps:<br><br>1. Tap <b>Share</b> at the bottom<br>2. Scroll down and tap <b>Add to Home Screen</b><br>3. Tap <b>Add</b> in top-right",
    modal_ok: "Got it",
    csv_date: "Date", csv_name: "Bean/Origin", csv_sample: "Sample Type", csv_process: "Process", csv_temp: "Drop Temp", csv_lstar: "L* Value", csv_agtron: "Est. Agtron", csv_sd: "Color SD", csv_note: "Note", csv_time: "Timestamp"
  }
};

let currentLang = 'zh';
const STORAGE_KEY = 'greendoor_coffee_lstar_records_v1';
let currentSampleType = 'Bean';

let lastWhiteAvg = null;
let lastBeanStats = null;

function getRoastCategoryKey(lstar) {
  if (lstar >= 75) return 'roast_light';
  if (lstar >= 60) return 'roast_ml';
  if (lstar >= 45) return 'roast_med';
  if (lstar >= 30) return 'roast_md';
  return 'roast_dark';
}

function estimateAgtron(lstar) {
  const est = 1.15 * lstar + 2;
  return Math.max(15, Math.min(100, Math.round(est)));
}

function syncSampleModeUI() {
  const btnBeanType = document.querySelector('.segment-btn[data-type="Bean"]');
  const btnGroundType = document.querySelector('.segment-btn[data-type="Grinded"]');
  if (btnBeanType) btnBeanType.textContent = t('seg_bean');
  if (btnGroundType) btnGroundType.textContent = t('seg_ground');

  const btnMeasure = document.getElementById('btnBean');
  if (btnMeasure) {
    btnMeasure.innerHTML = currentSampleType === 'Bean' ? t('btn_bean_bean') : t('btn_bean_ground');
  }

  const modeTip = document.getElementById('modeTip');
  if (modeTip) {
    modeTip.textContent = currentSampleType === 'Bean' ? t('tip_bean_mode') : t('tip_ground_mode');
  }
}

function renderDynamicData() {
  if (lastWhiteAvg) {
    document.getElementById('whiteInfo').innerHTML = `${t('wb_done')}(${lastWhiteAvg.r}, ${lastWhiteAvg.g}, ${lastWhiteAvg.b})`;
  }
  if (lastBeanStats) {
    document.getElementById('beanInfo').innerHTML =
      `${t('bean_raw')}(${lastBeanStats.rawR}, ${lastBeanStats.rawG}, ${lastBeanStats.rawB}) ｜ ` +
      `${t('bean_cal')}(${lastBeanStats.calR}, ${lastBeanStats.calG}, ${lastBeanStats.calB})`;
    document.getElementById('roastBadge').textContent = t(getRoastCategoryKey(parseFloat(lastBeanStats.lstar)));
  }
}

function setLanguage(lang) {
  currentLang = lang;
  document.getElementById('lang-toggle').textContent = lang === 'zh' ? 'EN' : '中';
  document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (i18n[lang][key]) {
      if (el instanceof SVGElement) el.textContent = i18n[lang][key];
      else el.innerHTML = i18n[lang][key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (i18n[lang][key]) el.placeholder = i18n[lang][key];
  });

  syncSampleModeUI();
  renderDynamicData();
  updateRecordUI();
}

document.getElementById('lang-toggle').addEventListener('click', () => {
  setLanguage(currentLang === 'zh' ? 'en' : 'zh');
});

function t(key, replaceObj = {}) {
  let text = i18n[currentLang][key] || key;
  for (let k in replaceObj) {
    text = text.replace(`{${k}}`, replaceObj[k]);
  }
  return text;
}

// ================= 核心邏輯 =================
const video = document.getElementById('preview');
const canvas = document.getElementById('snap');
const ctx = canvas.getContext('2d', { willReadFrequently: true });
const statusEl = document.getElementById('status');

let whiteBalance = null;
let stream = null;
let videoTrack = null;
let hardwareZoomSupported = false;
let currentZoom = 1; // 預設 1x，按放大制可切去 2x 減少遮光
let torchOn = false;
let currentLstar = null;
let currentAgtron = null;
let currentSD = null;
let records = [];

try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) records = JSON.parse(saved);
} catch (e) { records = []; }

function saveToStorage() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(records)); } catch (e) {}
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => { toast.classList.remove('show'); }, 2800);
}

function renderRecentRecords() {
  const wrap = document.getElementById('recentRecords');
  if (!wrap) return;
  if (records.length === 0) {
    wrap.innerHTML = '';
    return;
  }
  const latest = records.slice(-4).reverse();
  wrap.innerHTML = latest.map(r => {
    const sampleTag = r.sample === 'Grinded' ? t('seg_ground') : t('seg_bean');
    return `
      <div class="recent-item">
        <div class="recent-main">
          <div class="recent-title">${escapeHtml(r.name)}</div>
          <div class="recent-meta">${escapeHtml(r.date)} · ${sampleTag} · SD ±${escapeHtml(String(r.sd))}</div>
        </div>
        <div class="recent-metrics">
          <div class="recent-lstar">L* ${escapeHtml(String(r.lstar))}</div>
          <div class="recent-sub">Agtron ~${escapeHtml(String(r.agtron))}</div>
        </div>
      </div>
    `;
  }).join('');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function updateRecordUI() {
  document.getElementById('recordCount').textContent = t('records_count_num', { num: records.length });
  const hasRecords = records.length > 0;
  document.getElementById('btnExport').disabled = !hasRecords;
  document.getElementById('btnClear').style.display = hasRecords ? 'inline-block' : 'none';
  document.getElementById('btnUndo').style.display = hasRecords ? 'inline-block' : 'none';
  renderRecentRecords();
}

document.getElementById('inputRoastDate').valueAsDate = new Date();
syncSampleModeUI();
updateRecordUI();

// 切換轉盤邏輯
window.setSampleType = function(type) {
  if (currentSampleType === type) return;
  currentSampleType = type;

  const control = document.getElementById('sampleToggle');
  const btns = document.querySelectorAll('.segment-btn');

  if (type === 'Grinded') {
    control.classList.add('is-ground');
    btns[0].classList.remove('active');
    btns[1].classList.add('active');
  } else {
    control.classList.remove('is-ground');
    btns[0].classList.add('active');
    btns[1].classList.remove('active');
  }

  syncSampleModeUI();

  if (whiteBalance) {
    statusEl.textContent = t('status_wb_ready');
    showToast(t('t_mode_recal'));
  }
};

// 開啟鏡頭
document.getElementById('btnCamera').addEventListener('click', async () => {
  const btn = document.getElementById('btnCamera');
  btn.disabled = true;
  statusEl.textContent = t('status_req_perm');

  try {
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 } }, audio: false
      });
    } catch (e1) {
      stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
    }
    video.srcObject = stream;
    await video.play();

    videoTrack = stream.getVideoTracks()[0];
    if (videoTrack && typeof videoTrack.getCapabilities === 'function') {
      const caps = videoTrack.getCapabilities();
      if (caps.torch) document.getElementById('btnTorch').style.display = 'inline-block';
      if (caps.zoom && caps.zoom.max >= 2) hardwareZoomSupported = true;
    }

    document.getElementById('btnZoom').disabled = false;
    document.getElementById('btnWhite').disabled = false;
    document.getElementById('btnResetWb').disabled = false;
    statusEl.textContent = t('status_cam_ready');
    btn.style.display = 'none';
  } catch (err) {
    statusEl.textContent = t('status_fail') + err.name;
    showToast(t('t_cam_fail'));
    btn.disabled = false;
  }
});

// 補光燈切換
document.getElementById('btnTorch').addEventListener('click', async () => {
  if (!videoTrack) return;
  try {
    torchOn = !torchOn;
    await videoTrack.applyConstraints({ advanced: [{ torch: torchOn }] });
    document.getElementById('btnTorch').classList.toggle('torch-on', torchOn);
  } catch (e) { torchOn = false; }
});

// 1x / 2x 切換（2x 方便拉遠手機減少機身遮光）
const btnZoom = document.getElementById('btnZoom');
btnZoom.addEventListener('click', async () => {
  if (!videoTrack) return;
  currentZoom = currentZoom === 1 ? 2 : 1;

  try {
    if (hardwareZoomSupported) {
      await videoTrack.applyConstraints({ advanced: [{ zoom: currentZoom }] });
      video.style.transform = 'scale(1)';
    } else {
      video.style.transform = `scale(${currentZoom})`;
    }
  } catch (e) {
    hardwareZoomSupported = false;
    video.style.transform = `scale(${currentZoom})`;
  }

  btnZoom.textContent = currentZoom === 1 ? '2x' : '1x';
  btnZoom.classList.toggle('zoom-active', currentZoom > 1);

  if (whiteBalance) {
    showToast(t('t_zoom_recal', { zoom: currentZoom }));
  }
});

// 重設白平衡
document.getElementById('btnResetWb').addEventListener('click', () => {
  whiteBalance = null;
  lastWhiteAvg = null;
  document.getElementById('whiteInfo').innerHTML = t('wb_uncorrected');
  document.getElementById('btnWhite').classList.remove('active');
  document.getElementById('btnBean').disabled = true;
  document.getElementById('btnBean').classList.remove('active');
  statusEl.textContent = t('status_wb_reset');
  showToast(t('t_wb_reset'));
});

// 色彩轉換
function srgbChannelToLinear(c) {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

function linearChannelToSrgb(l) {
  const v = Math.max(0, Math.min(1, l));
  const s = v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
  return Math.round(s * 255);
}

function linearRgbToLstar(lr, lg, lb) {
  const Y = lr * 0.2126 + lg * 0.7152 + lb * 0.0722;
  const f = val => val > 0.008856 ? Math.cbrt(val) : (7.787 * val + 16 / 116);
  return Math.max(0, Math.min(100, 116 * f(Y) - 16));
}

// 擷取對準框像素（支援 CSS transform scale 修正）
function getReticlePixels() {
  const vw = video.videoWidth, vh = video.videoHeight;
  if (!vw || !vh) { showToast(t('t_wait')); return null; }

  const container = document.getElementById('camera-container');
  const cw = container.clientWidth, ch = container.clientHeight;
  const videoRatio = vw / vh, containerRatio = cw / ch;
  let drawW, drawH, offsetX, offsetY;

  if (videoRatio > containerRatio) {
    drawH = vh; drawW = vh * containerRatio; offsetX = (vw - drawW) / 2; offsetY = 0;
  } else {
    drawW = vw; drawH = vw / containerRatio; offsetX = 0; offsetY = (vh - drawH) / 2;
  }

  // 若為 CSS 放大（非硬體 zoom），實際取樣框面積按倍率縮細，確保與螢幕所見一致
  const cssScale = hardwareZoomSupported ? 1 : currentZoom;
  const retW = (drawW * 0.46) / cssScale;
  const retH = (drawH * 0.34) / cssScale;
  const rx = Math.floor(offsetX + (drawW - retW) / 2);
  const ry = Math.floor(offsetY + (drawH - retH) / 2);
  const rw = Math.max(1, Math.floor(retW));
  const rh = Math.max(1, Math.floor(retH));

  canvas.width = vw; canvas.height = vh;
  ctx.drawImage(video, 0, 0, vw, vh);

  const imgData = ctx.getImageData(rx, ry, rw, rh).data;
  const pixels = [];

  for (let i = 0; i < imgData.length; i += 8) {
    const r = imgData[i], g = imgData[i + 1], b = imgData[i + 2];
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    pixels.push({ r, g, b, lum });
  }
  return pixels;
}

// 白平衡校正
document.getElementById('btnWhite').addEventListener('click', () => {
  const pixels = getReticlePixels();
  if (!pixels || pixels.length === 0) return;

  pixels.sort((a, b) => a.lum - b.lum);
  const start = Math.floor(pixels.length * 0.2), end = Math.floor(pixels.length * 0.8);
  const slice = pixels.slice(start, end);

  let sumR = 0, sumG = 0, sumB = 0;
  slice.forEach(p => { sumR += p.r; sumG += p.g; sumB += p.b; });
  const avgR = sumR / slice.length, avgG = sumG / slice.length, avgB = sumB / slice.length;

  if (avgR > 248 && avgG > 248 && avgB > 248) { showToast(t('t_over')); return; }

  const targetLinear = srgbChannelToLinear(230);
  whiteBalance = {
    kr: targetLinear / Math.max(0.001, srgbChannelToLinear(avgR)),
    kg: targetLinear / Math.max(0.001, srgbChannelToLinear(avgG)),
    kb: targetLinear / Math.max(0.001, srgbChannelToLinear(avgB))
  };

  lastWhiteAvg = { r: Math.round(avgR), g: Math.round(avgG), b: Math.round(avgB) };
  renderDynamicData();

  document.getElementById('btnWhite').classList.add('active');
  document.getElementById('btnBean').disabled = false;
  document.getElementById('btnBean').classList.add('active');
  statusEl.textContent = t('status_wb_ready');
  showToast(t('t_wb_ok'));
});

// 單次幀計算輔助
function computeSingleShotMetrics(pixels, sampleType) {
  const glareCount = pixels.filter(p => p.lum > 240).length;
  const glareRatio = glareCount / pixels.length;

  const sorted = pixels.slice().sort((a, b) => a.lum - b.lum);
  const lowerCut = sampleType === 'Bean' ? 0.35 : 0.10;
  const upperCut = sampleType === 'Bean' ? 0.85 : 0.90;

  const start = Math.floor(sorted.length * lowerCut);
  const end = Math.floor(sorted.length * upperCut);
  const validPixels = sorted.slice(start, end);

  let sumR = 0, sumG = 0, sumB = 0;
  const lstarList = [];

  validPixels.forEach(p => {
    sumR += p.r; sumG += p.g; sumB += p.b;
    const lr = srgbChannelToLinear(p.r) * whiteBalance.kr;
    const lg = srgbChannelToLinear(p.g) * whiteBalance.kg;
    const lb = srgbChannelToLinear(p.b) * whiteBalance.kb;
    lstarList.push(linearRgbToLstar(lr, lg, lb));
  });

  const rawR = sumR / validPixels.length;
  const rawG = sumG / validPixels.length;
  const rawB = sumB / validPixels.length;

  const calR = linearChannelToSrgb(srgbChannelToLinear(rawR) * whiteBalance.kr);
  const calG = linearChannelToSrgb(srgbChannelToLinear(rawG) * whiteBalance.kg);
  const calB = linearChannelToSrgb(srgbChannelToLinear(rawB) * whiteBalance.kb);

  const meanLstar = lstarList.reduce((acc, v) => acc + v, 0) / lstarList.length;
  const variance = lstarList.reduce((acc, v) => acc + Math.pow(v - meanLstar, 2), 0) / lstarList.length;
  const sdLstar = Math.sqrt(variance);

  return { rawR, rawG, rawB, calR, calG, calB, meanLstar, sdLstar, glareRatio };
}

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

// 測量（連續 3 次取樣平均）
document.getElementById('btnBean').addEventListener('click', async () => {
  if (!whiteBalance) { showToast(t('t_need_wb')); return; }

  const shots = [];
  for (let i = 0; i < 3; i++) {
    const pixels = getReticlePixels();
    if (!pixels || pixels.length === 0) return;
    shots.push(computeSingleShotMetrics(pixels, currentSampleType));
    if (i < 2) await delay(90);
  }

  const avg = key => shots.reduce((acc, s) => acc + s[key], 0) / shots.length;
  const meanLstar = avg('meanLstar');
  const sdLstar = avg('sdLstar');
  const rawR = avg('rawR'), rawG = avg('rawG'), rawB = avg('rawB');
  const calR = avg('calR'), calG = avg('calG'), calB = avg('calB');
  const maxGlare = Math.max(...shots.map(s => s.glareRatio));

  currentLstar = meanLstar.toFixed(1);
  currentAgtron = estimateAgtron(meanLstar);
  currentSD = sdLstar.toFixed(1);

  lastBeanStats = {
    rawR: Math.round(rawR), rawG: Math.round(rawG), rawB: Math.round(rawB),
    calR: Math.round(calR), calG: Math.round(calG), calB: Math.round(calB),
    lstar: currentLstar
  };

  document.getElementById('result').textContent = currentLstar;
  document.getElementById('agtronEst').textContent = `~${currentAgtron}`;
  document.getElementById('sdVal').textContent = `±${currentSD}`;

  const clampedL = Math.max(15, Math.min(85, meanLstar));
  const pct = ((85 - clampedL) / 70) * 100;
  const marker = document.getElementById('spectrumMarker');
  marker.style.display = 'block';
  marker.style.left = `${pct}%`;

  renderDynamicData();

  statusEl.textContent = t('status_done');
  document.getElementById('btnSave').disabled = false;

  if (maxGlare > 0.15) showToast(t('t_bean_glare'));
  else showToast(t('t_measured'));
});

// 儲存紀錄
document.getElementById('btnSave').addEventListener('click', () => {
  if (currentLstar === null) return;
  const nameInput = document.getElementById('inputBeanName').value.trim();
  const name = nameInput || (currentLang === 'zh' ? '未命名豆' : 'Unnamed');
  const date = document.getElementById('inputRoastDate').value || '-';
  const processType = document.getElementById('inputProcess').value;
  const dropTemp = document.getElementById('inputDropTemp').value || '-';
  const noteInput = document.getElementById('inputNote').value.trim();
  const note = noteInput || (currentZoom > 1 ? `${currentZoom}x` : '-');
  const sampleType = currentSampleType;

  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  const timestamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;

  records.push({
    date, name, sample: sampleType, process: processType, dropTemp,
    lstar: currentLstar, agtron: currentAgtron || '-', sd: currentSD || '-',
    note, timestamp
  });

  saveToStorage();
  updateRecordUI();

  showToast(t('t_saved', { name }));
  document.getElementById('inputBeanName').value = '';
  document.getElementById('inputDropTemp').value = '';
  document.getElementById('inputNote').value = '';
});

// 匯出 CSV
document.getElementById('btnExport').addEventListener('click', () => {
  if (records.length === 0) return;

  let csv = `\uFEFF${t('csv_date')},${t('csv_name')},${t('csv_sample')},${t('csv_process')},${t('csv_temp')},${t('csv_lstar')},${t('csv_agtron')},${t('csv_sd')},${t('csv_note')},${t('csv_time')}\n`;
  records.forEach(r => {
    const safeName = String(r.name).replace(/"/g, '""');
    const safeNote = String(r.note || '-').replace(/"/g, '""');
    csv += `"${r.date}","${safeName}","${r.sample || '-'}","${r.process}","${r.dropTemp}","${r.lstar}","${r.agtron || '-'}","${r.sd || '-'}","${safeNote}","${r.timestamp}"\n`;
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `Coffee_Records_${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();

  showToast(t('t_exported'));
});

// 刪除最後一筆
document.getElementById('btnUndo').addEventListener('click', () => {
  if (records.length === 0) return;
  records.pop();
  saveToStorage();
  updateRecordUI();
  showToast(t('t_undone'));
});

// 清除全部
document.getElementById('btnClear').addEventListener('click', () => {
  if (records.length === 0) return;
  if (!confirm(t('confirm_clear'))) return;
  records = [];
  saveToStorage();
  updateRecordUI();
  showToast(t('t_cleared'));
});

// ================= Iframe 跳脫與複製網址邏輯 =================
const isInIframe = window.self !== window.top;
const iframeBanner = document.getElementById('iframe-banner');
const btnFullscreenLink = document.getElementById('btnFullscreenLink');

if (isInIframe) {
  iframeBanner.style.display = 'block';
  btnFullscreenLink.addEventListener('click', (e) => {
    e.preventDefault();
    window.open(window.location.href, '_blank');
  });
  const btnInstallEl = document.getElementById('btnInstall');
  if (btnInstallEl) btnInstallEl.style.display = 'none';
}

document.getElementById('btnCopyUrl').addEventListener('click', () => {
  const currentUrl = window.location.href;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(currentUrl).then(() => {
      showToast(t('t_copied'));
    }).catch(() => {
      prompt('URL:', currentUrl);
    });
  } else {
    prompt('URL:', currentUrl);
  }
});

// ================= PWA 註冊與安裝邏輯 =================
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(err => console.log('SW fail:', err));
  });
}

let deferredPrompt;
const btnInstall = document.getElementById('btnInstall');
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

if (!isStandalone && !isInIframe) {
  if (isIOS) {
    btnInstall.style.display = 'block';
    btnInstall.addEventListener('click', () => {
      document.getElementById('installModal').style.display = 'flex';
    });
  } else {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      btnInstall.style.display = 'block';
    });

    btnInstall.addEventListener('click', async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') btnInstall.style.display = 'none';
      deferredPrompt = null;
    });
  }
}

window.addEventListener('appinstalled', () => {
  if (btnInstall) btnInstall.style.display = 'none';
});