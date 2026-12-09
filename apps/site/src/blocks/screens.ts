import { avatar, icon, mark, money, nameOf, type Person } from './kit.ts';

const BOX =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="cz-tick" d="M5 12.5l4.5 4.5L19 7.5"/><path class="cz-dash" d="M6 12h12"/></svg>';
const TICK =
  '<svg class="cz-chip-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

/** Sign in, the step after the email: the code, checked as it is typed. */
export const signIn = `
<div class="auth">
  <header class="auth-top">
    <span class="cz-button" data-variant="ghost" data-tone="neutral" data-icon aria-label="Back">${icon('i-chevron-left')}</span>
    <span class="auth-brand">${mark()}Harbor</span>
  </header>
  <div class="auth-body">
    <div class="blk-lines">
      <p class="blk-title">Check your email</p>
      <p class="blk-soft">Enter the six digits we sent to asha@harbor.co. The code works for ten minutes.</p>
    </div>
    <div class="cz-code auth-code" data-loop="code">
      <input inputmode="numeric" autocomplete="one-time-code" aria-label="Code">
      ${'<span class="cz-code-cell"></span>'.repeat(6)}
    </div>
    <div class="auth-actions">
      <span class="cz-button" data-variant="solid" data-size="lg">Verify and sign in</span>
      <span class="cz-button" data-variant="soft" data-tone="neutral" data-size="lg">Use a passkey instead</span>
    </div>
    <p class="blk-soft auth-again">No code yet? <span class="cz-link">Send another</span> <span class="blk-faint">in 0:24</span></p>
  </div>
  <p class="auth-fine">By signing in you agree to Harbor's terms and privacy policy.</p>
</div>`;

const PLANS: readonly (readonly [string, string, number, number, readonly string[], string, boolean])[] = [
  [
    'Starter',
    'For one person and a side project.',
    0,
    0,
    ['Every component', 'Three projects', 'Light and dark themes', 'Help from the community'],
    'Start free',
    false,
  ],
  [
    'Team',
    'For teams that ship every week.',
    12,
    10,
    [
      'Everything in Starter',
      'Unlimited projects',
      'Shared themes and tokens',
      'Roles for every project',
      'Help within a day',
    ],
    'Start a trial',
    true,
  ],
  [
    'Business',
    'For companies with many teams.',
    32,
    26,
    ['Everything in Team', 'Single sign-on', 'An audit log', 'Contracts and invoicing', 'A named contact'],
    'Talk to us',
    false,
  ],
];

/** Pricing: three plans, yearly saving two months, the middle one first among equals. */
export const pricing = `
<div class="plans" data-loop="pricing">
  <header class="plans-head">
    <div class="blk-lines">
      <p class="blk-title">Plans for every team</p>
      <p class="blk-soft">Every plan has every component. Pay for the seats you use.</p>
    </div>
    <div class="plans-billing">
      <span class="cz-badge" data-tone="success">2 months free</span>
      <div class="cz-segmented" role="radiogroup" aria-label="Billing">
        <label><input type="radio" name="b-billing" value="monthly" checked>Monthly</label>
        <label><input type="radio" name="b-billing" value="yearly">Yearly</label>
      </div>
    </div>
  </header>
  <div class="plans-grid">
    ${PLANS.map(
      ([name, line, monthly, yearly, rows, action, featured]) => `<div class="plan"${featured ? ' data-featured' : ''}>
      <div class="plan-top"><span class="blk-title">${name}</span>${featured ? '<span class="cz-badge plan-badge">Most popular</span>' : ''}</div>
      <p class="blk-soft">${line}</p>
      <p class="plan-price"><span class="cz-stat-value" data-monthly="${monthly}" data-yearly="${yearly}">$${monthly}</span><span class="blk-soft">a seat, each month</span></p>
      <span class="cz-button plan-action"${featured ? ' data-featured-action' : ' data-variant="soft" data-tone="neutral"'}>${action}</span>
      <ul class="plan-rows">${rows.map((row) => `<li>${row}</li>`).join('')}</ul>
    </div>`,
    ).join('\n    ')}
  </div>
</div>`;

/** An assistant: a summary it made, what you said, and what to ask next. */
export const assistant = `
<div class="ai">
  <header class="ai-top">
    <span class="cz-avatar" data-tone="neutral" role="img" aria-label="Pebble">P</span>
    <span class="blk-lines"><span class="blk-strong">Pebble</span><span class="blk-faint">Assistant in Harbor</span></span>
    <span class="cz-button" data-variant="ghost" data-tone="neutral">${icon('i-plus')}New chat</span>
  </header>
  <div class="cz-chat ai-log" data-loop="chat">
    <div class="cz-message" data-from="them">Morning, Asha. March is ready to bill.</div>
    <div class="ai-card">
      <p class="blk-strong">March invoices</p>
      <div class="ai-rows">
        <span class="blk-soft">Ready to send</span><span>14</span>
        <span class="blk-soft">Missing a rate</span><span>2</span>
        <span class="blk-soft">Total</span><span>${money(18240)}</span>
      </div>
      <div class="ai-actions"><span class="cz-button" data-variant="soft" data-tone="neutral" data-size="sm">Review</span><span class="cz-button" data-variant="solid" data-size="sm">Send all</span></div>
    </div>
    <div class="cz-message" data-from="me">Send them. Use February's rate for the two.</div>
  </div>
  <div class="ai-suggest">
    <button type="button" class="cz-chip" aria-pressed="false">Show overdue</button>
    <button type="button" class="cz-chip" aria-pressed="false">Draft a reminder</button>
    <button type="button" class="cz-chip" aria-pressed="false">Sum up this week</button>
  </div>
  <div class="cz-composer"><textarea rows="1" placeholder="Ask Pebble anything" aria-label="Message"></textarea><span class="cz-button" data-variant="solid" data-icon aria-label="Send">${icon('i-arrow-up')}</span></div>
</div>`;

const MAIL: readonly (readonly [Person, string, string, string, number, boolean])[] = [
  ['mira', '9:41', 'Invoice 2041 is paid', 'Thanks for the quick turnaround on the March work.', 2, false],
  ['jon', '9:12', 'Can we move the review?', 'Friday works better for the whole team, if you can.', 1, true],
  ['dev', '8:30', 'New brand colours', 'Here are the three we liked, with the dark versions.', 0, true],
  ['lena', 'Mon', 'Notes from the review', 'Two small changes to the pricing page, then ship.', 0, false],
  ['kai', 'Mon', 'Launch post, second draft', 'Shorter, and the screenshots are in.', 3, false],
  ['noor', 'Sun', 'Seats for the new hires', 'We need two more from the first of the month.', 0, false],
];

/** A phone: the inbox, with a filter, a list that reads at a glance, and the tab bar. */
export const inbox = `
<div class="mail" data-loop="inbox" data-filter="all">
  <header class="mail-top">
    <span class="blk-title">Inbox</span>
    <span class="mail-actions">
      <span class="cz-button" data-variant="ghost" data-tone="neutral" data-icon aria-label="Search">${icon('i-search')}</span>
      <span class="cz-button" data-variant="ghost" data-tone="neutral" data-icon aria-label="Write">${icon('i-edit')}</span>
    </span>
  </header>
  <div class="cz-segmented mail-filter" role="radiogroup" aria-label="Show">
    <label><input type="radio" name="b-inbox" value="all" checked>All</label>
    <label><input type="radio" name="b-inbox" value="unread">Unread</label>
    <label><input type="radio" name="b-inbox" value="flagged">Flagged</label>
  </div>
  <ul class="mail-list">
    ${MAIL.map(
      ([
        who,
        time,
        subject,
        preview,
        unread,
        flagged,
      ]) => `<li class="mail-row"${unread ? ' data-unread' : ''}${flagged ? ' data-flagged' : ''}>
      ${avatar(who, 'md')}
      <span class="mail-text">
        <span class="mail-line"><span class="${unread ? 'blk-strong' : ''}">${nameOf(who)}</span><span class="blk-faint">${time}</span></span>
        <span class="mail-line"><span class="blk-clip">${subject}</span>${unread ? `<span class="cz-count">${unread}</span>` : ''}</span>
        <span class="blk-soft blk-clip">${preview}</span>
      </span>
    </li>`,
    ).join('\n    ')}
  </ul>
  <nav class="cz-tabbar mail-tabs" aria-label="Harbor">
    <span class="cz-tabbar-item" aria-current="page">${icon('i-home')}<span>Inbox</span></span>
    <span class="cz-tabbar-item">${icon('i-folder')}<span>Files</span></span>
    <span class="cz-tabbar-item">${icon('i-users')}<span>People</span></span>
    <span class="cz-tabbar-item">${icon('i-settings')}<span>Settings</span></span>
  </nav>
</div>`;

const row = (label: string, line: string, control: string, extra = ''): string =>
  `<div class="prefs-row"${extra}><span class="blk-lines"><span>${label}</span><span class="blk-soft">${line}</span></span>${control}</div>`;

/** Settings: a title and tabs, rows of a label, a line about it and its control, and a bar to save. */
export const settings = `
<div class="prefs" data-loop="settings">
  <header class="prefs-head">
    <span class="blk-lines"><span class="blk-title">Settings</span><span class="blk-soft">Harbor's workspace and how it behaves.</span></span>
  </header>
  <div class="cz-tabs-list" role="tablist" aria-label="Settings">
    ${['General', 'Members', 'Billing', 'Notifications']
      .map(
        (name, i) =>
          `<button type="button" class="cz-tab" role="tab" id="b-set-${i}" aria-controls="b-set-panel-${i}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}>${name}</button>`,
      )
      .join('')}
  </div>
  <div class="cz-tabs-panel prefs-body" role="tabpanel" id="b-set-panel-0" aria-labelledby="b-set-0">
    ${row('Workspace name', 'Shown in invites and on invoices.', '<input class="cz-input prefs-control" value="Harbor" aria-label="Workspace name">')}
    ${row('Time zone', 'Due dates and digests follow it.', '<span class="cz-select prefs-control"><select class="cz-input" aria-label="Time zone"><option>Kolkata, India</option></select></span>')}
    ${row('Weekly digest', 'A summary every Monday morning.', '<label class="cz-switch"><input type="checkbox" role="switch" checked aria-label="Weekly digest"></label>')}
    ${row('Sounds', 'A soft sound when someone mentions you.', '<label class="cz-switch"><input type="checkbox" role="switch" aria-label="Sounds"></label>')}
    ${row('Sign out after', 'Minutes without activity.', '<span class="cz-slider-wrap prefs-control"><input class="cz-slider" type="range" min="5" max="120" value="30" aria-label="Sign out after"><output class="cz-slider-bubble">30</output></span>')}
  </div>
  ${['Members', 'Billing', 'Notifications'].map((_, i) => `<div class="cz-tabs-panel" role="tabpanel" id="b-set-panel-${i + 1}" aria-labelledby="b-set-${i + 1}" hidden></div>`).join('')}
  <footer class="prefs-foot">
    <span class="blk-soft">Changes reach everyone in Harbor.</span>
    <span class="cz-button" data-variant="ghost" data-tone="neutral">Cancel</span>
    <span class="cz-button" data-variant="solid">Save changes</span>
  </footer>
</div>`;

/** Notifications: what reaches you, each a live control, for the springs step of the tour. */
export const notifications = `
<div class="notes">
  <header class="blk-lines">
    <span class="blk-title">Notifications</span>
    <span class="blk-soft">Choose what reaches you, and when.</span>
  </header>
  <div class="notes-group" data-loop="switches">
    <div class="notes-row"><span>Mentions</span><label class="cz-switch"><input type="checkbox" role="switch" checked aria-label="Mentions"></label></div>
    <div class="notes-row"><span>Replies</span><label class="cz-switch"><input type="checkbox" role="switch" aria-label="Replies"></label></div>
  </div>
  <div class="notes-group">
    <div class="notes-row" data-loop="segmented"><span>Digest</span>
      <div class="cz-segmented" role="radiogroup" aria-label="Digest"><label><input type="radio" name="b-digest">Off</label><label><input type="radio" name="b-digest" checked>Daily</label><label><input type="radio" name="b-digest">Weekly</label></div>
    </div>
    <div class="notes-row" data-loop="chips"><span>Channels</span>
      <span class="notes-chips"><button type="button" class="cz-chip" aria-pressed="true">${TICK}Email</button><button type="button" class="cz-chip" aria-pressed="false">${TICK}Push</button></span>
    </div>
  </div>
  <div class="notes-group">
    <div class="notes-row" data-loop="number"><span>Remind me after</span>
      <div class="cz-number"><button type="button" class="cz-number-step" data-step="down" aria-label="Fewer days">${icon('i-minus')}</button><input type="number" inputmode="numeric" min="1" max="14" step="1" value="3" aria-label="Days"><button type="button" class="cz-number-step" data-step="up" aria-label="More days">${icon('i-plus')}</button></div>
    </div>
    <div class="notes-row" data-loop="count"><span>Unread now</span><span class="cz-count">3</span></div>
  </div>
  <div class="notes-group" data-loop="progress">
    <div class="notes-row"><span>Storage</span><span class="blk-faint">6.4 of 10 GB</span></div>
    <div class="cz-progress" role="progressbar" aria-label="Storage" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64" style="--cz-value: 0.64"><i></i></div>
  </div>
</div>`;

// The files `npx crumza add dialog` writes into a project that has run init, folder by folder.
const FOLDERS: readonly (readonly [string, readonly string[]])[] = [
  ['components', ['dialog.css', 'dialog.tsx']],
  [
    'lib/motion',
    [
      'animate.ts',
      'dialog.ts',
      'effects.ts',
      'env.ts',
      'glide.ts',
      'index.ts',
      'layout.ts',
      'reveal.ts',
      'spring.ts',
      'tooltips.ts',
    ],
  ],
  ['lib', ['dom.ts', 'react.ts']],
];
const FILES = FOLDERS.reduce((count, [, files]) => count + files.length, 0);

/** The terminal: the CLI types its command, then the files it writes land in the tree, folder by folder. */
export const terminal = `
<div class="film" data-film>
  <div class="film-term">
    <div class="term-bar"><span>harbor</span><span class="term-faint">zsh</span></div>
    <p class="film-line"><span class="film-prompt">~/harbor</span>npx crumza init --brand plain</p>
    <div class="term-out">
      <p>Crumza for React, in TypeScript, in src/crumza.</p>
      <p>Done. crumza.json, the core and your brand in src/crumza/theme.css.</p>
      <p>Imported crumza.css in src/index.css.</p>
    </div>
    <p class="film-line"><span class="film-prompt">~/harbor</span><span class="film-typed" data-typed="npx crumza add dialog">npx crumza add dialog</span><span class="film-caret"></span></p>
    <p class="film-out" data-out>Added dialog: ${FILES} files written.</p>
  </div>
  <div class="film-tree">
    <div class="term-bar"><span>src/crumza</span><span class="term-faint">${FILES} files</span></div>
    <ul class="film-files">
      ${FOLDERS.map(
        ([folder, files]) =>
          `<li class="film-folder">${icon('i-folder')}${folder}</li>${files.map((file) => `<li class="film-file">${icon('i-file')}<span>${file}</span></li>`).join('')}`,
      ).join('\n      ')}
    </ul>
  </div>
</div>`;

const TASKS: readonly (readonly [string, string, Person, string, boolean])[] = [
  ['Pick the brand colour', 'Design', 'dev', 'Dec 2', true],
  ['Run crumza init', 'Code', 'asha', 'Dec 3', true],
  ['Add the app shell', 'Code', 'asha', 'Dec 4', true],
  ['Write the pricing page', 'Copy', 'lena', 'Dec 8', false],
  ['Check dark mode on phones', 'Review', 'mira', 'Dec 9', false],
  ['Invite the beta list', 'Growth', 'kai', 'Dec 10', false],
  ['Record the launch film', 'Design', 'dev', 'Dec 11', false],
  ['Ship it', 'Code', 'jon', 'Dec 12', false],
];

/** Tasks: a launch, its progress and who does what by when. */
export const tasks = `
<div class="tasks" data-loop="tasks">
  <header class="tasks-head">
    <span class="blk-lines"><span class="blk-title">Launch week</span><span class="blk-soft"><span data-tasks-done>3</span> of ${TASKS.length} done</span></span>
    <span class="cz-avatar-group">${avatar('asha')}${avatar('mira')}${avatar('dev')}</span>
    <span class="cz-button" data-variant="soft" data-tone="neutral">${icon('i-plus')}Add task</span>
  </header>
  <div class="cz-progress" role="progressbar" aria-label="Done" aria-valuemin="0" aria-valuemax="100" aria-valuenow="38" style="--cz-value: 0.375"><i></i></div>
  <ul class="tasks-list">
    ${TASKS.map(
      ([name, tag, who, due, done]) =>
        `<li class="task"><label class="cz-check"><span class="cz-box"><input type="checkbox"${done ? ' checked' : ''}>${BOX}</span><span class="task-name">${name}</span></label><span class="cz-badge" data-tone="neutral">${tag}</span>${avatar(who, 'xs')}<span class="blk-faint task-due">${due}</span></li>`,
    ).join('\n    ')}
  </ul>
</div>`;
