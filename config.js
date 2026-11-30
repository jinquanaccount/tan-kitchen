// ========================================================
// 谭大厨的私家厨房 — 配置文件
// ========================================================
window.KITCHEN_CONFIG = {
  // 厨房名称与副标题
  KITCHEN_NAME: '谭大厨的私家厨房',
  KITCHEN_SUBTITLE: '私房菜单 · 今日想吃什么',

  // Supabase 云端配置
  SUPABASE_URL: 'https://ymycbrabinsabkknjxpd.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_sfLh9eNL9nKpTdfl0Fiyzw_w9yrRrVP',

  // 【大厨口令】输入此口令后才能解锁：传菜、编辑/删除菜谱、标记已上菜
  // 建议改成你们专属的口令（对象手机输一次就会记住，不会反复弹）
  CHEF_PASSCODE: '8888',

  // 【可选】全站访问暗号：留空表示所有人打开即可点菜；填值则需先输暗号才能进店
  PASSCODE: '',

  // 菜品分类
  CATEGORIES: ['招牌硬菜', '家常小炒', '暖心靓汤', '主食小吃', '甜品饮品'],

  // 点菜时的默认点单人称呼
  DEFAULT_ORDERER: '食客',
};
