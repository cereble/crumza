import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Wand sparkles. */
export function WandSparklesIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wand-sparkles">
      <g data-part="baton">
        <path
          data-fill="solid"
          d="M3.584 17.658L11.56 9.682C12.543 8.699 13.159 8.734 14.212 9.788C15.266 10.841 15.301 11.457 14.318 12.44L6.342 20.416C5.154 21.604 4.489 21.618 3.436 20.564C2.382 19.511 2.396 18.846 3.584 17.658Z"
        />
        <path data-fill="cutout" d="M9.786 11.457L12.543 14.214" />
        <path
          stroke="none"
          data-fill="cutout"
          strokeLinecap="butt"
          d="M9.093 10.764L10.005 11.676M12.324 13.995L13.236 14.907"
        />
      </g>
      <path
        data-part="wish"
        data-fill="solid"
        d="M18.37 2.24Q19.26 4.74 21.76 5.63Q19.26 6.52 18.37 9.02Q17.48 6.52 14.98 5.63Q17.48 4.74 18.37 2.24Z"
      />
      <path
        data-part="north"
        fill="currentColor"
        stroke="none"
        d="M4.93 3.71C5.05 3.24 5.75 3.24 5.87 3.71Q6.17 5.11 7.36 5.46C7.76 5.59 7.76 6.41 7.36 6.54Q6.17 6.89 5.87 8.29C5.75 8.76 5.05 8.76 4.93 8.29Q4.64 6.89 3.44 6.54C3.04 6.41 3.04 5.59 3.44 5.46Q4.64 5.11 4.93 3.71Z"
      />
      <path
        data-part="east"
        fill="currentColor"
        stroke="none"
        d="M17.54 15.33C17.66 14.78 18.44 14.78 18.56 15.33Q18.94 16.96 20.32 17.4C20.79 17.55 20.79 18.45 20.32 18.6Q18.94 19.04 18.56 20.67C18.44 21.22 17.66 21.22 17.54 20.67Q17.16 19.04 15.78 18.6C15.31 18.45 15.31 17.55 15.78 17.4Q17.16 16.96 17.54 15.33Z"
      />
    </AnimatedIcon>
  );
}
