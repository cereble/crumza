import { svg } from '../docs/icons.ts';
import { avatar, nameOf, type Person } from './kit.ts';

const messages: readonly (readonly [Person, string, string, string, number, boolean])[] = [
  [
    'mira',
    '9:41',
    'Invoice 2041 is paid',
    'Thanks for the quick turnaround on the March work. Our payment went through this morning. The receipt is below for your records.',
    2,
    false,
  ],
  [
    'jon',
    '9:12',
    'Can we move the review?',
    'Friday works better for the whole team. Could we move the design review to 10 in the morning? I’ve held the studio for an hour.',
    1,
    true,
  ],
  [
    'dev',
    '8:30',
    'New brand colours',
    'Here are the three we liked. The blue has a little more depth this time. Which one should we use on the cover?',
    0,
    true,
  ],
  [
    'lena',
    'Mon',
    'Notes from the review',
    'Two small changes to the portfolio, then we can ship. Let’s open with the silver piece and keep the description beside the work.',
    0,
    false,
  ],
  [
    'kai',
    'Mon',
    'Launch post, second draft',
    'I’ve shortened the introduction and added the new screenshots. The first paragraph now goes straight into what changed for small teams.',
    3,
    false,
  ],
  [
    'noor',
    'Sun',
    'Seats for the new hires',
    'We need two more seats from the first of the month. Can you add them to our studio plan before the design team starts?',
    0,
    false,
  ],
];

const flag =
  '<svg class="cz-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4m0 0c5-4 9 4 15 0v10c-6 4-10-4-15 0z"/></svg>';
const attachment = (who: Person) =>
  who === 'mira'
    ? `<div class="mail-receipt"><span>Northwind Studio</span><span class="cz-badge" data-tone="success">${svg('check')}Paid</span>
    <strong>$4,200.00</strong><span>March design work</span></div>`
    : who === 'dev'
      ? `<div class="mail-palette"><span>#304BFF</span><span>#111B4A</span><span>#DDFF8B</span></div>`
      : who === 'jon'
        ? `<div class="mail-event">${svg('users')}<span>Studio review<br>Friday, 10:00 – 11:00</span></div>`
        : '';

export const inbox = `<div class="mail" data-screen-id="phone">
  <div class="mail-column">
    <header class="mail-top">
      <h3>Inbox</h3>
      <button type="button" class="cz-button" data-icon data-variant="soft" data-tone="neutral" aria-label="Search messages" aria-expanded="false" aria-controls="mail-query">${svg('search')}</button>
    </header>
    <input type="search" class="cz-input" placeholder="Search messages" aria-label="Search messages" id="mail-query" hidden>
    <div class="cz-segmented mail-filter" role="radiogroup" aria-label="Show messages">
      <label><input type="radio" name="b-inbox" value="all" checked>All</label>
      <label><input type="radio" name="b-inbox" value="unread">Unread</label>
      <label><input type="radio" name="b-inbox" value="flagged">Flagged</label>
    </div>
    <div class="mail-list">
      ${messages
        .map(
          (
            [who, time, subject, preview, unread, flagged],
            i,
          ) => `<button type="button" class="mail-row" value="${who}" aria-pressed="${!i}" aria-controls="letter-${who}"${unread ? ' data-unread' : ''}${flagged ? ' data-flagged' : ''}>
        ${avatar(who, 'lg')}
        <span class="mail-text">
          <span class="mail-line"><strong>${nameOf(who)}</strong>${flag}<span class="mail-time">${time}</span></span>
          <span class="mail-line"><span class="blk-clip">${subject}</span>${unread ? `<span class="cz-count">${unread}</span>` : ''}</span>
          <span class="blk-soft blk-clip">${preview}</span>
        </span>
      </button>`,
        )
        .join('')}
      <p class="mail-none" role="status" hidden>No messages</p>
    </div>
  </div>
  <div class="mail-reader">
    <button class="cz-button mail-back" data-variant="ghost" type="button">${svg('chevron-left')}Inbox</button>
    ${messages
      .map(
        (
          [who, time, subject, body, unread, flagged],
          i,
        ) => `<article class="letter" id="letter-${who}"${i ? ' hidden' : ''}>
      <header>${avatar(who, 'lg')}<div class="blk-lines"><strong>${nameOf(who)}</strong><span class="blk-soft">To me · ${time}</span></div>
        <button type="button" class="cz-button" data-variant="soft" data-read>${unread ? 'Mark as read' : 'Mark as unread'}</button>
        <button type="button" class="cz-button" data-variant="soft" data-tone="neutral" aria-pressed="${flagged}" data-flag>${flag}Flag</button>
      </header>
      <h3>${subject}</h3>
      <p>Hi Asha,</p><p>${body}</p>
      ${attachment(who)}
    </article>`,
      )
      .join('')}
    <p class="mail-none" hidden>Choose another filter to see more messages.</p>
  </div>
</div>`;
