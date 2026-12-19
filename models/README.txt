《龍山國小 校園安全小勇士》3D 模型目錄（models/）
================================================
所有模型由三視圖素材包自動重建（工具與說明：tools/models3d/README.md）。

  chars/    人物 42 位（{id}.glb，id 同遊戲裡的人物 id，例如 me_b、teacher）
  spirits/  小光天使 angel、毒毒魔 devil
  bosses/   魔王 14 隻（{魔王種類}.glb，例如 king、candy、vape）
  mobs/     小怪 13 種（同魔王種類名稱）
  props/    道具與投射物 24 種（社團武器、積木砲台、魔王子彈、健康蘋果）

manifest.json 列出各類要啟用 3D 的 id。遊戲啟動後自動載入；載入前或載入失敗時維持原本的 2D 紙片角色。
人物、魔王、小怪內建 Idle／Walk／Talk 三段動畫。
