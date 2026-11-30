/** Presentation-only helpers. All times are displayed in UTC for determinism. */

const DATE_FORMATTERS = Object.freeze({
  zh: new Intl.DateTimeFormat('zh-CN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'UTC',
  }),
  en: new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'UTC',
  }),
});

const NUMBER_FORMATTER = new Intl.NumberFormat('zh-CN');

export function formatUtcTimestamp(isoString, language = 'zh') {
  const formatter = DATE_FORMATTERS[language] ?? DATE_FORMATTERS.zh;
  return `${formatter.format(new Date(isoString))} UTC`;
}

export function formatScore(score) {
  return NUMBER_FORMATTER.format(score);
}

export function formatRatio(ratio) {
  return `${Math.round(ratio * 100)}%`;
}
