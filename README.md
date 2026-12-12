# 喵博士科學實驗室

給 6 歲以上小朋友的互動科學實驗網頁遊戲。手機、平板、電腦都能玩，可安裝成 App（PWA）離線使用。

- 26 個實驗，6 大主題：水的祕密、光與顏色、電與磁、力與運動、聲音、生命與變化
- 喵博士一步一步提示：照著提示做一定成功；做不一樣的選擇會看到失敗結果和原因
- 成功後先出題讓孩子選，不管對錯都講解原理，並用裝置內建的中文（台灣）語音唸出來
- 星星、發現圖鑑、主題徽章；進度只存在這台裝置

也是「自然博物館」首頁（3d-museum-games）的第三個展館：首頁會把實驗室放進同一個畫面打開，標題畫面左上角的「回博物館」可以回到大廳；直接打開實驗室網址時，同一顆按鈕會前往博物館首頁。

純 HTML / CSS / JavaScript，不需要建置，直接開 `index.html` 或放到任何靜態網站即可。

## 部署到 GitHub Pages
1. 把這個 repo 設為 Public（Settings → General → 最下面 Danger Zone → Change visibility → Public）。
2. Settings → Pages → Build and deployment 的 Source 選「GitHub Actions」。
3. 到 Actions → 「Deploy to GitHub Pages」→ Run workflow（之後每次推送到 main 都會自動上線）。
4. 網址：https://yehchenhsuan.github.io/kids-science-lab/
