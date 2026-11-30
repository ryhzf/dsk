/**
 * Synthetic archive data and pure filtering/sorting helpers.
 *
 * Everything here is imagined for the demo. No Reddit API is used and no real
 * subreddit or post is represented.
 */

export const SUBREDDITS = Object.freeze([
  Object.freeze({
    slug: 'muse',
    label: 'muse',
    blurb: 'AI 创作助手 Muse 的用法与灵感',
  }),
  Object.freeze({
    slug: 'grokbot',
    label: 'grokbot',
    blurb: 'Grok 机器人、对话实验与自动化',
  }),
  Object.freeze({
    slug: 'dot',
    label: 'dot',
    blurb: '常驻助手 Dot 的配置与日常',
  }),
]);

export const POSTS = Object.freeze([
  Object.freeze({
    id: 'mu-001',
    subreddit: 'muse',
    title: '第一次让 Muse 整理一周的会议记录，附完整提示词',
    createdAt: '2026-08-14T09:30:00.000Z',
    score: 412,
    upvoteRatio: 0.94,
    commentCount: 37,
  }),
  Object.freeze({
    id: 'mu-002',
    subreddit: 'muse',
    title: '"别替我发出去"：Muse 自动回复的一次踩坑',
    createdAt: '2026-09-02T18:05:00.000Z',
    score: 208,
    upvoteRatio: 0.89,
    commentCount: 51,
  }),
  Object.freeze({
    id: 'mu-003',
    subreddit: 'muse',
    title: 'Field notes: a week with Muse as my writing partner',
    createdAt: '2026-09-28T07:15:00.000Z',
    score: 156,
    upvoteRatio: 0.91,
    commentCount: 18,
  }),
  Object.freeze({
    id: 'mu-004',
    subreddit: 'muse',
    title: '教程：把 Muse 接进本地笔记库（含逗号与引号测试："A/B, C"）',
    createdAt: '2026-10-19T13:45:00.000Z',
    score: 341,
    upvoteRatio: 0.96,
    commentCount: 64,
  }),
  Object.freeze({
    id: 'mu-005',
    subreddit: 'muse',
    title: '一条关于提示词的笔记，标题里有中文、逗号和"引号"',
    createdAt: '2026-11-05T21:20:00.000Z',
    score: 97,
    upvoteRatio: 0.83,
    commentCount: 12,
  }),
  Object.freeze({
    id: 'gb-001',
    subreddit: 'grokbot',
    title: 'Grok Bot 接进群聊的第一周：哪些活它真的能接',
    createdAt: '2026-08-21T11:00:00.000Z',
    score: 689,
    upvoteRatio: 0.97,
    commentCount: 92,
  }),
  Object.freeze({
    id: 'gb-002',
    subreddit: 'grokbot',
    title: '对比实验："同一个问题，问 Grok Bot 和问同事"',
    createdAt: '2026-09-11T16:40:00.000Z',
    score: 264,
    upvoteRatio: 0.93,
    commentCount: 45,
  }),
  Object.freeze({
    id: 'gb-003',
    subreddit: 'grokbot',
    title: '编辑笔记：逗号、分号，以及机器人没听懂的半句话',
    createdAt: '2026-10-03T08:25:00.000Z',
    score: 188,
    upvoteRatio: 0.9,
    commentCount: 27,
  }),
  Object.freeze({
    id: 'gb-004',
    subreddit: 'grokbot',
    title: '讨论：你愿意把哪些日常任务交给 Grok Bot？',
    createdAt: '2026-10-27T20:10:00.000Z',
    score: 152,
    upvoteRatio: 0.88,
    commentCount: 73,
  }),
  Object.freeze({
    id: 'gb-005',
    subreddit: 'grokbot',
    title: '十一月征集：最省时间的 Grok Bot 用法',
    createdAt: '2026-11-12T06:55:00.000Z',
    score: 433,
    upvoteRatio: 0.95,
    commentCount: 58,
  }),
  Object.freeze({
    id: 'dt-001',
    subreddit: 'dot',
    title: '把 Dot 常驻在桌面一周，我记录了每次打断',
    createdAt: '2026-08-30T22:15:00.000Z',
    score: 512,
    upvoteRatio: 0.96,
    commentCount: 41,
  }),
  Object.freeze({
    id: 'dt-002',
    subreddit: 'dot',
    title: '"太安静了"：Dot 什么时候该主动提醒？',
    createdAt: '2026-09-19T23:50:00.000Z',
    score: 305,
    upvoteRatio: 0.92,
    commentCount: 66,
  }),
  Object.freeze({
    id: 'dt-003',
    subreddit: 'dot',
    title: '城市里的 Dot 使用记录：三个月，二十七次自动归档',
    createdAt: '2026-10-12T19:30:00.000Z',
    score: 227,
    upvoteRatio: 0.94,
    commentCount: 29,
  }),
  Object.freeze({
    id: 'dt-004',
    subreddit: 'dot',
    title: '整理了一份 Dot 新手清单，含快捷键、白名单和一杯热茶',
    createdAt: '2026-11-01T05:45:00.000Z',
    score: 401,
    upvoteRatio: 0.95,
    commentCount: 54,
  }),
  Object.freeze({
    id: 'dt-005',
    subreddit: 'dot',
    title: '求助：Dot 在低电量模式下响应很慢，有什么办法？',
    createdAt: '2026-11-18T14:10:00.000Z',
    score: 76,
    upvoteRatio: 0.81,
    commentCount: 22,
  }),
]);

export const DEFAULT_FILTERS = Object.freeze({
  query: '',
  from: '',
  to: '',
  sort: 'newest',
});

export const SORT_OPTIONS = Object.freeze([
  Object.freeze({ value: 'newest', label: '发布时间：最新优先' }),
  Object.freeze({ value: 'oldest', label: '发布时间：最早优先' }),
  Object.freeze({ value: 'score-desc', label: '净赞分：从高到低' }),
  Object.freeze({ value: 'score-asc', label: '净赞分：从低到高' }),
]);

export function getSubreddit(slug) {
  return SUBREDDITS.find((subreddit) => subreddit.slug === slug);
}

function normalizeQuery(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase()
    .replace(/^r\//, '');
}

function matchesQuery(post, query) {
  if (!query) return true;
  const subreddit = getSubreddit(post.subreddit);
  const haystack = [
    post.subreddit,
    post.subreddit.replaceAll('_', ' '),
    subreddit?.label ?? '',
  ]
    .join(' ')
    .toLowerCase();
  return haystack.includes(query);
}

function sortPosts(posts, sort) {
  const sorted = [...posts];
  switch (sort) {
    case 'oldest':
      return sorted.sort(
        (a, b) => a.createdAt.localeCompare(b.createdAt) || a.id.localeCompare(b.id),
      );
    case 'score-desc':
      return sorted.sort(
        (a, b) => b.score - a.score || b.createdAt.localeCompare(a.createdAt),
      );
    case 'score-asc':
      return sorted.sort(
        (a, b) => a.score - b.score || b.createdAt.localeCompare(a.createdAt),
      );
    case 'newest':
    default:
      return sorted.sort(
        (a, b) => b.createdAt.localeCompare(a.createdAt) || a.id.localeCompare(b.id),
      );
  }
}

/**
 * Filter by subreddit search and an inclusive UTC date range, then sort.
 * `from` and `to` are `YYYY-MM-DD` strings.
 */
export function filterPosts(posts, filters = {}) {
  const { query = '', from = '', to = '', sort = DEFAULT_FILTERS.sort } = filters;
  const normalizedQuery = normalizeQuery(query);
  const matched = posts.filter((post) => {
    if (!matchesQuery(post, normalizedQuery)) return false;
    const day = post.createdAt.slice(0, 10);
    if (from && day < from) return false;
    if (to && day > to) return false;
    return true;
  });
  return sortPosts(matched, sort);
}

export function countPostsBySubreddit(posts = POSTS) {
  return SUBREDDITS.map((subreddit) => ({
    ...subreddit,
    count: posts.filter((post) => post.subreddit === subreddit.slug).length,
  }));
}
