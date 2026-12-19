import { svg } from '../docs/icons.ts';
import { chapter } from './chapter.ts';

const PRESETS = ['Snappy', 'Smooth', 'Lively', 'Pop'] as const;

/**
 * The springs, made visible on a dark stage: pick one, launch the puck along the track or throw it, and watch its
 * position against time draw itself over the four springs' own curves. The numbers, the curves and every motion come
 * from the kit's springs in motion/home-motion.ts, so the markup carries no values of its own. The stage takes focus
 * from a press anywhere on it, so Space launches from there.
 */
const stage = `<div class="chapter-stage spring-stage" data-mode="dark" data-spring-stage data-target="start" tabindex="-1">
    <div class="spring-bar">
      <div class="cz-segmented" role="radiogroup" aria-label="Spring">
        ${PRESETS.map((name) => `<label><input type="radio" name="spring-preset" value="${name.toLowerCase()}"${name === 'Lively' ? ' checked' : ''}>${name}</label>`).join('')}
      </div>
      <dl class="spring-values">
        <div><dt>Stiffness</dt><dd data-spring-stiffness></dd></div>
        <div><dt>Damping</dt><dd data-spring-damping></dd></div>
      </dl>
      <button type="button" class="cz-button" data-size="lg" data-tone="neutral" data-icon-motion="nudge" data-spring-launch>Launch${svg('arrow')}</button>
    </div>
    <div class="spring-track" data-spring-track aria-hidden="true">
      <i class="spring-rest"></i><i class="spring-rest"></i>
      <i class="spring-puck" data-spring-puck></i>
    </div>
    <svg class="spring-graph" data-spring-graph aria-hidden="true" preserveAspectRatio="none">
      <path class="spring-guide" d="M-100000 0H100000M-100000 -1H100000"/>
      <g data-spring-references></g>
      <path class="spring-line" data-role="live"/><path class="spring-line" data-role="ghost"/><path class="spring-line" data-role="gone"/>
    </svg>
  </div>`;

export const motionChapter: string = chapter({
  id: 'motion',
  title: 'Change direction.',
  lede: 'Launch the spring, then tap again before it lands. It carries its speed into the turn, the way a moving object does in your hand.',
  href: '/docs/motion/',
  link: 'How motion works',
  stage,
});
