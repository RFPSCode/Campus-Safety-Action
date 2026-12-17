配樂說明
- 全部為原創作曲，採 SNES 時代 RPG 管弦樂的編曲風格（銅管號角、豎琴琶音、撥弦低音、定音鼓、合唱墊底、回音殘響）；未使用任何既有遊戲的旋律。
- 曲目：title 片頭／campus 校園探索／story 劇情／danger 誘惑危機／tragedy 錯誤後果／boss 魔王戰／victory 勝利（號角前奏後循環）／defeat 失敗／ending 結局；st_* 為升級、徽章、章節、傳送、倒轉、魔王現身短樂句。
- 每首皆為無縫循環（music.json 記錄 loop/start/intro 秒數）。
- 重新產生：安裝 fluidsynth、FluidR3_GM.sf2、pip install pretty_midi numpy scipy，執行 python3 tools/music/compose.py，再 node tools/build.js。
- 注意：直接雙擊 index.html（file://）時瀏覽器不允許讀取音樂檔，會改用簡易合成音樂；放到網站（如 GitHub Pages）或用本機伺服器開啟即可聽到完整配樂。
