import { appearance } from '../appearance.ts';
import { svg } from '../docs/icons.ts';
import { code } from '../docs/render.ts';
import { iconBand } from './icon-band.ts';
import { copy, icon } from './parts.ts';
import { playground } from './playground.ts';
import { springLab } from './spring-lab.ts';

const hero = `<section class="hero wrap" aria-labelledby="headline">
  <div class="intro">
    <h1 id="headline"><span>Motion that</span> <span>feels <em>natural.</em></span></h1>
    <p>One motion design system for websites, desktop apps and mobile apps. Build with plain HTML and CSS or React.</p>
    <div class="intro-actions">
      <a class="cz-button" data-size="lg" data-tone="neutral" data-icon-motion="nudge" href="/docs/installation/">Get started${svg('arrow')}</a>
      ${copy('npx crumza init')}
    </div>
  </div>
  <div class="instrument">
    <div class="sculpture">
      <canvas data-sculpture hidden aria-hidden="true" title="Drag to rotate"></canvas>
      <img src="/loop.webp" srcset="/loop-720.webp 720w, /loop.webp 1440w" sizes="(max-width: 769.98px) min(100vw - 40px, 454px), min(48vw, 650px)" width="1440" height="1120" alt="" fetchpriority="high">
    </div>
    <div data-instrument hidden>
      <button class="cz-button" data-play data-variant="ghost" data-tone="neutral" data-icon type="button" aria-label="Pause motion">
        <svg class="cz-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" stroke-width="4"/></svg>${icon('i-play')}
      </button>
      <div class="cz-segmented" role="radiogroup" aria-label="Sculpture shape">
        ${['Loop', 'Wave', 'Stack'].map((name, i) => `<label><input type="radio" name="shape" value="${name.toLowerCase()}"${i === 0 ? ' checked' : ''}>${name}</label>`).join('')}
      </div>
    </div>
  </div>
</section>`;

const workbench = `<section class="band wrap" aria-labelledby="brand-title">
  <div class="section-copy">
    <h2 class="display" id="brand-title">One colour.<br>Two themes.</h2>
    <p>Try a colour here. Every surface, label and control on this site follows it. The same setting creates your light and dark palettes.</p>
    <a class="more" href="/docs/theming/">Explore theming${svg('arrow')}</a>
  </div>
  <div class="brand-studio">
    <div class="palettes" aria-hidden="true">${['light', 'dark'].map((mode) => `<div data-mode="${mode}">${Array.from({ length: 12 }, (_, i) => `<span style="--step:var(--cz-primary-${i + 1})"></span>`).join('')}</div>`).join('')}</div>
    ${appearance('studio')}
    <div class="brand-actions"><div data-theme-code>${copy('npx crumza init')}</div>
    <button type="button" class="cz-button" data-size="lg" data-export>
      <span class="export-mark">${icon('i-download')}<svg class="cz-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>
      Download theme
    </button><span class="cz-sr" role="status" data-download-status></span></div>
  </div>
</section>
<section class="band wrap" aria-labelledby="spring-title">
  <div class="section-copy">
    <h2 class="display" id="spring-title">Change direction.</h2>
    <p>Launch the spring, then tap again before it lands. It carries its speed into the turn, the way a moving object does in your hand.</p>
    <a class="more" href="/docs/motion/">How motion works${svg('arrow')}</a>
  </div>
  ${springLab}
</section>
${iconBand}
<section class="band wrap" id="start" aria-labelledby="start-title">
  <div class="section-copy">
    <h2 id="start-title" class="display">Take the source.</h2>
    <p>Run the CLI in your project. It copies each component and its dependencies into your own files, ready to edit.</p>
    <a class="more" href="/docs/installation/">Installation guide${svg('arrow')}</a>
  </div>
  ${code('npm i crumza\nnpx crumza init\nnpx crumza add button dialog tabs', 'sh')}
</section>`;

export const home: string = hero + playground + workbench;
