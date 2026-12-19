# 三視圖 → 3D 模型（.glb）

把《校園安全小勇士》三視圖素材包（前視、側視、背視）自動重建成有貼圖、有骨架動畫的 3D 模型，放進 `models/`。

```bash
pip install numpy scipy opencv-python-headless scikit-image fast-simplification xatlas
python3 tools/models3d/batch.py <三視圖資料夾> models            # 全部重做（約 2 分鐘）
python3 tools/models3d/batch.py <三視圖資料夾> models me_b,king   # 只重做某幾個
```

三視圖資料夾就是素材包解壓後的樣子（`01_立體人物_主角與精靈/…jpg` 等六個子資料夾）。

## 做法

1. `seg.py`：去背。地面陰影（只是背景色變暗、而且下面沒有物體本體）會被排除。
2. `sheet.py`／`batch.py`：人物圖切成左、中、右三格；小怪與道具總表依「列」切開，每列預期幾個物件寫在 `GRIDS`。
3. `recon.py`：
   - 側視圖統一成臉朝左（自動判斷，判斷錯的寫在 `batch.py` 的 `SIDE_OVERRIDE`）。
   - 視覺外殼雕刻：體素同時在前、側、背剪影裡才保留，每層用橢圓截面修圓。
   - Marching cubes 取表面、刪碎片、減面。
   - **依視角投影貼圖**（預設）：貼圖就是三張原圖拼成一張，每個頂點有三組 UV（前、側、背投影）。
     遊戲裡的材質（`src/game.html` 的 `applyViewProj`）像 2D 精靈分方向一樣切換：
     鏡頭在正面 ±50° 內只顯示正面原圖、50°～130° 只顯示側面原圖、其餘只顯示背面原圖（交界 8° 平順切換），
     臉和細節與三視圖一致，斜看不會兩張臉疊在一起，後腦也不會有臉。
   - 側視同一列分成好幾段時（馬尾、背包、尾巴），只有最大段用整個寬度，其他段做成圓柱，避免長出一片「板子」。
   - 遊戲裡 3D 模型跟 2D 紙片一樣往後仰 0.32 弧度（`TILT3D`），斜上方的鏡頭看起來是站著的。
   - （舊做法 `proj=False`：xatlas 展 UV、依表面方向烘焙成一張貼圖；側臉會不見，已不使用。）
4. `rig.py`：從前視剪影自動找胯下、腋下高度，綁 8 根骨頭，做 `Idle`／`Walk`／`Talk` 動畫；道具不綁骨架。
5. `gltf.py`：寫出 glTF 2.0 二進位檔。

## 輸出

| 資料夾 | 內容 | 遊戲裡的用法 |
|---|---|---|
| `models/chars/` | 42 位人物（含男女主角） | `makeHuman()` 自動換成 3D |
| `models/spirits/` | 小光天使、毒毒魔 | 劇情精靈 |
| `models/bosses/` | 14 隻魔王 | `spawnEnemy()` 魔王、分身 |
| `models/mobs/` | 13 種小怪 | `spawnEnemy()` 小怪（依強度放大） |
| `models/props/` | 24 種道具、投射物 | 社團武器、積木砲台、魔王子彈、健康蘋果 |

`models/manifest.json` 列出要用 3D 的 id；拿掉某個 id，那個角色就改回 2D 紙片。
