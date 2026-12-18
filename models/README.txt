《龍山國小 校園安全小勇士》Blender 3D 模型匯入目錄（models/）
================================================================
1. 將 Blender 匯出的 glTF 2.0 二進位檔（.glb）放入對應資料夾：
   - 人類角色與精靈：models/chars/{id}.glb  （例：models/chars/me_b.glb、models/chars/teacher.glb）
   - 魔王角色：models/bosses/{kind}.glb     （例：models/bosses/candy.glb、models/bosses/vape.glb）
2. 編輯 models/manifest.json，將對應 ID 加入 "chars" 或 "bosses" 陣列中：
   例如："chars": ["me_b", "me_g", "teacher"]
3. 遊戲啟動後會自動載入該 .glb 並隱藏原本的 2D 紙片角色，同時驅動 Idle / Walk / Talk 動畫。
4. 完整 Blender 尺度、骨架、材質與匯出參數請參考設定集《campus-safety-chibi-bible.html》第六節。
