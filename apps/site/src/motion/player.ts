import { byKeyboard, calm, Spring, transitionPanel } from '../crumza/lib/motion';

// Short original arpeggios. The audio graph is created only by a press on Play.
const tunes = [
  [50, 57, 61, 64, 69, 66, 61, 57, 47, 54, 57, 61, 66, 64, 61, 57],
  [48, 55, 60, 63, 67, 70, 74, 70, 44, 51, 55, 58, 60, 65, 67, 63],
  [45, 52, 59, 61, 64, 59, 57, 52, 42, 49, 52, 56, 61, 59, 56, 52],
] as const;

function instrument(signal: SVGPathElement, view: Element) {
  let audio: AudioContext | undefined;
  let output: GainNode | undefined;
  let timer: number | undefined;
  let frame = 0;
  // The loop plays on when the player leaves the screen. Only the waveform stops drawing, until it is back in view.
  let shown = true;
  let trace: (() => void) | undefined;
  new IntersectionObserver(([entry]) => {
    shown = !!entry?.isIntersecting;
    if (shown && !frame) trace?.();
  }).observe(view);
  const stop = () => {
    clearInterval(timer);
    cancelAnimationFrame(frame);
    frame = 0;
    trace = undefined;
    if (!output || !audio) return;
    const old = output;
    old.gain.setTargetAtTime(0, audio.currentTime, 0.035);
    output = undefined;
    setTimeout(() => {
      old.disconnect();
      if (!output && audio?.state === 'running') void audio.suspend();
    }, 210);
  };
  const volume = (level: number) => {
    if (audio && output) output.gain.setTargetAtTime(level * 0.23, audio.currentTime, 0.025);
  };
  const start = async (track: number, level: number) => {
    stop();
    audio ??= new AudioContext();
    const ctx = audio;
    const bus = ctx.createGain();
    bus.gain.value = 0;
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 2048;
    bus.connect(analyser);
    analyser.connect(ctx.destination);
    output = bus;
    volume(level);
    await ctx.resume();
    if (bus !== output) return;
    // Trace the actual mix, sampling about 40 ms of audio across the cover.
    const samples = new Float32Array(analyser.fftSize);
    const draw = () => {
      if (!shown || calm(signal)) {
        frame = 0;
        return;
      }
      analyser.getFloatTimeDomainData(samples);
      let d = '';
      for (let i = 0; i <= 256; i++) {
        const y = 16 + 14 * Math.tanh((samples[Math.floor((i * (samples.length - 1)) / 256)] ?? 0) * 12);
        d += `${i ? 'L' : 'M'}${i} ${y.toFixed(1)}`;
      }
      signal.setAttribute('d', d);
      frame = requestAnimationFrame(draw);
    };
    trace = draw;
    const tune = tunes[track] ?? tunes[0];
    const beat = [0.49, 0.66, 0.57][track] ?? 0.5;
    let at = ctx.currentTime + 0.015;
    let n = 0;
    const play = (note: number, duration: number, peak: number) => {
      const voice = ctx.createOscillator();
      voice.frequency.value = 440 * 2 ** ((note - 69) / 12);
      const envelope = ctx.createGain();
      envelope.gain.setValueAtTime(0, at);
      envelope.gain.linearRampToValueAtTime(peak, at + duration * 0.08);
      envelope.gain.exponentialRampToValueAtTime(0.0001, at + duration);
      voice.connect(envelope).connect(bus);
      voice.start(at);
      voice.stop(at + duration);
    };
    const schedule = () => {
      // Resume the waveform when the visitor turns motion back on while listening (and it is on screen).
      if (!frame) draw();
      if (at < ctx.currentTime) at = ctx.currentTime;
      while (at < ctx.currentTime + 0.3) {
        const pitch = tune[n % tune.length] ?? 60;
        if (n % 8 === 0) play(pitch - 12, beat * 10, 0.52);
        play(pitch, beat * 5, 0.32);
        play(pitch + 12, beat * 3, 0.055);
        at += beat;
        n++;
      }
    };
    schedule();
    timer = window.setInterval(schedule, 150);
  };
  return { start, stop, volume };
}

export function player(root: HTMLElement): void {
  const deck = root.querySelector<HTMLElement>('.sound-deck');
  const play = root.querySelector<HTMLButtonElement>('[data-toggle-sound]');
  const input = root.querySelector<HTMLInputElement>('.waveform input');
  const output = root.querySelector('output');
  const title = root.querySelector<HTMLElement>('[data-track-name]');
  const status = root.querySelector<HTMLElement>('[data-audio-status]');
  const covers = [...root.querySelectorAll('img')];
  const signal = deck?.querySelector('path');
  if (!deck || !play || !input || !output || !title || !status || !signal || !covers.length) return;
  const sound = instrument(signal, deck);
  let index = 0;
  const position = new Spring(0, {
    precision: 0.0005,
    onUpdate(value) {
      // Wrap out of view so the last cover can follow the first in either direction.
      covers.forEach((cover, i) => {
        const diff = i - value;
        cover.style.setProperty('--at', String(diff - Math.round(diff / covers.length) * covers.length));
      });
    },
  });
  const playing = () => root.hasAttribute('data-playing');
  const toggle = (on: boolean) => {
    play.setAttribute('aria-label', on ? 'Pause loop' : 'Play loop');
    root.toggleAttribute('data-playing', on);
    status.textContent = '';
    if (!on) {
      sound.stop();
      return;
    }
    void sound.start(Number(root.dataset.track), input.valueAsNumber / 100).catch(() => {
      toggle(false);
      status.textContent = 'Audio unavailable in this browser.';
    });
  };
  const go = (move: number) => {
    index += move;
    const next = ((index % covers.length) + covers.length) % covers.length;
    if (byKeyboard() || calm(root)) position.jump(index);
    else position.to(index);
    if (!move) return;
    title.textContent = covers[next]?.dataset.name ?? '';
    root.dataset.track = String(next);
    transitionPanel(title, move);
    if (playing()) toggle(true);
  };
  play.addEventListener('click', () => toggle(!playing()));
  input.addEventListener('input', () => {
    output.value = `${input.value}%`;
    sound.volume(input.valueAsNumber / 100);
  });
  for (const button of root.querySelectorAll<HTMLElement>('[data-skip]'))
    button.addEventListener('click', () => go(Number(button.dataset.skip)));
  let drag: { id: number; x: number; start: number; last: number; time: number; velocity: number } | undefined;
  const direction = () => (deck.matches(':dir(rtl)') ? -1 : 1);
  deck.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    deck.setPointerCapture(event.pointerId);
    position.stop();
    drag = {
      id: event.pointerId,
      x: event.clientX,
      start: position.value,
      last: event.clientX,
      time: event.timeStamp,
      velocity: 0,
    };
  });
  deck.addEventListener('pointermove', (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    const dt = event.timeStamp - drag.time;
    if (dt > 0) drag.velocity = (drag.last - event.clientX) / dt;
    drag.time = event.timeStamp;
    drag.last = event.clientX;
    const delta = ((drag.x - event.clientX) * direction()) / deck.clientWidth;
    if (!calm(root)) position.jump(drag.start + Math.max(-1, Math.min(1, delta)));
  });
  const release = (event: PointerEvent) => {
    if (!drag || event.pointerId !== drag.id) return;
    const dist = drag.x - event.clientX;
    const velocity = event.timeStamp - drag.time < 80 ? drag.velocity : 0;
    const projected = dist + velocity * 110;
    const changed = event.type === 'pointerup' && Math.abs(dist) > 8 && Math.abs(projected) > 0.18 * deck.clientWidth;
    drag = undefined;
    if (changed) position.velocity = Math.max(-3, Math.min(3, (velocity * 1000 * direction()) / deck.clientWidth));
    go(changed ? Math.sign(projected) * direction() : 0);
  };
  deck.addEventListener('pointerup', release);
  deck.addEventListener('lostpointercapture', release);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) toggle(false);
  });
  window.addEventListener('pagehide', () => toggle(false));
}
