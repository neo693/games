/*
  游戏配置清单
  新增小游戏时，只需在 GAMES 数组中添加一个对象并推送到 main 分支，
  Cloudflare 会自动重新部署到 games.capytrade.win。
*/

window.GAMES = [
  {
    id: 'monopoly',
    title: '大富翁电子银行',
    subtitle: 'MONOPOLY BANK',
    url: 'https://monopoly.capytrade.win',
    domain: 'monopoly.capytrade.win',
    category: '桌游工具',
    tags: ['多人联机', '桌游工具'],
    players: '2–8 人联机',
    platforms: ['手机优先', 'PC'],
    accent: '#10b981',
    accentSecondary: '#f59e0b',
    description:
      '线下大富翁桌游的手机联机记账工具。6 位房间号秒进，支持标准版与迪士尼典藏版、28 块完整地产模型、盖房抵押与流水撤销。',
    highlights: ['免登录即开房', '实时同步记账', '双主题棋盘'],
    artwork: 'monopoly',
  },
  {
    id: 'tank-battle',
    title: '3D 俯视坦克大战',
    subtitle: 'TANK BATTLE 3D',
    url: 'https://tankbattle.capytrade.win',
    domain: 'tankbattle.capytrade.win',
    category: '3D 对战',
    tags: ['多人联机', '3D 对战'],
    players: '单人 / 多人联机',
    platforms: ['PC 键鼠', '手机双摇杆'],
    accent: '#f97316',
    accentSecondary: '#38bdf8',
    description:
      '纯 Web 3D 斜俯视坦克对战。支持自由混战与红蓝团队对抗、可破坏砖墙地形与战场道具，既可公开大厅联机，也能随时离线打人机。',
    highlights: ['Web 3D 画面', '可破坏地形', '机器人补位'],
    artwork: 'tank-battle',
  },
];
