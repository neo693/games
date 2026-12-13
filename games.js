/*
  游戏配置清单 / Game Catalog
  新增小游戏时，只需在 GAMES 数组中添加一个对象并推送到 main 分支，
  Cloudflare 会自动重新部署到 games.capytrade.win。
*/

window.GAMES = [
  {
    id: 'monopoly',
    title: {
      zh: '大富翁电子银行',
      en: 'Monopoly Electronic Bank',
    },
    subtitle: 'MONOPOLY BANK',
    url: 'https://monopoly.capytrade.win',
    domain: 'monopoly.capytrade.win',
    tags: ['multiplayer', 'board-tool'],
    players: {
      zh: '2–8 人联机',
      en: '2–8 Players',
    },
    platforms: {
      zh: ['手机优先', 'PC'],
      en: ['Mobile First', 'PC'],
    },
    accent: '#10b981',
    accentSecondary: '#f59e0b',
    description: {
      zh: '线下大富翁桌游的手机联机记账工具。6 位房间号秒进，支持标准版与迪士尼典藏版、28 块完整地产模型、盖房抵押与流水撤销。',
      en: 'A real-time mobile banking companion for tabletop Monopoly. Join in seconds with a 6-digit room code—featuring Classic & Disney editions, all 28 properties, building, mortgaging, and undoable transaction logs.',
    },
    highlights: {
      zh: ['免登录即开房', '实时同步记账', '双主题棋盘'],
      en: ['No Sign-Up', 'Real-Time Sync', '2 Board Editions'],
    },
    artwork: 'monopoly',
  },
  {
    id: 'tank-battle',
    title: {
      zh: '3D 俯视坦克大战',
      en: '3D Top-Down Tank Battle',
    },
    subtitle: 'TANK BATTLE 3D',
    url: 'https://tankbattle.capytrade.win',
    domain: 'tankbattle.capytrade.win',
    tags: ['multiplayer', 'action-3d'],
    players: {
      zh: '单人 / 多人联机',
      en: 'Solo / Multiplayer',
    },
    platforms: {
      zh: ['PC 键鼠', '手机双摇杆'],
      en: ['PC Mouse+KB', 'Mobile Dual-Stick'],
    },
    accent: '#f97316',
    accentSecondary: '#38bdf8',
    description: {
      zh: '纯 Web 3D 斜俯视坦克对战。支持自由混战与红蓝团队对抗、可破坏砖墙地形与战场道具，既可公开大厅联机，也能随时离线打人机。',
      en: 'Pure web 3D isometric tank combat. Play Free-for-All or Red vs Blue team battles with destructible walls, power-ups, online rooms, and offline bot matches.',
    },
    highlights: {
      zh: ['Web 3D 画面', '可破坏地形', '机器人补位'],
      en: ['Web 3D Arena', 'Destructible Cover', 'Smart Bot Fill'],
    },
    artwork: 'tank-battle',
  },
];
