import { avatar, icon, mark, money, nameOf, type Person } from '../blocks/kit.ts';
import { browser, titlebar, tool } from './chrome.ts';

/**
 * Harbor's desktop app: the overview of a small business's money. A sidebar that folds away (the title bar's button,
 * Cmd B, or a drag past its edge), four figures, revenue by week, what just happened and the latest invoices. Every
 * row in the sidebar starts on one inset line, its footer included, and the type is the desktop's 13 and 11.
 */

const WEEKS = [42, 51, 47, 58, 63, 55, 68, 72, 66, 79, 84, 91];
const FIGURES: readonly (readonly [string, string, string, 'up' | 'down', string])[] = [
  ['Revenue', '$48,210', '12%', 'up', 'M0 30 L12 26 L25 28 L37 20 L50 22 L62 14 L75 16 L87 9 L100 6'],
  ['Customers', '1,284', '4%', 'up', 'M0 24 L12 25 L25 21 L37 22 L50 18 L62 19 L75 14 L87 13 L100 10'],
  ['Open invoices', '36', '8%', 'up', 'M0 20 L12 22 L25 18 L37 24 L50 19 L62 21 L75 16 L87 18 L100 12'],
  ['Churn', '2.4%', '0.3%', 'down', 'M0 8 L12 10 L25 9 L37 14 L50 13 L62 18 L75 17 L87 22 L100 25'],
];
const ACTIVITY: readonly (readonly [Person, string, string])[] = [
  ['mira', 'paid invoice 2041', '2m'],
  ['jon', 'disputed invoice 2039', '18m'],
  ['dev', 'joined the Growth team', '1h'],
  ['lena', 'sent invoice 2044', '3h'],
];
const INVOICES: readonly (readonly [Person, string, string, string, number])[] = [
  ['asha', 'success', 'Paid', 'Nov 28', 1240],
  ['mira', 'warning', 'Due soon', 'Dec 4', 860.5],
  ['jon', 'danger', 'Overdue', 'Nov 21', 3100],
  ['dev', 'neutral', 'Draft', 'Dec 9', 95],
  ['lena', 'success', 'Paid', 'Nov 30', 2280],
];

const figure = ([label, value, change, trend, line]: (typeof FIGURES)[number]): string => `
        <div class="cz-stat hb-figure">
          <span class="cz-stat-label">${label}</span>
          <div class="cz-stat-row"><span class="cz-stat-value">${value}</span><span class="cz-badge cz-stat-delta" data-tone="success"${trend === 'down' ? ' data-trend="down"' : ''}>${icon('i-arrow-up')}<span class="cz-sr">${trend === 'down' ? 'Down' : 'Up'} </span>${change}</span></div>
          <svg class="cz-spark" viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true"><path class="cz-spark-area" d="${line} L100 36 L0 36 Z"/><path class="cz-spark-line" pathLength="1" d="${line}"/></svg>
        </div>`;

const item = (name: string, label: string, extra = '', count = ''): string =>
  `<a class="cz-sidebar-item" href="#${label.toLowerCase()}"${extra}>${icon(name)}<span>${label}</span>${count ? `<span class="cz-sidebar-count">${count}</span>` : ''}</a>`;

/** Harbor's window: a desktop app, or a web app in a browser. */
export const dashboardApp = (id = 'harbor', frame: 'desktop' | 'browser' = 'desktop'): string => {
  const top = titlebar({
    start: tool('i-sidebar', 'Toggle the sidebar ⌘B', ` data-cz-pane-toggle="${id}-side"`),
    title: 'Overview',
    end: `<button type="button" class="cz-button hb-search" data-variant="soft" data-size="sm">${icon('i-search')}<span>Search Harbor</span><span class="cz-menu-hint">⌘K</span></button><button type="button" class="cz-button" data-size="sm">${icon('i-plus')}<span>New invoice</span></button>`,
  });
  const sidebar = `<div class="cz-split app-body" data-persist="${id}-panes">
    <section class="cz-pane" id="${id}-side" data-size="232" data-min="200" data-max="320" data-collapsible aria-label="Harbor">
      <nav class="cz-sidebar hb-side" aria-label="Harbor">
        <div class="cz-sidebar-head hb-workspace">${mark('hb-mark')}<span class="cz-sidebar-title">Harbor</span>${icon('i-chevron', 'hb-faint')}</div>
        <div class="cz-sidebar-body">
          ${item('i-home', 'Overview', ' aria-current="page"')}
          ${item('i-columns', 'Revenue')}
          ${item('i-users', 'Customers', '', '128')}
          ${item('i-file', 'Invoices', '', '36')}
          ${item('i-folder', 'Projects')}
        </div>
        <details class="cz-sidebar-section" open>
          <summary class="cz-sidebar-heading">Teams</summary>
          <div class="cz-sidebar-body">
            <a class="cz-sidebar-item" href="#design"><span class="cz-avatar" data-size="xs" data-tone="info">D</span><span>Design</span></a>
            <a class="cz-sidebar-item" href="#growth"><span class="cz-avatar" data-size="xs" data-tone="success">G</span><span>Growth</span></a>
            <a class="cz-sidebar-item" href="#finance"><span class="cz-avatar" data-size="xs" data-tone="warning">F</span><span>Finance</span></a>
          </div>
        </details>
        <div class="cz-sidebar-foot">
          <div class="hb-seats">
            <div class="hb-seats-row"><span>Seats</span><span class="hb-faint">8 of 10</span></div>
            <div class="cz-progress" role="progressbar" aria-label="Seats used" aria-valuemin="0" aria-valuemax="10" aria-valuenow="8" style="--cz-value: 0.8"><i></i></div>
          </div>
          <a class="cz-sidebar-item hb-me" href="#me">${avatar('asha', 'xs')}<span>${nameOf('asha')}</span><span class="cz-sidebar-count">Owner</span></a>
        </div>
      </nav>
    </section>
    <hr class="cz-split-handle" aria-label="Resize the sidebar">
    `;
  const overview = `<section class="cz-pane hb-main" aria-label="Overview">
      <header class="hb-head">
        <h2 class="hb-title">Overview</h2>
        <div class="cz-segmented" role="radiogroup" aria-label="Period">
          <label><input type="radio" name="${id}-period" value="week" checked><span>Week</span></label>
          <label><input type="radio" name="${id}-period" value="month"><span>Month</span></label>
          <label><input type="radio" name="${id}-period" value="year"><span>Year</span></label>
        </div>
      </header>
      <div class="hb-figures">${FIGURES.map(figure).join('')}
      </div>
      <div class="hb-grid">
        <section class="hb-card hb-chart">
          <header class="hb-card-head"><span>Revenue by week</span><span class="hb-faint">$48,210 this week</span></header>
          <div class="hb-bars">${WEEKS.map((v, i) => `<span class="hb-bar" style="--v: ${v}"${i === WEEKS.length - 1 ? ' data-current' : ''}></span>`).join('')}</div>
        </section>
        <section class="hb-card hb-activity">
          <header class="hb-card-head"><span>Recent activity</span><span class="hb-faint">Today</span></header>
          <ul class="hb-feed">
            ${ACTIVITY.map(([who, what, when]) => `<li>${avatar(who, 'xs')}<span class="hb-feed-text"><span>${nameOf(who)}</span> <span class="hb-faint">${what}</span></span><span class="hb-faint">${when}</span></li>`).join('\n            ')}
          </ul>
        </section>
        <section class="hb-card hb-table">
          <header class="hb-card-head"><span>Latest invoices</span><span class="hb-faint">5 invoices</span></header>
          <table class="cz-table">
            <thead><tr><th>Customer</th><th>Status</th><th>Due</th><th data-num>Amount</th></tr></thead>
            <tbody>
              ${INVOICES.map(([who, tone, status, due, amount]) => `<tr><td><span class="hb-person">${avatar(who, 'xs')}${nameOf(who)}</span></td><td><span class="cz-badge" data-tone="${tone}">${status}</span></td><td class="hb-faint">${due}</td><td data-num>${money(amount)}</td></tr>`).join('\n              ')}
            </tbody>
          </table>
        </section>
      </div>
    </section>`;
  const panes = frame === 'browser' ? overview : `${sidebar}${overview}</div>`;
  return `
<div class="app app-harbor${frame === 'browser' ? ' app-browser' : ''}" data-app="harbor" id="${id}">
  ${frame === 'browser' ? browser('harbor.app/overview', panes) : `${top}\n  ${panes}`}
</div>`;
};

/** Plays Harbor: Cmd B folds the sidebar while the window has focus. */
export function wireDashboard(root: HTMLElement): void {
  document.addEventListener('keydown', (event) => {
    if (
      !(event.metaKey || event.ctrlKey) ||
      event.key.toLowerCase() !== 'b' ||
      !root.contains(document.activeElement)
    ) {
      return;
    }
    event.preventDefault();
    document.dispatchEvent(new CustomEvent('cz:pane', { detail: { id: `${root.id}-side` } }));
  });
}
