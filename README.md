# Campus-Safety-Action｜校園安全小勇士

桃園市龍山國小的 HD-2D 像素風校園安全冒險遊戲。學生在校園、校門外街道和社區公園探索，透過劇情選擇、魔王戰和問答，學習：

- 反毒（糖果、電子煙、咖啡包、網路藥丸）
- 反霸凌（關係霸凌、肢體霸凌、惡意行為、暴力行為）
- 交通安全、法治教育（不偷竊）
- 性騷擾防治、性剝削防制

共 15 章，另有多人連線的「反毒大決戰」團戰模式（由教師控制台主持）。

## 直接遊玩

- `index.html`：遊戲本體（已打包好的單一網頁，three.js 從 CDN 載入）
- `teacher.html`：教師控制台，用於多人團戰，使用方式見 `反毒大決戰_教師使用說明.txt`
- `music/`：背景音樂
- `story_cg/`：劇情插圖（CG）
- `avatars/`：角色對話頭像（`角色ID.webp`，沒有圖的角色自動用像素頭像）
- `models/`：依三視圖重建的 3D 模型（人物、精靈、魔王、小怪、道具共 95 個 .glb），說明見 `models/README.txt`
- `voice/`：放語音工作室匯出的 `all.txt`、`map.txt`（沒有放時會用瀏覽器的電腦語音）

把整個資料夾放到任何網頁伺服器（例如 GitHub Pages，從 main 分支根目錄發布）即可。直接用 `file://` 開啟時，音樂與語音檔可能因瀏覽器安全限制無法載入。

## 修改與重新打包

| 檔案 | 內容 |
|---|---|
| `src/data.js` | 角色、全部台詞、關卡、問答題庫、防具 |
| `src/game.html` | 主程式框架、地圖、人物外觀設定（PAL） |
| `src/tail.js` | 劇情流程、魔王招式、怪物圖、社團教室 |
| `src/raid_quiz.js` | 團戰題庫 |
| `src/teacher.html` | 教師控制台原始檔 |
| `tools/build.js` | 打包程式 |
| `tools/sprites/` | 人物像素圖產生器（見該資料夾 README.txt） |
| `tools/models3d/` | 三視圖 → 3D 模型（.glb）重建工具（見該資料夾 README.md） |

```bash
node tools/build.js        # 產生 dist/index.html、dist/teacher.html 與語音專案檔
cp dist/index.html dist/teacher.html .
```

`antidrug-hero-hd2d.voiceproj.json` 是語音工作室的專案檔，修改台詞後要重新產生語音。

## 授權與來源

- 人物圖以程式繪製，流程使用 [Agent Sprite Forge](https://github.com/0x0funky/agent-sprite-forge)（MIT，授權見 `tools/sprites/AGENT_SPRITE_FORGE_LICENSE.txt`）。
- 3D 引擎：[three.js](https://threejs.org/)（MIT）。
