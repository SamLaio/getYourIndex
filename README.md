# getYourIndex

按下 `+` 開新分頁時，你可以保留瀏覽器原本的行為，或直接前往指定網址。Firefox 還能開啟瀏覽器設定的首頁，並透過懸浮頁籤搜尋瀏覽紀錄。

## 安裝

從 [GitHub Releases](https://github.com/SamLaio/getYourIndex/releases/latest) 下載對應瀏覽器的附件，或參考[本機打包方式](docs/development.md)。

### Firefox

GitHub 提供的 XPI 未經 Mozilla 簽署，適合暫時測試。重新啟動 Firefox 後需重新載入。

1. 下載 `getYourIndex-firefox-v0.6.xpi`。
2. 打開 `about:debugging#/runtime/this-firefox`。
3. 選「載入暫時附加元件」，指定下載的 XPI。

### Chrome

1. 下載 `getYourIndex-chrome.zip` 並解壓縮。
2. 打開 `chrome://extensions`，開啟「開發人員模式」。
3. 選「載入未封裝項目」，指定含有 `manifest.json` 的資料夾。

## 設定新分頁

點工具列的 getYourIndex 圖示，選擇一種開啟方式後按「儲存」。

- **原本的動作**　保留瀏覽器內建的新分頁。
- **瀏覽器首頁**　Firefox 會讀取首頁設定。如果設定多個網址，使用第一個。
- **自訂網址**　輸入要前往的 HTTP 或 HTTPS 網址，也可填入 `about:blank` 開啟空白頁。

外掛只接管原生新分頁，讓焦點落在開啟的網頁。一般網頁開啟的彈窗不受影響。

### Firefox 懸浮頁籤

選擇瀏覽器首頁或自訂網址後，勾選「顯示懸浮頁籤」，選擇左側或右側直排、上方或下方橫排後儲存（預設右側），允許歷史紀錄及首頁網站權限。預設關閉，取消勾選再儲存即可停用。

- 重新載入符合設定網址的首頁，點「歷史」切換，點「首頁」會在同一分頁重新載入首頁，未儲存的輸入內容可能遺失。僅支援可執行外掛腳本的 HTTP／HTTPS 網頁，不含隱私視窗、內建頁面及轉址後不符設定的網址。
- 輸入標題或網址後按 Enter 或「搜尋」。預設顯示今天，可依日期篩選或選取全部紀錄。每次載入 200 筆 Firefox 回傳的結果，依最後造訪時間由新到舊排列，不另行去重。僅 HTTP／HTTPS 連結可點開。
- 歷史紀錄只在外掛頁面讀取，不另外保存或上傳。

[版本紀錄](CHANGELOG.md) · [GPL-3.0 授權](LICENSE)
