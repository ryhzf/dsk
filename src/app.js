import {
  DEFAULT_FILTERS,
  POSTS,
  SORT_OPTIONS,
  SUBREDDITS,
  countPostsBySubreddit,
  filterPosts,
  getSubreddit,
} from './catalog.js';
import { createWallet, EXPORT_PRICE } from './wallet.js';
import { createBrowserStorage } from './storage.js';
import { exportSelection } from './export.js';
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  applyDocumentTranslations,
  normalizeLanguage,
  translate,
} from './i18n.js';
import {
  formatRatio,
  formatScore,
  formatUtcTimestamp,
} from './format.js';

const { storage, persistent } = createBrowserStorage();
const wallet = createWallet({ storage });

const elements = {
  languageButtons: [...document.querySelectorAll('[data-language]')],
  balanceValue: document.querySelector('#balance-value'),
  walletUnit: document.querySelector('#wallet-unit'),
  lowBalance: document.querySelector('#low-balance'),
  walletStatus: document.querySelector('#wallet-status'),
  storageBadge: document.querySelector('#storage-badge'),
  transactionList: document.querySelector('#transaction-list'),
  transactionCount: document.querySelector('#transaction-count'),
  historyEmpty: document.querySelector('#history-empty'),
  topupButtons: [...document.querySelectorAll('[data-topup]')],
  topupDialog: document.querySelector('#topup-dialog'),
  topupTitle: document.querySelector('#topup-title'),
  topupDesc: document.querySelector('#topup-desc'),
  topupConfirm: document.querySelector('#topup-confirm'),
  chips: document.querySelector('#subreddit-chips'),
  search: document.querySelector('#search'),
  fromDate: document.querySelector('#from-date'),
  toDate: document.querySelector('#to-date'),
  sort: document.querySelector('#sort'),
  clearFilters: document.querySelector('#clear-filters'),
  matchCount: document.querySelector('#match-count'),
  matchLabel: document.querySelector('#match-label'),
  exportBalance: document.querySelector('#export-balance'),
  exportBalanceUnit: document.querySelector('#export-balance-unit'),
  exportButton: document.querySelector('#export-button'),
  exportStatus: document.querySelector('#export-status'),
  postsBody: document.querySelector('#posts-body'),
  tableWrap: document.querySelector('.table-wrap'),
  emptyState: document.querySelector('#empty-state'),
  emptyClear: document.querySelector('#empty-clear'),
};

let filters = { ...DEFAULT_FILTERS };
let pendingTopUpAmount = null;
let exportLocked = false;
let language = readStoredLanguage();

function t(key, params) {
  return translate(language, key, params);
}

function readStoredLanguage() {
  try {
    return normalizeLanguage(storage.getItem(LANGUAGE_STORAGE_KEY));
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

function persistLanguage() {
  try {
    storage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // The choice only affects display; a storage failure must not break the page.
  }
}

function createId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `req-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function clearStatus(statusElement) {
  statusElement.hidden = true;
  statusElement.textContent = '';
}

function setStatus(statusElement, kind, message) {
  statusElement.className = `status status--${kind}`;
  statusElement.textContent = message;
  statusElement.hidden = false;
}

function visiblePosts() {
  return filterPosts(POSTS, filters);
}

function syncFiltersFromControls() {
  filters = {
    query: elements.search.value,
    from: elements.fromDate.value,
    to: elements.toDate.value,
    sort: elements.sort.value,
  };
}

function currentSubredditSlug() {
  const query = filters.query.trim().toLowerCase().replace(/^r\//, '');
  if (!query) return '';
  const matches = SUBREDDITS.filter((subreddit) =>
    [subreddit.slug, subreddit.slug.replaceAll('_', ' '), subreddit.label].some(
      (text) => text.toLowerCase().includes(query),
    ),
  );
  // Highlight a chip only when the query unambiguously points at one
  // subreddit; a broad/partial query leaves every specific chip unpressed.
  return matches.length === 1 ? matches[0].slug : null;
}

function updateExportMeta(rowCount) {
  elements.matchCount.textContent = String(rowCount);
  elements.matchLabel.textContent = t(
    rowCount === 1 ? 'export.matchesOne' : 'export.matches',
  );
  elements.exportBalance.textContent = String(wallet.getState().balance);
}

function transactionDescription(transaction) {
  if (language !== 'en') return transaction.description;
  if (transaction.type === 'topup') {
    return t('transaction.topupDesc', { amount: transaction.amount });
  }
  const rows = /(\d+)\s*行/.exec(transaction.description)?.[1];
  return rows
    ? t('transaction.exportDesc', { rows })
    : t('transaction.exportFallback');
}

function makeTransactionItem(transaction) {
  const item = document.createElement('li');
  item.className = `transaction transaction--${transaction.type}`;

  const main = document.createElement('span');
  main.className = 'transaction-main';
  main.textContent =
    transaction.type === 'topup' ? t('transaction.topup') : t('transaction.export');

  const amount = document.createElement('span');
  amount.className = 'transaction-amount';
  amount.textContent = `${transaction.amount > 0 ? '+' : ''}${transaction.amount}`;

  const meta = document.createElement('span');
  meta.className = 'transaction-meta';
  meta.textContent = formatUtcTimestamp(transaction.at, language);

  const balance = document.createElement('span');
  balance.className = 'transaction-balance';
  balance.textContent = `${t('transaction.balance', {
    balance: transaction.balanceAfter,
  })} · ${transactionDescription(transaction)}`;

  item.append(main, amount, meta, balance);
  return item;
}

function renderWallet() {
  const { balance, transactions } = wallet.getState();
  elements.balanceValue.textContent = String(balance);
  elements.walletUnit.textContent = t(balance === 1 ? 'wallet.unitOne' : 'wallet.unit');
  elements.exportBalance.textContent = String(balance);
  elements.exportBalanceUnit.textContent = t(
    balance === 1 ? 'export.creditsOne' : 'export.credits',
  );
  elements.lowBalance.hidden = balance >= EXPORT_PRICE;

  if (!persistent) {
    elements.storageBadge.textContent = t('wallet.session');
    elements.storageBadge.title = t('wallet.sessionTitle');
  } else if (wallet.getPersistenceError()) {
    elements.storageBadge.textContent = t('wallet.saveError');
    elements.storageBadge.title = t('wallet.errorTitle');
  } else {
    elements.storageBadge.textContent = t('wallet.saved');
    elements.storageBadge.title = t('wallet.savedTitle');
  }

  elements.transactionCount.textContent = t(
    transactions.length === 1 ? 'wallet.historyCountOne' : 'wallet.historyCount',
    { count: transactions.length },
  );
  elements.transactionList.replaceChildren(
    ...transactions.slice().reverse().map(makeTransactionItem),
  );
  elements.transactionList.hidden = transactions.length === 0;
  elements.historyEmpty.hidden = transactions.length > 0;
}

function buildRow(post) {
  const subreddit = getSubreddit(post.subreddit);
  const row = document.createElement('tr');
  row.dataset.postId = post.id;

  const subredditCell = document.createElement('td');
  subredditCell.className = 'cell-subreddit';
  subredditCell.dataset.label = t('table.subreddit');
  const slug = document.createElement('span');
  slug.className = 'subreddit-slug';
  slug.textContent = `r/${post.subreddit}`;
  const label = document.createElement('span');
  label.className = 'subreddit-label';
  label.textContent = subreddit?.label ?? '';
  subredditCell.append(slug, label);

  const titleCell = document.createElement('td');
  titleCell.className = 'cell-title';
  titleCell.dataset.label = t('table.title');
  const title = document.createElement('span');
  title.className = 'post-title';
  title.textContent = post.title;
  titleCell.append(title);

  const timeCell = document.createElement('td');
  timeCell.className = 'cell-time';
  timeCell.dataset.label = t('table.posted');
  const time = document.createElement('time');
  time.dateTime = post.createdAt;
  time.textContent = formatUtcTimestamp(post.createdAt, language);
  timeCell.append(time);

  const scoreCell = document.createElement('td');
  scoreCell.className = 'cell-number cell-score align-right';
  scoreCell.dataset.label = t('table.score');
  scoreCell.textContent = formatScore(post.score);

  const ratioCell = document.createElement('td');
  ratioCell.className = 'cell-number align-right';
  ratioCell.dataset.label = t('table.ratio');
  ratioCell.textContent = formatRatio(post.upvoteRatio);
  ratioCell.title = `upvote_ratio ${post.upvoteRatio}`;

  const commentCell = document.createElement('td');
  commentCell.className = 'cell-number align-right';
  commentCell.dataset.label = t('table.comments');
  commentCell.textContent = formatScore(post.commentCount);

  row.append(subredditCell, titleCell, timeCell, scoreCell, ratioCell, commentCell);
  return row;
}

function renderCatalog() {
  const rows = visiblePosts();
  elements.postsBody.replaceChildren(...rows.map(buildRow));
  elements.matchCount.textContent = String(rows.length);
  elements.matchLabel.textContent = t(
    rows.length === 1 ? 'export.matchesOne' : 'export.matches',
  );
  elements.tableWrap.hidden = rows.length === 0;
  elements.emptyState.hidden = rows.length > 0;
  elements.exportBalance.textContent = String(wallet.getState().balance);
}

function renderChips() {
  const activeSlug = currentSubredditSlug();
  const counts = countPostsBySubreddit(POSTS);
  const chips = [
    {
      slug: '',
      label: t('chips.all'),
      count: POSTS.length,
    },
    ...counts.map((subreddit) => ({
      slug: subreddit.slug,
      label: subreddit.label,
      count: subreddit.count,
    })),
  ];

  elements.chips.replaceChildren(
    ...chips.map((chip) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'chip';
      button.dataset.subreddit = chip.slug;
      button.setAttribute('aria-pressed', String(activeSlug === chip.slug));
      if (chip.slug) button.title = `r/${chip.slug}`;

      const label = document.createElement('span');
      label.textContent = chip.label;
      const count = document.createElement('span');
      count.className = 'chip-count';
      count.textContent = String(chip.count);
      button.append(label, count);
      return button;
    }),
  );
}

function render() {
  renderWallet();
  renderCatalog();
  renderChips();
}

function applyFilterChange() {
  syncFiltersFromControls();
  renderCatalog();
  renderChips();
  clearStatus(elements.exportStatus);
}

function resetFilters() {
  elements.search.value = '';
  elements.fromDate.value = '';
  elements.toDate.value = '';
  elements.sort.value = DEFAULT_FILTERS.sort;
  filters = { ...DEFAULT_FILTERS };
  renderCatalog();
  renderChips();
  clearStatus(elements.exportStatus);
  elements.search.focus();
}

function renderTopUpDialog() {
  if (pendingTopUpAmount === null) return;
  elements.topupTitle.textContent = t('dialog.title', { amount: pendingTopUpAmount });
  elements.topupDesc.textContent = t('dialog.desc', { amount: pendingTopUpAmount });
  elements.topupConfirm.textContent = t('dialog.confirm', {
    amount: pendingTopUpAmount,
  });
}

function updateTopUpButtons() {
  for (const button of elements.topupButtons) {
    button.textContent = t('wallet.topup', { amount: button.dataset.topup });
  }
}

for (const button of elements.topupButtons) {
  button.addEventListener('click', () => {
    const amount = Number(button.dataset.topup);
    pendingTopUpAmount = amount;
    renderTopUpDialog();
    elements.topupDialog.returnValue = '';
    clearStatus(elements.exportStatus);
    elements.topupDialog.showModal();
  });
}

elements.topupDialog.addEventListener('close', () => {
  const amount = pendingTopUpAmount;
  pendingTopUpAmount = null;
  if (amount === null) return;

  if (elements.topupDialog.returnValue === 'confirm') {
    const result = wallet.topUp(amount, createId());
    if (result.duplicate) {
      setStatus(elements.walletStatus, 'info', t('status.topupDuplicate'));
    } else {
      setStatus(
        elements.walletStatus,
        'success',
        t('status.topupSuccess', { amount, balance: result.balance }),
      );
    }
    renderWallet();
  } else {
    setStatus(
      elements.walletStatus,
      'info',
      t('status.topupCancel', { amount }),
    );
    renderWallet();
  }
});

// Clicking outside the dialog content dismisses it as a cancel.
elements.topupDialog.addEventListener('click', (event) => {
  if (event.target === elements.topupDialog) {
    elements.topupDialog.close('cancel');
  }
});

elements.search.addEventListener('input', applyFilterChange);
elements.fromDate.addEventListener('change', applyFilterChange);
elements.toDate.addEventListener('change', applyFilterChange);
elements.sort.addEventListener('change', applyFilterChange);
elements.clearFilters.addEventListener('click', resetFilters);
elements.emptyClear.addEventListener('click', resetFilters);

elements.chips.addEventListener('click', (event) => {
  const chip = event.target.closest('[data-subreddit]');
  if (!chip) return;
  elements.search.value = chip.dataset.subreddit;
  applyFilterChange();
  elements.search.focus();
});

function downloadCsv(csv, filename) {
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.hidden = true;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

elements.exportButton.addEventListener('click', () => {
  if (exportLocked) return;
  clearStatus(elements.walletStatus);

  const rows = visiblePosts();
  const result = exportSelection({
    rows,
    wallet,
    requestId: createId(),
    now: new Date(),
  });

  if (!result.ok) {
    if (result.reason === 'empty') {
      setStatus(elements.exportStatus, 'warning', t('status.exportEmpty'));
    } else if (result.reason === 'insufficient_balance') {
      setStatus(
        elements.exportStatus,
        'warning',
        t('status.exportInsufficient', {
          price: EXPORT_PRICE,
          balance: result.balance,
        }),
      );
    } else {
      setStatus(elements.exportStatus, 'warning', t('status.exportError'));
    }
    return;
  }

  downloadCsv(result.csv, result.filename);
  setStatus(
    elements.exportStatus,
    'success',
    t('status.exportSuccess', {
      rows: result.rowCount,
      price: EXPORT_PRICE,
      balance: result.balance,
    }),
  );
  renderWallet();
  updateExportMeta(result.rowCount);

  exportLocked = true;
  elements.exportButton.disabled = true;
  window.setTimeout(() => {
    exportLocked = false;
    elements.exportButton.disabled = false;
  }, 500);
});

// Make the filter form's Enter key apply the current controls instead of
// reloading the page. Changes already apply live, so this is just a safety net.
document.querySelector('#filters').addEventListener('submit', (event) => {
  event.preventDefault();
  applyFilterChange();
});

// Keep the sort select options in sync with the data module's values and the
// active interface language.
function renderSortOptions() {
  const selected = elements.sort.value || filters.sort;
  elements.sort.replaceChildren(
    ...SORT_OPTIONS.map((option) => {
      const element = document.createElement('option');
      element.value = option.value;
      element.textContent = t(`sort.${option.value}`);
      return element;
    }),
  );
  elements.sort.value = selected;
}

function syncLanguageButtons() {
  for (const button of elements.languageButtons) {
    button.setAttribute(
      'aria-pressed',
      String(button.dataset.language === language),
    );
  }
}

function applyLanguage(nextLanguage, { persist = true } = {}) {
  language = normalizeLanguage(nextLanguage);
  if (persist) persistLanguage();

  applyDocumentTranslations(document, language);
  syncLanguageButtons();
  updateTopUpButtons();
  renderTopUpDialog();
  renderSortOptions();
  render();

  // Status messages are one-shot; clear them instead of leaving an old-language
  // message behind after the switch.
  clearStatus(elements.walletStatus);
  clearStatus(elements.exportStatus);
}

for (const button of elements.languageButtons) {
  button.addEventListener('click', () => {
    if (button.dataset.language === language) return;
    applyLanguage(button.dataset.language);
  });
}

renderSortOptions();
syncFiltersFromControls();
elements.sort.value = filters.sort;
applyLanguage(language, { persist: false });
