import { icon, mark } from '../blocks/kit.ts';
import { pricing } from '../blocks/screens.ts';
import { browser } from './chrome.ts';

/**
 * Harbor's website, in a browser window: a page that sells the product, built from the same parts as its apps. On
 * the board it scrolls itself, from the hero through the features to the plans, whose billing switch flips.
 */

const FEATURES: readonly (readonly [string, string, string])[] = [
  [
    'i-file',
    'Invoices that write themselves',
    'Harbor drafts each invoice from your projects and hours, in your own template.',
  ],
  ['i-bell', 'Reminders in your voice', 'Polite nudges three days before and after the due date, until it is paid.'],
  ['i-chart', 'The week ahead on one screen', 'What is due, what is late and what lands in your account, at a glance.'],
];

/** Harbor's website window. */
export const websiteApp = (id = 'website'): string => `
<div class="app app-browser app-website" data-app="website" id="${id}">
  ${browser(
    'harbor.app',
    `<div class="ws-page">
      <nav class="ws-nav">
        <span class="ws-brand">${mark('ws-mark')}Harbor</span>
        <span class="ws-links"><span>Product</span><span>Pricing</span><span>Customers</span><span>Changelog</span></span>
        <span class="ws-actions"><span class="cz-button" data-variant="ghost" data-tone="neutral">Sign in</span><span class="cz-button">Start free</span></span>
      </nav>
      <section class="ws-hero">
        <span class="cz-badge" data-tone="success">New: Harbor for desktop</span>
        <h2 class="ws-title">Get paid on time, every time.</h2>
        <p class="ws-lede">Harbor drafts, sends and chases your invoices, so a small studio can get back to the work.</p>
        <div class="ws-cta"><span class="cz-button" data-size="lg" data-icon-motion="nudge">Start free${icon('i-arrow')}</span><span class="cz-button" data-size="lg" data-variant="soft" data-tone="neutral">Book a demo</span></div>
        <p class="ws-proof">1,240 studios got paid a week sooner last quarter</p>
      </section>
      <section class="ws-features">
        ${FEATURES.map(([name, title, text]) => `<div class="ws-feature"><span class="ws-icon">${icon(name)}</span><strong>${title}</strong><span>${text}</span></div>`).join('\n        ')}
      </section>
      <section class="ws-plans">${pricing.replace('name="b-billing"', `name="${id}-billing"`).replaceAll('name="b-billing"', `name="${id}-billing"`)}</section>
      <footer class="ws-foot"><span>Harbor · Made for small studios</span><span>Privacy</span><span>Terms</span></footer>
    </div>`,
    ' data-loop="scroll"',
  )}
</div>`;
