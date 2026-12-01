// ================= 多語言字典 =================
const i18n = {
  zh: {
    app_title: "咖啡豆色度分析",
    status_init: "請點擊下方開啟鏡頭",
    status_req_perm: "要求鏡頭權限中…",
    status_cam_ready: "✅ 鏡頭已開啟，請先對準白紙",
    status_wb_ready: "✅ 白平衡完成，請對準咖啡豆",
    status_done: "✅ 測量完成，可儲存紀錄",
    status_fail: "❌ 失敗：",
    btn_camera: "📷 開啟鏡頭",
    btn_torch: "🔦 補光",
    btn_white: "📄 白平衡",
    btn_bean: "🫘 測量豆",
    guide_title: "📦 暗盒製作與拍攝圖解（點擊展開）",
    guide_intro: "固定光線與距離是準確測量整粒熟豆的關鍵：",
    guide_li1: "<b>箱頂開孔：</b>開約 3.5 × 2.5 cm 孔，確保鏡頭與閃光燈同時無遮擋。",
    guide_li2: "<b>iPhone 補光調節：</b>控制中心長按手電筒調至<b>第 1–2 格（低亮度）</b>，並在閃光燈貼一層霧面膠帶柔光，避免豆面油光過曝。",
    guide_li3: "<b>同平面校準：</b>先放白紙按「白平衡」，再原位換上熟豆按「測量豆」。",
    live_data: "實時數據",
    hint_shadow: "💡 提示：已自動剔除 35% 豆縫陰影與 15% 反光點，僅計算豆身表面有效像素。",
    wb_uncorrected: "白平衡：未校正",
    wb_done: "白平衡校正：<span class='highlight'>完成</span><br>白紙基準 RGB=",
    bean_unmeasured: "豆數據：未測量",
    bean_raw: "豆身有效 RGB=",
    bean_cal: "校正後 RGB=",
    bean_sd: "表面色差 SD=",
    lstar_empty: "L* = —",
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
    btn_save: "➕ 將數值加入紀錄",
    btn_export: "📥 匯出 CSV (給 Google Sheet)",
    btn_clear: "🗑️ 清除紀錄",
    records_count: "目前紀錄：0 筆",
    records_count_num: "目前紀錄：{num} 筆",
    table_title: "📊 L* 與 Agtron 參考對照表",
    table_desc: "L* 值 (明度) 越低，代表豆子越深。不同相機/光源會有少許偏差，建議建立自己的基準。",
    th_lstar: "L* 值範圍", th_roast: "烘焙度 (粗略)", th_agtron: "Agtron 參考",
    roast_light: "淺焙 (Light)", roast_ml: "中淺焙 (Medium-Light)", roast_med: "中焙 (Medium)", roast_md: "中深焙 (Medium-Dark)", roast_dark: "深焙 (Dark)",
    note_process: "💡 備註：日曬豆表面較粗糙且帶有銀皮，同一烘焙度下，L* 值通常會比水洗豆稍微偏低。",
    t_cam_fail: "開鏡頭失敗，請確認權限",
    t_wait: "畫面未準備好，請稍等",
    t_over: "⚠️ 白紙過曝！請調低補光或加柔光貼",
    t_bean_glare: "⚠️ 偵測到較多反光，建議加霧面膠帶柔光",
    t_wb_ok: "✅ 白平衡校正完成",
    t_need_wb: "請先校正白平衡",
    t_measured: "✅ 測量完成",
    t_saved: "已儲存：{name}",
    t_exported: "📥 已匯出 CSV",
    t_cleared: "已清除所有本地紀錄",
    confirm_clear: "確定要清除所有已儲存的紀錄嗎？",
    csv_date: "日期", csv_name: "豆名/產地", csv_process: "處理法", csv_temp: "烘焙完成溫度", csv_lstar: "L*值", csv_sd: "色差SD", csv_time: "測量時間"
  },
  en: {
    app_title: "Coffee Color Meter",
    status_init: "Click below to start camera",
    status_req_perm: "Requesting camera permission...",
    status_cam_ready: "✅ Camera ready. Point at white paper.",
    status_wb_ready: "✅ White balance done. Point at beans.",
    status_done: "✅ Measurement done. You can save.",
    status_fail: "❌ Failed: ",
    btn_camera: "📷 Start Camera",
    btn_torch: "🔦 Torch",
    btn_white: "📄 White Balance",
    btn_bean: "🫘 Measure Bean",
    guide_title: "📦 Light Box & Lighting Guide (Tap to expand)",
    guide_intro: "Consistent lighting and distance are essential for whole bean accuracy:",
    guide_li1: "<b>Top Cutout:</b> Cut a ~3.5 × 2.5 cm hole so both lens and flash are unobstructed.",
    guide_li2: "<b>iPhone Torch Brightness:</b> Long-press flashlight in Control Center to <b>Level 1–2 (Low)</b>, and diffuse flash with matte tape to prevent oil glare.",
    guide_li3: "<b>Same Plane Calibration:</b> Calibrate on white paper first, then swap in whole beans at the exact same spot.",
    live_data: "Live Data",
    hint_shadow: "💡 Tip: Auto-excludes 35% shadow gaps & 15% glare highlights, sampling only bean surface.",
    wb_uncorrected: "White Balance: Uncorrected",
    wb_done: "White Balance: <span class='highlight'>Done</span><br>White Ref RGB=",
    bean_unmeasured: "Bean Data: Unmeasured",
    bean_raw: "Surface RGB=",
    bean_cal: "Calibrated RGB=",
    bean_sd: "Surface SD=",
    lstar_empty: "L* = —",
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
    btn_save: "➕ Add to Records",
    btn_export: "📥 Export CSV (for Google Sheet)",
    btn_clear: "🗑️ Clear Records",
    records_count: "Records: 0",
    records_count_num: "Records: {num}",
    table_title: "📊 L* & Agtron Reference Table",
    table_desc: "Lower L* means darker roast. Values may vary by device/lighting. Build your own baseline.",
    th_lstar: "L* Range", th_roast: "Roast Level (Approx)", th_agtron: "Agtron Ref",
    roast_light: "Light", roast_ml: "Medium-Light", roast_med: "Medium", roast_md: "Medium-Dark", roast_dark: "Dark",
    note_process: "💡 Note: Natural beans are rougher with chaff. L* is usually slightly lower than washed at the same roast level.",
    t_cam_fail: "Camera failed. Please check permission.",
    t_wait: "Frame not ready, please wait.",
    t_over: "⚠️ White paper overexposed! Dim light or diffuse flash.",
    t_bean_glare: "⚠️ High glare detected. Add matte tape over flash.",
    t_wb_ok: "✅ White balance completed.",
    t_need_wb: "Please calibrate white balance first.",
    t_measured: "✅ Measurement completed.",
    t_saved: "Saved: {name}",
    t_exported: "📥 CSV Exported",
    t_cleared: "All local records cleared.",
    confirm_clear: "Clear all saved records?",
    csv_date: "Date", csv_name: "Bean/Origin", csv_process: "Process", csv_temp: "Drop Temp", csv_lstar: "L* Value", csv_sd: "Color SD", csv_time: "Timestamp"
  }
};

let currentLang = 'zh';
const STORAGE_KEY = 'greendoor_coffee_lstar_records_v1';

function setLanguage(lang) {
  currentLang = lang;
  document.getElementById('lang-toggle').textContent = lang === 'zh' ? 'EN' : '中';
  document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (i18n[lang][key]) el.innerHTML = i18n[lang][key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (i18n[lang][key]) el.placeholder = i18n[lang][key];
  });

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
let torchOn = false;
let currentLstar = null;
let currentSD = null;
let records = [];

try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) records = JSON.parse(saved);
} catch (e) {
  records = [];
}

function saveToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch (e) {}
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => { toast.classList.remove('show'); }, 2800);
}

function updateRecordUI() {
  document.getElementById('recordCount').textContent = t('records_count_num', { num: records.length });
  const hasRecords = records.length > 0;
  document.getElementById('btnExport').disabled = !hasRecords;
  document.getElementById('btnClear').style.display = hasRecords ? 'inline-block' : 'none';
}

document.getElementById('inputRoastDate').valueAsDate = new Date();
updateRecordUI();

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
      if (caps.torch) {
        document.getElementById('btnTorch').style.display = 'inline-block';
      }
    }
