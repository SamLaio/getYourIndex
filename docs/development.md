# 開發與打包

從專案根目錄以 PowerShell 執行。各腳本讀取對應 manifest 的 version。以下以 V 表示該版號。

| 指令 | 版本來源 | 輸出 |
| --- | --- | --- |
| .\pack-chrome.ps1 | manifest.chrome.json | release/vV/getYourIndex-chrome.zip |
| .\pack-firefox.ps1 | manifest.firefox.json | release/vV/getYourIndex-firefox.zip 與 getYourIndex-firefox-vV.xpi |
| .\pack-firefox-dev.ps1 | manifest.firefox.dev.json | release/vV/dev/getYourIndex-firefox-dev-yyyyMMdd-HHmmss.zip 及同名 XPI |

正式腳本會取代同版同名輸出。測試 Firefox 請優先使用開發版腳本。三個腳本都不簽章、不上傳。Firefox 本機 XPI 可用 about:debugging 暫時載入，正式散布另依 Mozilla 簽署流程處理。

## 驗證

1. 使用 Node.js 的 `node --check` 逐一檢查 JavaScript。比對封裝根目錄的 manifest、腳本、設定頁及圖示與原檔，確認 Firefox 專用頁面只在 Firefox 包。用 `Get-FileHash` 核對同次 Firefox ZIP 與 XPI。
2. 依 [README](../README.md) 載入，測試原生新分頁、自訂網址、Firefox 首頁及彈窗。Chrome 不應顯示 Firefox 專用選項。
3. 在獨立 Firefox 測試設定檔驗證懸浮頁籤預設關閉、拒絕與允許權限、四個位置、同分頁切換、日期篩選、搜尋及時間倒序。
