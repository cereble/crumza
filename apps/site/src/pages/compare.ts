// Where Crumza and shadcn/ui part, in a few words each. Both copy components in through a CLI; the line above the
// table says so, so it holds only the differences.
const COMPARE_ROWS: readonly (readonly [string, string, string])[] = [
  ['Frameworks', 'React and plain HTML', 'React'],
  ['Styling', 'Plain CSS, Tailwind if you want it', 'Tailwind'],
  ['Theming', 'Palette generated from one colour', 'Colour variables you write'],
  ['Behaviour', 'Native elements and custom behaviour', 'Radix UI, Base UI or React Aria'],
  ['Motion', 'Spring presets and CSS transitions', 'CSS animations'],
  ['Maturity', 'Alpha', 'Mature, with a large community'],
];

/** The comparison: a band a row, the topic on one line, and the two kits in columns of the same width. */
const compareTable = `<div class="compare"><table class="compare-table">
  <colgroup><col class="compare-topic"><col><col></colgroup>
  <thead><tr><th scope="col"><span class="cz-sr">Topic</span></th><th scope="col">Crumza</th><th scope="col">shadcn/ui</th></tr></thead>
  <tbody>
    ${COMPARE_ROWS.map(([row, crumza, shadcn]) => `<tr><th scope="row">${row}</th><td data-label="Crumza">${crumza}</td><td data-label="shadcn/ui">${shadcn}</td></tr>`).join('\n    ')}
  </tbody>
</table></div>`;

export const compareShadcn = `
<article class="story wrap">
  <header class="story-head">
    <h1 class="display">Crumza <em>and</em><br>shadcn/ui</h1>
    <p>Both kits use a registry and a CLI to copy source into your project. The choice comes down to the stack you use, how you build a theme and the interactions you want.</p>
  </header>
  ${compareTable}
  <section class="story-row">
    <h2>Choosing a kit</h2>
    <div class="story-text">
      <h3>When Crumza fits</h3>
      <p>You need the same controls on React and plain HTML screens. Your team wants to set one brand colour and let the browser derive both light and dark palettes. You want controls that respond to an interrupted drag or a quick change in direction.</p>
      <h3>When shadcn/ui fits</h3>
      <p>Your app uses React and Tailwind. You value a mature ecosystem, a broad selection of ready-made blocks and direct control over individual theme variables.</p>
      <h3>Using both</h3>
      <p>Crumza styles live in CSS layers, so Tailwind utilities can override them. Run <code>crumza init --tailwind</code> to make the brand colours and corner sizes available in Tailwind 4.</p>
      <a class="more" href="/docs/tailwind/">Read the Tailwind guide <svg class="cz-icon" aria-hidden="true"><use href="#i-arrow"/></svg></a>
    </div>
  </section>
</article>`;
