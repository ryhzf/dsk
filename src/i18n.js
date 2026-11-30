/**
 * Tiny dependency-free UI dictionary for the demo.
 *
 * Post titles and subreddit data stay as authored (synthetic content); only
 * the interface copy changes with the selected language.
 */

export const LANGUAGES = Object.freeze(['zh', 'en']);
export const DEFAULT_LANGUAGE = 'zh';
export const LANGUAGE_STORAGE_KEY = 'reddit-archive-demo.language.v1';

export const MESSAGES = Object.freeze({
  zh: Object.freeze({
    'meta.title': 'Voice capture 自助服务 Demo',
    'meta.description':
      '使用合成数据与本地状态的 Voice capture 归档检索、积分充值与 CSV 导出演示。',

    skip: '跳到主要内容',

    'brand.eyebrow': 'LOCAL DEMO · 合成数据',
    'brand.suffix': '自助服务',
    'brand.tagline':
      '检索三个虚构 subreddit 的归档帖子，用模拟积分导出当前结果为 CSV。',

    'wallet.title': '积分钱包',
    'wallet.saved': '本地保存',
    'wallet.session': '仅本次会话',
    'wallet.saveError': '保存失败',
    'wallet.savedTitle': '余额与交易记录保存在此浏览器的 localStorage 中。',
    'wallet.sessionTitle': '浏览器禁用了 localStorage，刷新后不会保留。',
    'wallet.errorTitle': '无法写入 localStorage，刷新后可能不会保留。',
    'wallet.balanceLabel': '当前余额',
    'wallet.unit': '积分',
    'wallet.unitOne': '积分',
    'wallet.topup': '充值 {amount} 积分',
    'wallet.topupGroup': '模拟充值',
    'wallet.hint': '模拟充值，不产生真实支付。',
    'wallet.lowBalance': '余额不足 3 积分，导出前请先充值。',
    'wallet.history': '交易记录',
    'wallet.historyCount': '{count} 笔',
    'wallet.historyCountOne': '{count} 笔',
    'wallet.historyEmpty': '还没有交易记录。',

    'catalog.eyebrow': 'ARCHIVE BROWSER',
    'catalog.title': '归档浏览器',
    'catalog.metaPosts': ' 条合成帖子',
    'catalog.metaSubs': '3 个虚构 subreddit',

    'chips.label': '快速筛选 subreddit',
    'chips.all': '全部',

    'filters.label': '筛选归档帖子',
    'filters.search': '搜索 subreddit',
    'filters.searchPlaceholder': '例如 muse 或 grokbot',
    'filters.from': '开始日期（UTC）',
    'filters.to': '结束日期（UTC）',
    'filters.sort': '排序',
    'filters.clear': '清除筛选',
    'filters.dateHint': '日期范围为 UTC，包含首尾两天。',

    'sort.newest': '发布时间：最新优先',
    'sort.oldest': '发布时间：最早优先',
    'sort.score-desc': '净赞分：从高到低',
    'sort.score-asc': '净赞分：从低到高',

    'export.matches': ' 条匹配',
    'export.matchesOne': ' 条匹配',
    'export.perExport': '每次导出',
    'export.balance': '当前余额',
    'export.credits': ' 积分',
    'export.creditsOne': ' 积分',
    'export.note': '只导出当前筛选与排序下的行。空结果或余额不足时不扣积分。',
    'export.button': '导出 CSV（3 积分）',
    'export.priceNote': '每次成功导出扣除 3 积分，价格提前显示在按钮与摘要中。',

    'table.caption': '按当前筛选与排序显示的归档帖子',
    'table.subreddit': 'Subreddit',
    'table.title': '标题',
    'table.posted': '发布时间（UTC）',
    'table.score': '净赞分',
    'table.ratio': '赞成比例',
    'table.comments': '评论数',

    'empty.kicker': '0 条结果',
    'empty.title': '没有匹配的帖子',
    'empty.hint': '试试清除日期范围，或搜索另一个 subreddit。',
    'empty.clear': '清除全部筛选',

    'catalog.footnote': '所有帖子、subreddit 名称与文案均为本演示原创的合成内容。',

    'footer.brand': 'Voice capture 自助服务 Demo · 本地运行，无后端',
    'footer.note': '合成数据 · 模拟积分 · 不构成真实服务',
    'footer.disclaimer': '演示项目，与 Reddit 官方无关；不连接真实 Reddit、支付或后端。',
    'footer.offline': '无网络请求 · 状态在本机',

    'dialog.eyebrow': '模拟充值',
    'dialog.title': '确认充值 {amount} 积分？',
    'dialog.desc':
      '确认后，{amount} 积分会立即入账且只入账一次。余额与交易记录会保存在当前浏览器中。',
    'dialog.cancel': '取消',
    'dialog.confirm': '确认充值 {amount} 积分',

    'status.topupDuplicate': '这次充值已经入账，未重复扣加。',
    'status.topupSuccess': '充值成功：+{amount} 积分，当前余额 {balance} 积分。',
    'status.topupCancel': '已取消充值 {amount} 积分，余额未变化。',
    'status.exportEmpty': '没有可导出的匹配行，未扣除积分。调整筛选后再试。',
    'status.exportInsufficient':
      '余额不足：导出需要 {price} 积分，当前余额 {balance} 积分。请先在钱包充值。',
    'status.exportError': '导出未完成，未扣除积分，请重试。',
    'status.exportSuccess':
      '导出成功：已下载 {rows} 行 CSV，扣除 {price} 积分，余额 {balance} 积分。',

    'transaction.topup': '模拟充值',
    'transaction.export': '导出扣费',
    'transaction.balance': '余额 {balance} 积分',
    'transaction.topupDesc': '模拟充值 {amount} 积分',
    'transaction.exportDesc': '导出 {rows} 行 CSV',
    'transaction.exportFallback': '导出 CSV',

    'noscript': '此演示需要启用 JavaScript。',
  }),

  en: Object.freeze({
    'meta.title': 'Voice capture self-serve demo',
    'meta.description':
      'A local demo for searching Voice capture archives, topping up credits and exporting results as CSV.',

    skip: 'Skip to main content',

    'brand.eyebrow': 'LOCAL DEMO · SYNTHETIC DATA',
    'brand.suffix': 'Self-serve',
    'brand.tagline':
      'Search archived posts from three fictional subreddits and export the current results to CSV with simulated credits.',

    'wallet.title': 'Credit wallet',
    'wallet.saved': 'Saved locally',
    'wallet.session': 'This session only',
    'wallet.saveError': 'Save failed',
    'wallet.savedTitle': "Balance and transactions are saved in this browser's localStorage.",
    'wallet.sessionTitle': 'localStorage is disabled in this browser, so nothing is kept after a refresh.',
    'wallet.errorTitle': 'Could not write to localStorage, so changes may not survive a refresh.',
    'wallet.balanceLabel': 'Current balance',
    'wallet.unit': 'credits',
    'wallet.unitOne': 'credit',
    'wallet.topup': 'Top up {amount} credits',
    'wallet.topupGroup': 'Simulated top-up',
    'wallet.hint': 'Simulated top-up. No real payment.',
    'wallet.lowBalance': 'Balance is below 3 credits. Top up before exporting.',
    'wallet.history': 'Transactions',
    'wallet.historyCount': '{count} entries',
    'wallet.historyCountOne': '{count} entry',
    'wallet.historyEmpty': 'No transactions yet.',

    'catalog.eyebrow': 'ARCHIVE BROWSER',
    'catalog.title': 'Archive browser',
    'catalog.metaPosts': ' synthetic posts',
    'catalog.metaSubs': '3 fictional subreddits',

    'chips.label': 'Filter by subreddit',
    'chips.all': 'All',

    'filters.label': 'Filter archived posts',
    'filters.search': 'Search subreddit',
    'filters.searchPlaceholder': 'e.g. muse or grokbot',
    'filters.from': 'From (UTC)',
    'filters.to': 'To (UTC)',
    'filters.sort': 'Sort',
    'filters.clear': 'Clear filters',
    'filters.dateHint': 'Dates are UTC and include both endpoints.',

    'sort.newest': 'Posted: newest first',
    'sort.oldest': 'Posted: oldest first',
    'sort.score-desc': 'Score: high to low',
    'sort.score-asc': 'Score: low to high',

    'export.matches': ' matches',
    'export.matchesOne': ' match',
    'export.perExport': 'each export costs',
    'export.balance': 'balance',
    'export.credits': ' credits',
    'export.creditsOne': ' credit',
    'export.note':
      'Exports only the rows in the current filter and sort. No credits are charged for empty results or an insufficient balance.',
    'export.button': 'Export CSV (3 credits)',
    'export.priceNote':
      'Each successful export deducts 3 credits; the price is shown on the button and summary before you export.',

    'table.caption': 'Archived posts shown under the current filter and sort',
    'table.subreddit': 'Subreddit',
    'table.title': 'Title',
    'table.posted': 'Posted (UTC)',
    'table.score': 'Score',
    'table.ratio': 'Upvote ratio',
    'table.comments': 'Comments',

    'empty.kicker': '0 results',
    'empty.title': 'No matching posts',
    'empty.hint': 'Try clearing the date range or searching another subreddit.',
    'empty.clear': 'Clear all filters',

    'catalog.footnote':
      'All posts, subreddit names and copy are original synthetic content for this demo.',

    'footer.brand': 'Voice capture self-serve demo · runs locally, no backend',
    'footer.note': 'Synthetic data · simulated credits · not a real service',
    'footer.disclaimer':
      'Demo project, not affiliated with Reddit; no real Reddit, payment or backend is connected.',
    'footer.offline': 'No network requests · state stays in this browser',

    'dialog.eyebrow': 'Simulated top-up',
    'dialog.title': 'Top up {amount} credits?',
    'dialog.desc':
      'On confirmation, {amount} credits are added exactly once. The balance and transactions are saved in this browser.',
    'dialog.cancel': 'Cancel',
    'dialog.confirm': 'Top up {amount} credits',

    'status.topupDuplicate': 'This top-up was already applied; nothing was added again.',
    'status.topupSuccess': 'Top-up complete: +{amount} credits, balance {balance} credits.',
    'status.topupCancel': 'Cancelled the {amount}-credit top-up; the balance is unchanged.',
    'status.exportEmpty':
      'No matching rows to export; no credits were charged. Adjust the filters and try again.',
    'status.exportInsufficient':
      'Not enough credits: an export costs {price} credits and the balance is {balance}. Top up first.',
    'status.exportError': 'The export did not complete and no credits were charged. Please try again.',
    'status.exportSuccess':
      'Export complete: downloaded {rows} CSV rows, deducted {price} credits, balance {balance} credits.',

    'transaction.topup': 'Simulated top-up',
    'transaction.export': 'Export charge',
    'transaction.balance': 'Balance {balance} credits',
    'transaction.topupDesc': 'Simulated top-up of {amount} credits',
    'transaction.exportDesc': 'Exported {rows} CSV rows',
    'transaction.exportFallback': 'CSV export',

    'noscript': 'This demo needs JavaScript enabled.',
  }),
});

export function normalizeLanguage(value) {
  return LANGUAGES.includes(value) ? value : DEFAULT_LANGUAGE;
}

/**
 * Look up a message and interpolate `{name}` placeholders.
 *
 * Missing keys fall back to the default language and finally to the key
 * itself, so a typo in a `data-i18n` attribute cannot blank the UI.
 */
export function translate(language, key, params = {}) {
  const normalized = normalizeLanguage(language);
  const template =
    MESSAGES[normalized][key] ?? MESSAGES[DEFAULT_LANGUAGE][key] ?? key;
  return template.replace(/\{(\w+)\}/g, (match, name) =>
    Object.hasOwn(params, name) ? String(params[name]) : match,
  );
}

const ATTRIBUTE_BINDINGS = Object.freeze([
  ['data-i18n', 'text'],
  ['data-i18n-placeholder', 'placeholder'],
  ['data-i18n-aria-label', 'aria-label'],
  ['data-i18n-title', 'title'],
]);

/**
 * Apply the dictionary to every marked element under `root` and sync the
 * document title, description and `lang` attribute.
 */
export function applyDocumentTranslations(root, language) {
  const normalized = normalizeLanguage(language);
  const document = root.ownerDocument ?? root;

  for (const [attribute, target] of ATTRIBUTE_BINDINGS) {
    for (const element of root.querySelectorAll(`[${attribute}]`)) {
      const value = translate(normalized, element.getAttribute(attribute));
      if (target === 'text') {
        element.textContent = value;
      } else {
        element.setAttribute(target, value);
      }
    }
  }

  document.documentElement.lang = normalized === 'en' ? 'en' : 'zh-CN';
  document.title = translate(normalized, 'meta.title');
  const description = document.querySelector('meta[name="description"]');
  if (description) {
    description.setAttribute('content', translate(normalized, 'meta.description'));
  }
}
