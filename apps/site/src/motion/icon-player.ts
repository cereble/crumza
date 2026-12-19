import { play, stop } from '../crumza/icons/icon';
import { calm } from '../crumza/lib/motion';

/** Drive the original CSS animations, so the scrubber shows exactly what ships in a project. */
export function iconPlayer(dialog: HTMLDialogElement, big: HTMLElement) {
  const button = dialog.querySelector<HTMLButtonElement>('[data-icon-playback]');
  const range = dialog.querySelector<HTMLInputElement>('[data-icon-seek]');
  const clock = dialog.querySelector<HTMLElement>('[data-icon-time]');
  if (!button || !range || !clock) throw new Error('Missing icon playback controls');
  const drawing = () => big.querySelector('svg');
  const tracks = (svg: SVGSVGElement) =>
    svg
      .getAnimations({ subtree: true })
      .filter((a) => a instanceof CSSAnimation && a.animationName.startsWith('cz-ani-'));
  // Keep this text node stable so playback doesn't dispatch subtree insertion/removal records.
  const readout = document.createTextNode('');
  clock.replaceChildren(readout);
  const rail = document.createElement('span');
  rail.className = 'icon-playhead';
  rail.setAttribute('aria-hidden', 'true');
  const fill = document.createElement('span');
  const thumb = document.createElement('span');
  rail.append(fill, thumb);
  range.after(rail);
  let guides: Animation[] = [];
  let timer = 0;
  let paused = false;
  let elapsed = 0;
  let duration = 0;

  function paint(ms: number, playing: boolean) {
    if (!button || !range || !clock) return;
    elapsed = ms;
    const ratio = duration ? ms / duration : 0;
    range.value = String(Math.round(ratio * 1000));
    if (!playing) range.parentElement?.style.setProperty('--cz-value', String(ratio));
    const time = (ms / 1000).toFixed(2);
    const length = (duration / 1000).toFixed(2);
    readout.data = `${time} / ${length} s`;
    range.setAttribute('aria-valuetext', `${time} of ${length} seconds`);
    if (button.hasAttribute('data-running') !== playing) {
      button.toggleAttribute('data-running', playing);
      button.setAttribute('aria-label', playing ? 'Pause preview' : 'Play preview');
    }
  }

  function detach() {
    window.clearTimeout(timer);
    timer = 0;
    for (const guide of guides) guide.cancel();
    guides = [];
  }

  function reset() {
    detach();
    paused = false;
    const svg = drawing();
    if (svg) stop(svg);
    paint(0, false);
  }

  function position(svg: SVGSVGElement, time: number) {
    return svg.dataset.trigger === 'loop' ? time % duration : Math.min(time, duration);
  }

  // The fill and thumb run on the same timeline as the SVG. Only the accessible
  // range value and text clock need periodic samples. Seeking is synchronous.
  function follow(svg: SVGSVGElement) {
    detach();
    const parts = tracks(svg);
    const lead = parts[0];
    if (!lead || !duration || calm(svg)) return;
    const timing = { duration, iterations: svg.dataset.trigger === 'loop' ? Infinity : 1, fill: 'both' as const };
    guides = [
      fill.animate({ transform: ['scaleX(0)', 'scaleX(1)'] }, timing),
      thumb.animate({ transform: ['translateX(0%)', 'translateX(100%)'] }, timing),
    ];
    for (const guide of guides) guide.currentTime = Number(lead.currentTime ?? 0);
    const tick = () => {
      if (paused || !dialog.open || !svg.isConnected || !duration) {
        detach();
        return;
      }
      if (parts.every((a) => a.playState === 'idle' || a.playState === 'finished')) {
        detach();
        stop(svg);
        paint(calm(svg) ? 0 : duration, false);
        return;
      }
      const now = position(svg, Number(lead.currentTime ?? 0));
      paint(now, true);
      timer = window.setTimeout(
        tick,
        svg.dataset.trigger === 'loop' ? 100 : Math.min(100, Math.max(16, duration - now)),
      );
    };
    tick();
  }

  function replay(svg: SVGSVGElement) {
    if (calm(svg)) return;
    paused = false;
    play(svg);
    for (const part of tracks(svg)) if (part.playState === 'paused') part.play();
    follow(svg);
  }

  function seek(ms: number) {
    const svg = drawing();
    if (!svg || !duration || calm(svg)) return;
    paused = true;
    detach();
    svg.setAttribute('data-playing', '');
    for (const part of tracks(svg)) {
      part.pause();
      part.currentTime = ms;
    }
    paint(ms, false);
  }
  range.addEventListener('input', () => seek((Number(range.value) / 1000) * duration));
  button.addEventListener('click', () => {
    const svg = drawing();
    if (!svg || calm(svg)) return;
    if (timer) seek(position(svg, Number(tracks(svg)[0]?.currentTime ?? elapsed)));
    else if (!paused || elapsed >= duration) replay(svg);
    else {
      paused = false;
      for (const part of tracks(svg)) part.play();
      follow(svg);
    }
  });
  big.addEventListener('animationstart', () => {
    const svg = drawing();
    if (svg && !timer && !paused && svg.dataset.trigger === 'loop') follow(svg);
  });
  dialog.addEventListener('close', reset);

  return {
    reset,
    replay,
    busy: () => paused || !!timer,
    setDuration(ms: number) {
      if (ms === duration) return;
      const ratio = duration ? elapsed / duration : 0;
      duration = ms;
      if (paused) seek(ms * ratio);
      else {
        const svg = drawing();
        if (timer && svg) follow(svg);
        else paint(ms * ratio, false);
      }
    },
  };
}
