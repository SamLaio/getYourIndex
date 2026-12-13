const form = document.querySelector("form");
const input = form.querySelector("input");
const list = document.querySelector("ol");
const notice = document.querySelector("[role=status]");
const more = document.querySelector("#more");
const nav = document.querySelector("nav");
const dateFormat = new Intl.DateTimeFormat("zh-TW", {
  dateStyle: "short", timeStyle: "medium", hour12: false,
});
let generation = 0;
let selectedRange;
let query = "";

function addRange(label, bounds) {
  const button = document.createElement("button");
  button.textContent = label;
  button.onclick = () => {
    nav.querySelector("[aria-pressed=true]")?.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-pressed", "true");
    selectedRange = bounds;
    query = input.value.trim();
    searchHistory();
  };
  nav.append(button);
  return button;
}

// Calculate local calendar boundaries on each search, including after midnight.
function midnight(months = null) {
  const now = new Date();
  if (months !== null) now.setMonth(now.getMonth() + months, 1);
  return now.setHours(0, 0, 0, 0);
}

function day(offset) {
  const date = new Date(midnight());
  return date.setDate(date.getDate() + offset);
}

const today = addRange("今天", () => ({ startTime: day(0) }));
addRange("昨天", () => ({ startTime: day(-1), endTime: day(0) - 1 }));
addRange("最近 7 天", () => ({ startTime: day(-6) }));
addRange("這個月", () => ({ startTime: midnight(0) }));
for (let i = 1; i <= 5; i++) {
  const month = new Date(midnight(-i)).getMonth() + 1;
  addRange(month + "月", () => ({ startTime: midnight(-i), endTime: midnight(1 - i) - 1 }));
}
addRange("6 個月前", () => ({ startTime: 0, endTime: midnight(-5) - 1 }));
addRange("全部紀錄", () => ({ startTime: 0 }));

function historyRow(item) {
  const row = document.createElement("li");
  const link = document.createElement("a");
  if (/^https?:\/\//i.test(item.url)) link.href = item.url;
  link.title = item.url;
  const time = item.lastVisitTime ? dateFormat.format(item.lastVisitTime) : "";
  for (const value of [item.title || item.url, time, item.url]) {
    const cell = document.createElement("span");
    cell.textContent = value;
    link.append(cell);
  }
  row.append(link);
  return row;
}

async function searchHistory(limit = 200) {
  const request = ++generation;
  more.hidden = true;
  if (limit === 200) {
    list.replaceChildren();
    list.parentElement.scrollTop = 0;
  }
  notice.textContent = "搜尋中…";
  try {
    if (ext.extension.inIncognitoContext || !await activeRailHome()) throw new Error();
    const items = await ext.history.search({ text: query, ...selectedRange(), maxResults: limit + 1 });
    if (request !== generation) return;
    items.sort((a, b) => (b.lastVisitTime ?? 0) - (a.lastVisitTime ?? 0));
    const fragment = document.createDocumentFragment();
    for (const item of items.slice(0, limit)) fragment.append(historyRow(item));
    list.replaceChildren(fragment);
    more.hidden = items.length <= limit;
    notice.textContent = items.length ? "" : "找不到符合的瀏覽紀錄。";
  } catch {
    if (request === generation) {
      list.replaceChildren();
      notice.textContent = "無法讀取歷史紀錄，請在外掛設定確認頁籤及權限。";
    }
  }
}

more.onclick = () => searchHistory(list.childElementCount + 200);
form.addEventListener("submit", event => {
  event.preventDefault();
  query = input.value.trim();
  searchHistory();
});
ext.permissions.onRemoved.addListener(() => searchHistory());
ext.storage.onChanged.addListener(changes => {
  if (changes.railHome) location.reload();
});
window.addEventListener("pageshow", () => today.click());
