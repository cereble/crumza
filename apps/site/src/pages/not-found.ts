import { icon } from './parts.ts';

export const notFound = `
<article class="story wrap missing">
  <h1 class="display"><em>404.</em> Page not found</h1>
  <p>The address may have changed. Search the docs or browse the component gallery.</p>
  <div>
    <a class="cz-button" data-size="lg" href="/docs/components/">Components ${icon('i-arrow')}</a>
    <a class="cz-button" data-variant="soft" data-tone="neutral" data-size="lg" href="/">Home</a>
  </div>
</article>`;
