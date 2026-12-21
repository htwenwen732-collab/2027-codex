# SDD — Christmas 2026 & Happy New Year 2027

## 1. 產品目標
製作一頁式英文節慶祝福網站，向 Teacher Yuzu Dad、Ann、Class Coordinator Anna 與所有親愛的同學致上聖誕及新年祝福。視覺採歐式童話風格，以深藍夜空、金色燈光、聖誕樹、柔和飄雪與適度煙火營造溫馨優雅氣氛。網站使用原生 HTML5、CSS3、JavaScript，無需建置工具，可部署至 GitHub Pages。

## 2. 使用者與主要情境
- 收件人依序為 Teacher Yuzu Dad、Ann、Class Coordinator Anna、All My Dear Classmates。
- 使用者在首頁開啟祝福卡，閱讀完整英文內容；亦可切換至 2027 新年主題或重播動畫。
- 支援觸控、滑鼠及鍵盤操作，並尊重減少動態效果偏好。

## 3. 範圍與檔案
- `index.html`：語意化頁面結構、主要內容、控制按鈕及裝飾性場景。
- `style.css`：色彩、排版、動畫、RWD 與減少動態效果規則。
- `script.js`：卡片開啟、新年模式切換、動畫重播及動態效果控制。
- `README.md`：本機預覽與 GitHub Pages 部署步驟。
- 本專案不使用大型框架、外部依賴或伺服器端功能。

## 4. 視覺與版面規格
- 深藍至午夜藍背景；象牙白文字及暖金色重點，卡片採柔和半透明/紙感層次。
- 桌面採置中主視覺，包含標題、節慶插畫/聖誕樹、說明與操作按鈕；卡片於下方展開。窄螢幕改為單欄並保持足夠留白。
- 聖誕樹以 CSS/HTML 製作或其他輕量原生方式呈現；飄雪作為不攔截操作的裝飾層。
- 新年模式切換主標題及色彩氛圍，煙火效果短暫且適量，不遮蔽閱讀內容。
- 使用系統字型堆疊，不依賴網路字型或大型圖片資產。

## 5. 功能規格與狀態
### 5.1 Christmas Card
- 初始狀態顯示「Merry Christmas 2026」及「Open Christmas Card」按鈕。
- 啟用按鈕後，祝福卡片以可感知方式展開；按鈕文字/狀態更新為可再次收合的狀態。
- 卡片依指定順序呈現對象：Teacher Yuzu Dad、Ann、Class Coordinator Anna、所有親愛的同學；再呈現原文感謝、2027 祝願、共同學習句及落款 Wen。
- 完整祝福原文：
  - Merry Christmas & Happy New Year 2027!
  - To our wonderful teacher, Yuzu Dad,
  - Dear Ann,
  - Our dedicated Class Coordinator, Anna,
  - And all my dear classmates,
  - Thank you for a wonderful year of learning, sharing, and growing together!
  - May 2027 bring you good health, happiness, creativity, inspiration, and exciting new discoveries.
  - Let's keep learning and growing together!
  - With warmest wishes, Wen
### 5.2 New Year Mode
- 「Welcome 2027」控制項切換新年模式，標題顯示「Happy New Year 2027」。再次啟用可返回聖誕模式。
- 新年模式使用有限時長、裝飾性煙火；不以動畫作為唯一資訊呈現方式。
### 5.3 Replay Animation
- 提供「Replay Animation」控制項，重播場景的主要入場/節慶動畫，不清除已開啟的祝福內容或重設使用者的模式。
- 重播動畫須同樣遵循減少動態效果偏好。

## 6. 無障礙與相容性
- 使用正確語意標籤、單一主要標題層級、可辨識按鈕文字及適當語言標記 `lang="en"`。
- 所有功能可用 Tab 聚焦、Enter/Space 啟用；焦點清晰可見；文字與背景保持可讀對比。
- 裝飾圖形標記為輔助科技可忽略；狀態變更以適當的 live region 或語意狀態讓讀屏器可得知。
- `prefers-reduced-motion: reduce` 時停止/大幅降低雪、煙火與轉場動畫，功能仍完整可用。
- 支援現代手機、平板與桌面瀏覽器；避免固定寬度造成溢出。

## 7. 驗收標準
1. 專案包含並分離 `index.html`、`style.css`、`script.js`，且附 `README.md`。
2. 初始畫面可見「Merry Christmas 2026」與 Open Christmas Card 控制項。
3. 開卡後依規定順序顯示所有指定英文祝福，文字完整、拼寫及標點正確。
4. Welcome 2027 可切換至 Happy New Year 2027，並呈現適度煙火；可再次切回。
5. Replay Animation 能重播視覺動畫且不遺失卡片/主題狀態。
6. 手機窄螢幕（320 CSS px 起）沒有水平捲動；平板及桌面版面適配。
7. 鍵盤可操作所有控制項且焦點可見；減少動態偏好下動畫受抑制。
8. 無外部框架、依賴或建置步驟；可由 GitHub Pages 直接提供靜態檔案。
9. README 說明本機預覽與 GitHub Pages 設定流程。

## 8. 部署
將檔案提交至 GitHub repository，在 Settings → Pages 選擇部署來源（由 branch 部署時選擇目標分支及 `/ (root)`），儲存後使用 GitHub Pages 顯示的網站網址。詳細步驟置於 README。
