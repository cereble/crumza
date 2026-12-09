import { DEFINITION, GITHUB } from '../site.ts';
import { board } from './board.ts';
import { copy, icon } from './parts.ts';

/** One step of the tour: a card that scrolls over the board while the camera does what it says. */
const step = (name: string, title: string, text: string, extra = ''): string => `
    <div class="tour-step" data-tour-step="${name}">
      <div class="tour-card">
        <h2 class="display">${title}</h2>
        <p>${text}</p>${extra}
      </div>
    </div>`;

const tour = `
<section class="tour" id="top" data-tour aria-labelledby="hero-title">
  <div class="tour-steps">
    <div class="tour-step tour-hero" data-tour-step="hero">
      <div class="hero-copy" data-hero-copy>
        <h1 id="hero-title" class="display"><span>Every screen,</span> <span>built to move.</span></h1>
        <p class="hero-lede">${DEFINITION}</p>
        <div class="hero-actions">
          <a class="cz-button" data-variant="solid" data-size="lg" data-icon-motion="nudge" href="/docs/components/">Browse components${icon('i-arrow')}</a>
          <a class="cz-button" data-variant="soft" data-tone="neutral" data-size="lg" href="${GITHUB}">${icon('i-github')}GitHub</a>
        </div>
        <p class="hero-start">Start with ${copy('npx crumza init')}</p>
      </div>
    </div>
    ${step(
      'wide',
      'One kit for every screen.',
      'Web apps and websites, phone apps and desktop apps, from the same components. Every screen on this wall is the real thing, running, and every part on it moves.',
    )}
    ${step(
      'colour',
      'Your brand in one line.',
      'Set one colour and every fill, line and label takes it, worked out live in the browser and kept readable. Leave it out and Crumza stays black and white.',
      '\n        <p class="tour-code"><code>--cz-brand-primary: <span data-tour-hex>#171717</span>;</code></p>',
    )}
    ${step(
      'dark',
      'Light and dark from the same line.',
      'Dark mode needs no second palette. Every colour is chosen for both, and any screen can sit in the other mode.',
    )}
    ${step(
      'phone',
      'Phones feel like apps.',
      'A top bar that stays, a tab bar at the foot, lists that read at a glance. The same components, laid out for one hand.',
    )}
    ${step(
      'website',
      'Websites that sell.',
      'Heroes, features and plans with a billing switch: a marketing site from the parts its app is made of, so the two never drift apart.',
    )}
    ${step(
      'design',
      'Tools people live in.',
      'A selection that glides from object to object, numbers you drag sideways, menus that morph along a menu bar and panes that snap shut like rubber.',
    )}
    ${step(
      'sheets',
      'Numbers that move.',
      'The active cell glides, a range grows from where you started, and every sum rolls to its new total when a number changes.',
    )}
    ${step(
      'terminal',
      'Copied in. Yours to change.',
      'The crumza CLI writes each component into your project with what it needs, the way shadcn/ui does. Open the file and change it, by hand or with an agent.',
      `\n        <p class="tour-code">${copy('npx crumza add dialog')}</p>`,
    )}
    <div class="tour-step tour-end" data-tour-step="end"></div>
  </div>
  <div class="tour-stage" data-tour-stage>${board}</div>
</section>`;

// Where Crumza and shadcn/ui part, in a few words each. Both copy components in through a CLI; the line above the
// table says so, so it holds only the differences.
const COMPARE_ROWS: readonly (readonly [string, string, string])[] = [
  ['Frameworks', 'React and plain HTML', 'React'],
  ['Styling', 'Plain CSS, Tailwind if you want it', 'Tailwind'],
  ['Theming', 'One colour, or black and white', 'Colour variables you write'],
  ['Behaviour', 'Its own, on native elements', 'Radix UI, Base UI or React Aria'],
  ['Motion', 'Real springs', 'CSS keyframes'],
  ['Maturity', 'Alpha', 'Mature, with a large community'],
];

/** The comparison: a band a row, the topic on one line, and the two kits in columns of the same width. */
export const compareTable = `<div class="compare"><table class="compare-table">
  <colgroup><col class="compare-topic"><col><col></colgroup>
  <thead><tr><th scope="col"><span class="cz-sr">Topic</span></th><th scope="col">Crumza</th><th scope="col">shadcn/ui</th></tr></thead>
  <tbody>
    ${COMPARE_ROWS.map(([row, crumza, shadcn]) => `<tr><th scope="row">${row}</th><td data-label="Crumza">${crumza}</td><td data-label="shadcn/ui">${shadcn}</td></tr>`).join('\n    ')}
  </tbody>
</table></div>`;

const start = `
<section class="band" id="start" aria-labelledby="start-title">
  <div class="band-head">
    <h2 id="start-title" class="display">Start in a minute.</h2>
    <p>Crumza works in any project with Node 22 or later. Three steps, and the code is yours.</p>
  </div>
  <ol class="steps">
    <li class="step"><span class="step-number">1</span><p>Install the CLI with ${copy('npm i crumza')}.</p></li>
    <li class="step"><span class="step-number">2</span><p>Set up the core with ${copy('npx crumza init')}, or ${copy('npx crumza init --brand plain')} for black and white.</p></li>
    <li class="step"><span class="step-number">3</span><p>Add components with ${copy('npx crumza add button dialog tabs')}, and they are yours.</p></li>
  </ol>
  <p class="band-more"><a class="cz-link" href="/docs/components/">See all forty-three components</a></p>
</section>`;

export const home: string = [tour, start].join('\n');
