import { byKeyboard, calm, SPRING, Spring, type SpringName } from '../crumza/lib/motion';

/** The spring lab, on the home page and in the motion guide: pick a preset, launch the block, launch it back. */
export function springLabs(): void {
  for (const lab of document.querySelectorAll<HTMLElement>('[data-lab]')) {
    const panel = lab.querySelector<HTMLElement>('.lab-track i');
    const launch = lab.querySelector('button');
    const values = lab.querySelector('output');
    if (!panel || !launch || !values) continue;
    const spring = new Spring(0, {
      precision: 0.0001,
      onUpdate: (value) => {
        panel.style.setProperty('--position', String(value));
      },
    });
    const choose = () => {
      const key = lab.querySelector<HTMLInputElement>('input:checked')?.value as SpringName;
      spring.config = SPRING[key];
      const { stiffness, damping } = spring.config;
      values.value = `Stiffness ${stiffness}  /  Damping ${damping}`;
    };
    const fire = () => {
      const to = spring.target === 0 ? 1 : 0;
      launch.toggleAttribute('data-back', !!to);
      if (byKeyboard() || calm(lab)) spring.jump(to);
      else spring.to(to);
    };
    choose();
    lab.addEventListener('change', () => {
      choose();
      fire();
    });
    launch.addEventListener('click', fire);
  }
}
