人物圖（以 36x48 構圖，Scale2x 放大並加上細節成 72x96，每人 11 格：正面走路 3、背面 3、側面 3、說話嘴型 2）
- 使用 Agent Sprite Forge（https://github.com/0x0funky/agent-sprite-forge，MIT 授權，授權全文見 AGENT_SPRITE_FORGE_LICENSE.txt）
  的 codeart2d 流程：PixelSpec → render_pixelspec.py（--strict-qc，選擇性外框 selout）→ 拼成 people.png。
- 美術來源：程式繪製（code-drawn），沒有使用影像生成模型（本環境沒有可用的影像生成金鑰，依 Forge 的規則改用 codeart2d）。
- 重新產生：
    git clone https://github.com/0x0funky/agent-sprite-forge   （並 pip install -r requirements.txt）
    node tools/sprites/extract_pal.mjs          # 從遊戲讀出角色外觀
    FORGE_DIR=<agent-sprite-forge 路徑> python3 tools/sprites/people_forge.py
    node tools/build.js                          # 打包進 index.html
- 想改某個角色：改 src/game.html 的 PAL（顏色、髮型、配件），或直接編修 work/specs/<角色>.pixelspec.json。
