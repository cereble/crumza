import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bomb. */
export function BombIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bomb">
      <path data-part="fuse" d="M13.149 5.943C14.22 3.31 15.6 3.13 16.79 3.72" />
      <path
        data-part="shell"
        data-fill="solid"
        d="M12.333 5.613L13.965 6.272C14.938 6.666 15.024 7.229 14.736 8.18C14.449 9.132 14.585 9.435 15.097 10.063C16.634 11.945 17.06 14.522 16.082 16.942C14.598 20.614 10.849 22.205 7.178 20.722C3.506 19.238 1.915 15.489 3.398 11.818C4.376 9.398 6.472 7.84 8.885 7.553C9.69 7.457 9.998 7.334 10.453 6.45C10.907 5.565 11.359 5.22 12.333 5.613Z"
      />
      <path data-part="glint" data-fill="cutout" d="M6.51 14.38C6.61 12.56 7.66 11.34 9.36 11.13" />
      <path
        data-part="spark"
        data-fill="always"
        stroke="none"
        d="M19.19 4.77C19.36 4.21 19.66 4.21 19.83 4.77C20.17 5.89 20.47 6.19 21.59 6.53C22.15 6.7 22.15 7 21.59 7.17C20.47 7.51 20.17 7.81 19.83 8.93C19.66 9.49 19.36 9.49 19.19 8.93C18.85 7.81 18.55 7.51 17.43 7.17C16.87 7 16.87 6.7 17.43 6.53C18.55 6.19 18.85 5.89 19.19 4.77Z"
      />
    </AnimatedIcon>
  );
}
