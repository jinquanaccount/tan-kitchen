// ========================================================
// 谭大厨的私家厨房 — 配置文件
// ========================================================
// 【本地体验】保持 SUPABASE_URL 和 SUPABASE_ANON_KEY 为空，
//   直接双击 index.html 即可体验全部功能（数据存在本机浏览器）。
//
// 【双人云端同步】在 supabase.com 建好项目并执行 supabase_init.sql 后，
//   把项目的 Project URL 和 anon public key 填到下方引号里即可。
// ========================================================

window.KITCHEN_CONFIG = {
  // 厨房名称与副标题
  KITCHEN_NAME: '谭大厨的私家厨房',
  KITCHEN_SUBTITLE: '专属点菜小馆 · 今天想吃点什么？',

  // Supabase 云端配置（填好后自动启用双人实时云端同步）
  SUPABASE_URL: 'https://ymycbrabinsabkknjxpd.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_sfLh9eNL9nKpTdfl0Fiyzw_w9yrRrVP',

  // 可选：访问暗号（留空表示免密码直接进入；填如 '5200' 则需输入暗号才能打开）
  PASSCODE: '',

  // 菜品分类（可按你们的习惯增删）
  CATEGORIES: ['招牌硬菜', '家常小炒', '暖心靓汤', '主食小吃', '甜品饮品'],

  // 点菜时的默认点单人称呼
  DEFAULT_ORDERER: '吃货本货',
};
