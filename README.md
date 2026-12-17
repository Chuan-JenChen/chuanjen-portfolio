# 陳傳仁（Chuan-Jen Chen）個人動態履歷網站

本網站採 **零外部套件相依（Zero-Dependency Static Architecture）** 設計，無須安裝數萬個 `node_modules` 小檔，完美相容 Google Drive 雲端同步，且載入時間低於 1 秒。

## 1. 本機快速預覽
直接雙擊 `index.html` 用 Chrome / Edge 打開即可體驗全部互動功能；或於本資料夾執行：
```powershell
python -m http.server 8080
```
再開啟 `http://localhost:8080`。

## 2. 日常修改履歷與連結
所有文字、專案案例、經歷、證照與社群網址皆集中於 **`data.js`**（最上方 `profile.links` 即可更換 LinkedIn／GitHub 網址），改完存檔重新整理即生效。

## 3. 3 分鐘免費上線（Vercel / GitHub Pages）
- **Vercel（推薦）**：建立一個 GitHub Repository，把 `portfolio-web/` 裡的檔案推上去 → 登入 [vercel.com](https://vercel.com) 點 `Add New Project` 匯入該 Repo → 直接按 `Deploy`（Framework Preset 選 `Other`，零建置時間，約 15 秒上線）。
- **上線後記得**：將 `index.html` 內的 `og:url`、`og:image` 與 `JSON-LD` 的 `url` 換成你正式上線的網域，分享到 LinkedIn 與 104 就會出現專業預覽卡。
