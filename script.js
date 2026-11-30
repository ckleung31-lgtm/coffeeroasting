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
    btn_white: "📄 白平衡",
    btn_bean: "🫘 測量豆",
    live_data: "實時數據",
    hint_shadow: "💡 提示：鏡頭 Top shot 容易產生陰影，建議用紙盒或杯蓋遮擋周圍雜光。",
    wb_uncorrected: "白平衡：未校正",
    wb_done: "白平衡校正：<span class='highlight'>完成</span><br>原始 RGB=",
    bean_unmeasured: "豆數據：未測量",
    bean_raw: "原始 RGB=",
    bean_cal: "校正後 RGB=",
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
    records_count: "目前紀錄：0 筆",
    records_count_num: "目前紀錄：{num} 筆",
    table_title: "📊 L* 與 Agtron 參考對照表",
    table_desc: "L* 值 (明度) 越低，代表豆子越深。不同相機/光源會有少許偏差，建議建立自己的基準。",
    th_lstar: "L* 值範圍", th_roast: "烘焙度 (粗略)", th_agtron: "Agtron 參考",
    roast_light: "淺焙 (Light)", roast_ml: "中淺焙 (Medium-Light)", roast_med: "中焙 (Medium)", roast_md: "中深焙 (Medium-Dark)", roast_dark: "深焙 (Dark)",
    note_process: "💡 備註：日曬豆表面較粗糙且帶有銀皮，同一烘焙度下，L* 值通常會比水洗豆稍微偏低。",
    t_cam_fail: "開鏡頭失敗，請確認權限",
    t_wait: "畫面未準備好，請稍等",
    t_over: "⚠️ 白紙過曝！請調暗光源",
    t_wb_ok: "✅ 白平衡校正完成",
    t_need_wb: "請先校正白平衡",
    t_measured: "✅ 測量完成",
    t_saved: "已儲存：{name}",
    t_exported: "📥 已匯出 CSV",
    csv_date: "日期", csv_name: "豆名/產地", csv_process: "處理法", csv_temp: "烘焙完成溫度", csv_lstar: "L*值", csv_time: "測量時間"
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
    btn_white: "📄 White Balance",
    btn_bean: "🫘 Measure Bean",
    live_data: "Live Data",
    hint_shadow: "💡 Tip: Top shots cast shadows. Use a box or cup lid to block ambient light.",
    wb_uncorrected: "White Balance: Uncorrected",
    wb_done: "White Balance: <span class='highlight'>Done</span><br>Raw RGB=",
    bean_unmeasured: "Bean Data: Unmeasured",
    bean_raw: "Raw RGB=",
    bean_cal: "Calibrated RGB=",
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
    records_count: "Records: 0",
    records_count_num: "Records: {num}",
    table_title: "📊 L* & Agtron Reference Table",
    table_desc: "Lower L* means darker roast. Values may vary by device/lighting. Build your own baseline.",
    th_lstar: "L* Range", th_roast: "Roast Level (Approx)", th_agtron: "Agtron Ref",
    roast_light: "Light", roast_ml: "Medium-Light", roast_med: "Medium", roast_md: "Medium-Dark", roast_dark: "Dark",
    note_process: "💡 Note: Natural beans are rougher with chaff. L* is usually slightly lower than washed at the same roast level.",
    t_cam_fail: "Camera failed. Please check permission.",
    t_wait: "Frame not ready, please wait.",
    t_over: "⚠️ White paper overexposed! Dim the light.",
    t_wb_ok: "✅ White balance completed.",
    t_need_wb: "Please calibrate white balance first.",
    t_measured: "✅ Measurement completed.",
    t_saved: "Saved: {name}",
    t_exported: "📥 CSV Exported",
    csv_date: "Date", csv_name: "Bean/Origin", csv_process: "Process", csv_temp: "Drop Temp", csv_lstar: "L* Value", csv_time: "Timestamp"
  }
};

let currentLang = 'zh';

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

  updateRecordCount();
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
let currentLstar = null;
let records = [];

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => { toast.classList.remove('show'); }, 2500);
}

function updateRecordCount() {
  document.getElementById('recordCount').textContent = t('records_count_num', { num: records.length });
}

document.getElementById('inputRoastDate').valueAsDate = new Date();
updateRecordCount();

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

    statusEl.textContent = t('status_cam_ready');
    document.getElementById('btnWhite').disabled = false;
    btn.style.display = 'none';
  } catch (err) {
    statusEl.textContent = t('status_fail') + err.name;
    showToast(t('t_cam_fail'));
    btn.disabled = false;
  }
});

function analyzeFrame() {
  const w = video.videoWidth, h = video.videoHeight;
  if (!w || !h) { showToast(t('t_wait')); return null; }

  canvas.width = w; canvas.height = h;
  ctx.drawImage(video, 0, 0, w, h);

  const cw = Math.floor(w * 0.5), ch = Math.floor(h * 0.3);
  const cx = Math.floor((w - cw) / 2), cy = Math.floor((h - ch) / 2);

  const data = ctx.getImageData(cx, cy, cw, ch).data;
  let rArr=[], gArr=[], bArr=[];

  for (let i = 0; i < data.length; i += 40) {
    rArr.push(data[i]); gArr.push(data[i+1]); bArr.push(data[i+2]);
  }

  const median = arr => { arr.sort((a,b)=>a-b); return arr[Math.floor(arr.length/2)]; };
  return { r: median(rArr), g: median(gArr), b: median(bArr) };
}

document.getElementById('btnWhite').addEventListener('click', () => {
  const avg = analyzeFrame();
  if (!avg) return;

  if (avg.r > 250 && avg.g > 250 && avg.b > 250) {
    showToast(t('t_over'));
    return;
  }

  whiteBalance = { kr: 255/avg.r, kg: 255/avg.g, kb: 255/avg.b };
  document.getElementById('whiteInfo').innerHTML = `${t('wb_done')}(${avg.r}, ${avg.g}, ${avg.b})`;

  document.getElementById('btnWhite').classList.add('active');
  document.getElementById('btnBean').disabled = false;
  document.getElementById('btnBean').classList.add('active');
  statusEl.textContent = t('status_wb_ready');
  showToast(t('t_wb_ok'));
});

document.getElementById('btnBean').addEventListener('click', () => {
  if (!whiteBalance) { showToast(t('t_need_wb')); return; }
  const avg = analyzeFrame();
  if (!avg) return;

  let r = Math.min(255, avg.r * whiteBalance.kr);
  let g = Math.min(255, avg.g * whiteBalance.kg);
  let b = Math.min(255, avg.b * whiteBalance.kb);

  currentLstar = rgbToLstar(r, g, b).toFixed(1);

  document.getElementById('beanInfo').innerHTML = `${t('bean_raw')}(${avg.r}, ${avg.g}, ${avg.b})<br>${t('bean_cal')}(${r.toFixed(0)}, ${g.toFixed(0)}, ${b.toFixed(0)})`;
  document.getElementById('result').textContent = `L* = ${currentLstar}`;

  statusEl.textContent = t('status_done');
  document.getElementById('btnSave').disabled = false;
  showToast(t('t_measured'));
});

document.getElementById('btnSave').addEventListener('click', () => {
  const nameInput = document.getElementById('inputBeanName').value;
  const name = nameInput || (currentLang === 'zh' ? '未命名豆' : 'Unnamed');
  const date = document.getElementById('inputRoastDate').value || '-';
  const processType = document.getElementById('inputProcess').value;
  const dropTemp = document.getElementById('inputDropTemp').value || '-';

  records.push({
    date: date,
    name: name,
    process: processType,
    dropTemp: dropTemp,
    lstar: currentLstar,
    timestamp: new Date().toLocaleString()
  });

  updateRecordCount();
  document.getElementById('btnExport').disabled = false;

  showToast(t('t_saved', { name: name }));
  document.getElementById('inputBeanName').value = '';
  document.getElementById('inputDropTemp').value = '';
});

document.getElementById('btnExport').addEventListener('click', () => {
  if (records.length === 0) return;

  let csv = `\uFEFF${t('csv_date')},${t('csv_name')},${t('csv_process')},${t('csv_temp')},${t('csv_lstar')},${t('csv_time')}\n`;
  records.forEach(r => {
    csv += `"${r.date}","${r.name}","${r.process}","${r.dropTemp}","${r.lstar}","${r.timestamp}"\n`;
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `Coffee_Records_${new Date().getTime()}.csv`;
  link.click();

  showToast(t('t_exported'));
});

function rgbToLstar(r, g, b) {
  const srgb = [r, g, b].map(v => {
    v /= 255;
    return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  const Y = srgb[0]*0.2126 + srgb[1]*0.7152 + srgb[2]*0.0722;
  const Yn = 1.0;
  const f = t => t > 0.008856 ? Math.cbrt(t) : (7.787*t + 16/116);
  return 116 * f(Y / Yn) - 16;
}