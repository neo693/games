# Capy Games

独立 Web 小游戏合集落地页，线上地址：<https://games.capytrade.win>

## 已收录游戏

- **大富翁电子银行（Monopoly Bank）**：<https://monopoly.capytrade.win>
- **3D 俯视坦克大战（Tank Battle 3D）**：<https://tankbattle.capytrade.win>

## 新增小游戏

只需编辑 `games.js`，在 `window.GAMES` 数组中添加新游戏配置并推送到 `main` 分支，Cloudflare 会自动触发构建并部署到 `games.capytrade.win`。

## 本地预览

```bash
python3 -m http.server 8080
```

然后访问 `http://localhost:8080`。
