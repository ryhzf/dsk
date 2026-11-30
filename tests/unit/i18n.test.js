import test from 'node:test';
import assert from 'node:assert/strict';

import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  MESSAGES,
  normalizeLanguage,
  translate,
} from '../../src/i18n.js';
import { formatUtcTimestamp } from '../../src/format.js';

function placeholders(template) {
  return [...template.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort();
}

test('every language exposes the same keys and placeholder names', () => {
  const [base, ...others] = LANGUAGES;
  const baseKeys = Object.keys(MESSAGES[base]).sort();

  for (const language of others) {
    assert.deepEqual(
      Object.keys(MESSAGES[language]).sort(),
      baseKeys,
      `${language} key parity`,
    );
    for (const key of baseKeys) {
      assert.deepEqual(
        placeholders(MESSAGES[language][key]),
        placeholders(MESSAGES[base][key]),
        `${language} placeholders for ${key}`,
      );
    }
  }
});

test('translate interpolates the requested language', () => {
  assert.equal(translate('zh', 'wallet.topup', { amount: 10 }), '充值 10 积分');
  assert.equal(translate('en', 'wallet.topup', { amount: 10 }), 'Top up 10 credits');
  assert.equal(
    translate('en', 'status.exportSuccess', { rows: 3, price: 3, balance: 7 }),
    'Export complete: downloaded 3 CSV rows, deducted 3 credits, balance 7 credits.',
  );
});

test('translate normalizes unsupported languages and falls back for missing keys', () => {
  assert.equal(normalizeLanguage('fr'), DEFAULT_LANGUAGE);
  assert.equal(normalizeLanguage(null), DEFAULT_LANGUAGE);
  assert.equal(translate('fr', 'wallet.title'), '积分钱包');
  assert.equal(translate('en', 'not.a.real.key'), 'not.a.real.key');
  // Unknown placeholders stay visible instead of becoming "undefined".
  assert.equal(translate('en', 'wallet.topup'), 'Top up {amount} credits');
});

test('UTC timestamps follow the selected language', () => {
  const iso = '2026-11-18T14:10:00.000Z';
  const zh = formatUtcTimestamp(iso, 'zh');
  const en = formatUtcTimestamp(iso, 'en');
  assert.match(zh, /2026/);
  assert.match(zh, /UTC/);
  assert.match(en, /Nov/);
  assert.match(en, /2026/);
  assert.match(en, /UTC/);
  // The default keeps the original Chinese output.
  assert.equal(formatUtcTimestamp(iso), zh);
});
