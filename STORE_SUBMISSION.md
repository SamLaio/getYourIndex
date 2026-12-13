# getYourIndex 商店上架說明

## 基本資料

- Name: `getYourIndex`
- Version: `0.6`
- Author: `SamLiao`

## 簡短描述

設定開啟新分頁後要執行的動作。

## 完整描述

`getYourIndex` 是一個輕量的 Chrome / Firefox 瀏覽器擴充套件。

它不取代瀏覽器原本的新分頁頁面，而是在新分頁開啟後，依照你在選項頁儲存的設定決定接下來要做什麼。

功能：

- 保留瀏覽器原生的新分頁流程
- 只接管瀏覽器原生新分頁，不接管網頁另開視窗或彈窗
- 接管後會讓焦點落在開啟的網頁，不停在網址列
- 可選擇維持原本動作、開啟瀏覽器首頁（支援時），或開啟自訂網址
- Firefox 可讀取瀏覽器設定的首頁
- Chrome 會隱藏不支援的首頁選項
- 自訂網址只儲存在本機瀏覽器
- Firefox 可選用懸浮頁籤，在同一分頁切換首頁與瀏覽紀錄，並依日期、標題或網址查找紀錄。

使用方式：

- 打開擴充套件的選項頁
- 選擇新分頁開啟後要執行的動作
- 若選擇自訂網址，網址會儲存在本機瀏覽器
- Firefox 需要 `browserSettings` 權限才能讀取瀏覽器首頁
- Chrome 沒有對應的首頁讀取 API，因此不會顯示首頁選項

## Chrome Web Store Keywords

new tab, homepage, start page, custom homepage, browser extension, chrome extension, firefox extension

## Firefox Add-ons 摘要

設定 Firefox 開啟新分頁後的動作：維持原本行為、開啟瀏覽器首頁，或開啟你儲存在本機的自訂網址。也可開啟懸浮頁籤，快速切換首頁與瀏覽紀錄。

## Firefox 懸浮頁籤使用說明

選擇瀏覽器首頁或自訂網址後，勾選「顯示懸浮頁籤」，選擇左側、右側、上方或下方，按「儲存」並允許所需權限。左右直排，上下橫排。取消勾選並儲存即可停用。

重新開啟首頁後，點「歷史」即可在同一分頁查看今天的瀏覽紀錄。可選擇其他日期範圍或全部紀錄，輸入標題或網址後按 Enter 或「搜尋」。清單依最後造訪時間由新到舊排列，每次顯示 200 筆，可載入更多。點「首頁」會重新開啟設定的首頁。

頁籤僅在網址符合設定的 HTTP 或 HTTPS 首頁及外掛歷史頁顯示。隱私視窗、Firefox 內建頁面、禁止外掛執行的網站及轉址後不符合設定的頁面不支援此功能。

## 權限說明

- `storage`：用來在瀏覽器本機儲存自訂網址與選項設定。
- `browserSettings`：Firefox 版用來讀取瀏覽器設定的首頁。
- `tabs` 用於辨識新分頁與切換網址。
- Firefox 可選用「首頁／歷史」懸浮頁籤（左右直排、上下橫排），預設關閉。啟用時請求 `scripting` 與指定首頁網站的存取權以顯示頁籤，並使用 `history` 在外掛頁面搜尋及顯示瀏覽紀錄。紀錄不另行保存或傳送。

## 打包說明

正式附件與發版說明依版本放在 `release/v<version>/`，排除 `dev/` 測試包。詳見[開發說明](docs/development.md)。

- Chrome 版請使用 Chrome manifest 打包。
- Firefox / AMO 上架版請使用 Firefox manifest 打包，XPI 會輸出為版本化檔名。

## 隱私說明

`getYourIndex` 不會收集、傳送或分享個人資料。
自訂網址只會儲存在使用者本機瀏覽器。

## 支援聯絡

如需支援或回饋，請聯絡 SamLiao。
