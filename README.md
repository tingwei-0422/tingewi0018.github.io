# 周廷瑋的個人網頁 (STUST CSIE Personal Website)

這是一個專為**南台科技大學資訊工程系周廷瑋**同學製作的個人網站。本網站展示了本學期的課程學習內容（HTML/CSS 基礎、React 基礎、Hooks 應用、API 串接）以及期末專題的介紹與外連。

## 🌟 網頁特色

1. **中英文雙語自動切換**：姓名及學校系所名稱每隔 2 秒會自動在中文與英文之間進行平滑的淡入淡出切換。
2. **現代感設計（Glassmorphism & Neon Glow）**：採用深色/淺色主題切換、發光圓形大頭貼、自適應響應式佈局以及平滑的捲動動畫。
3. **課程成果與專案整合**：彙整各單元學習 Google Docs 連結，並提供點擊即可在新分頁開啟的期末專題「今天吃什麼」App。

---

## 🛠️ 本地開發與運行

本專案配置了 **Vite** 作為開發伺服器，提供極速的熱重載（HMR）體驗。

### 1. 安裝依賴
在專案目錄下執行以下指令安裝 Vite：
```bash
npm install
```

### 2. 啟動開發伺服器
執行以下指令啟動本地伺服器：
```bash
npm run dev
```
啟動後在瀏覽器開啟 `http://localhost:5173`（或終端機輸出的埠口）即可瀏覽網站。

---

## 🚀 部署至 GitHub Pages 教學 (實際上線)

此網站是由純靜態 HTML/CSS/JS 構成，因此可以**免費且直接**託管至 **GitHub Pages** 上。

### 步驟一：建立 GitHub 儲存庫 (Repository)
1. 登入您的 [GitHub](https://github.com/) 帳號。
2. 點擊右上角的 **+** 號，選擇 **New repository**。
3. 設定儲存庫名稱（例如：`personal-website`）。
4. **重要**：將權限設為 **Public**（公開），其餘設定保持預設，然後點擊 **Create repository**。

### 步驟二：上傳專案程式碼至 GitHub
在您的電腦中開啟終端機（如 Git Bash 或 VS Code 終端機），切換到本專案的根目錄 `C:\Users\jorda\.gemini\antigravity\scratch\personal_website`，並依序執行以下指令：

```bash
# 初始化 Git 儲存庫
git init

# 將所有檔案加入暫存區 (會排除 node_modules)
git add .

# 提交變更
git commit -m "feat: initialize personal website"

# 將預設分支命名為 main
git branch -M main

# 關聯至您的 GitHub 遠端儲存庫 (請將下方網址替換為您在步驟一建立的網址)
git remote add origin https://github.com/您的使用者名稱/您的儲存庫名稱.git

# 將程式碼推送至 GitHub
git push -u origin main
```

*(註：推送時如果出現需要登入，請依瀏覽器視窗引導進行授權登入即可)*

### 步驟三：開啟 GitHub Pages 託管服務
1. 開啟瀏覽器，進到您剛才上傳的 GitHub 專案頁面。
2. 點擊上方的 **Settings**（設定）分頁。
3. 在左側選單中找到並點擊 **Pages**。
4. 在 **Build and deployment** 下方的 **Source**，確保選擇了 **Deploy from a branch**。
5. 在 **Branch** 選項中，將第一個下拉選單改為 **`main`**，第二個選單保持為 **`/ (root)`**。
6. 點擊 **Save** 儲存設定。

### 🎉 大功告成！
稍等約 1 到 2 分鐘，GitHub 會完成自動部署。您可以重新整理 Pages 設定頁面，上方將會顯示您的網站網址（例如：`https://您的使用者名稱.github.io/您的儲存庫名稱/`）。
現在任何人都可以透過這個網址瀏覽您的個人網站了！
