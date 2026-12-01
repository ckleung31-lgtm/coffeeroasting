:root { --primary: #4CAF50; --bg: #121212; --card: #1e1e1e; --text: #e0e0e0; }
body { font-family: -apple-system, sans-serif; margin: 0; padding: 0; background: var(--bg); color: var(--text); overflow-x: hidden; }

/* 頂部狀態列 */
#top-bar { position: sticky; top: 0; background: rgba(18,18,18,0.9); padding: 10px 16px; text-align: center; font-weight: bold; z-index: 10; border-bottom: 1px solid #333; display: flex; justify-content: space-between; align-items: center; }
#status { font-size: 13px; color: #ff9800; font-weight: normal; margin-top: 4px; }
#lang-toggle { background: #333; color: #fff; border: 1px solid #555; padding: 6px 12px; border-radius: 20px; font-size: 14px; cursor: pointer; font-weight: bold; }
#lang-toggle:active { background: #555; }

/* 相機預覽區 */
#camera-container { position: relative; width: 100%; height: 46vh; background: #000; overflow: hidden; display: flex; justify-content: center; align-items: center; }
video { width: 100%; height: 100%; object-fit: cover; }

/* 畫面中央的對準框 */
#reticle { position: absolute; width: 46%; height: 34%; border: 2px dashed rgba(255,255,255,0.65); border-radius: 8px; pointer-events: none; box-shadow: 0 0 0 9999px rgba(0,0,0,0.25); }

/* 懸浮按鈕 */
.camera-controls { position: absolute; bottom: 16px; left: 0; width: 100%; display: flex; justify-content: center; gap: 10px; align-items: center; padding: 0 12px; box-sizing: border-box; }
.cam-btn { padding: 11px 16px; border-radius: 30px; border: none; font-size: 15px; font-weight: bold; color: white; background: rgba(30,30,30,0.75); backdrop-filter: blur(5px); transition: 0.2s; border: 1px solid rgba(255,255,255,0.2); }
.cam-btn:active { background: rgba(255,255,255,0.4); }
.cam-btn.active { background: var(--primary); border-color: var(--primary); box-shadow: 0 0 12px rgba(76,175,80,0.6); }
.cam-btn.torch-on { background: #ff9800; color: #121212; border-color: #ff9800; }
.cam-btn:disabled { opacity: 0.45; }

/* 數據面板 */
.panel { padding: 16px; display: flex; flex-direction: column; gap: 16px; padding-bottom: 50px; }
.card { background: var(--card); border-radius: 12px; padding: 16px; box-shadow: 0 4px 6px rgba(0,0,0,0.3); }
.val { font-family: monospace; font-size: 13px; margin-top: 8px; color: #aaa; line-height: 1.6; word-break: break-word; }
.highlight { color: #fff; font-weight: bold; }
.hint-text { font-size: 12px; color: #999; margin-top: 6px; margin-bottom: 10px; border-left: 3px solid #ff9800; padding-left: 8px; }

/* 暗盒圖解折疊區 */
.guide-details { padding: 0; overflow: hidden; }
.guide-summary { padding: 14px 16px; font-weight: bold; font-size: 15px; cursor: pointer; list-style: none; display: flex; justify-content: space-between; align-items: center; color: #81c784; }
.guide-summary::-webkit-details-marker { display: none; }
.guide-summary::after { content: "▼"; font-size: 12px; color: #888; transition: transform 0.2s; }
.guide-details[open] .guide-summary::after { transform: rotate(180deg); }
.guide-content { padding: 0 16px 16px 16px; border-top: 1px solid #2c2c2c; }
.guide-desc { font-size: 13px; color: #bbb; margin: 10px 0; }
.svg-grid { display: flex; flex-direction: column; gap: 10px; margin-bottom: 12px; }
.svg-box { background: #141414; border: 1px solid #333; border-radius: 8px; padding: 8px; }
.guide-list { margin: 0; padding-left: 18px; font-size: 13px; color: #ccc; line-height: 1.6; }
.guide-list li { margin-bottom: 6px; }

/* 表單樣式 */
.form-group { margin-bottom: 12px; }
.form-group label { display: block; font-size: 13px; color: #aaa; margin-bottom: 4px; }
input[type="text"], input[type="date"], input[type="number"], select { width: 100%; padding: 10px; background: #333; border: 1px solid #555; color: white; border-radius: 6px; box-sizing: border-box; font-size: 16px; -webkit-appearance: none; }

button.action-btn { width: 100%; padding: 14px; background: var(--primary); color: white; border: none; border-radius: 8px; font-size: 16px; font-weight: bold; cursor: pointer; margin-top: 10px; }
button.action-btn:disabled { background: #555; }
button.secondary-btn { background: #2196F3; }

.record-footer { display: flex; justify-content: space-between; align-items: center; margin-top: 8px; }
.text-btn { background: none; border: none; color: #ef5350; font-size: 13px; cursor: pointer; padding: 4px 8px; }

/* 對照表 */
table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 14px; }
th, td { text-align: left; padding: 8px; border-bottom: 1px solid #333; }
th { color: #888; }

/* Toast 懸浮提示 */
#toast { position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%) translateY(100px); background: #333; color: #fff; padding: 12px 24px; border-radius: 30px; font-size: 14px; box-shadow: 0 4px 12px rgba(0,0,0,0.5); opacity: 0; transition: all 0.3s ease; z-index: 1000; pointer-events: none; border: 1px solid #555; white-space: nowrap; }
#toast.show { transform: translateX(-50%) translateY(0); opacity: 1; }
