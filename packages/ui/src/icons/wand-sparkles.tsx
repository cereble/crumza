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

/** Magic stick. */
export function WandSparklesIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wand-sparkles-2">
      <g data-part="sweep">
        <path data-fill="ink" d="M4.19 19.81L11.92 12.08" />
        <path
          data-fill="solid"
          d="M15.6 3.64Q16.46 2.52 16.94 3.85L17.49 5.38Q17.79 6.21 18.62 6.51L20.15 7.06Q21.48 7.54 20.36 8.4L19.08 9.4Q18.38 9.94 18.35 10.82L18.3 12.44Q18.26 13.85 17.09 13.06L15.75 12.15Q15.02 11.65 14.17 11.9L12.61 12.35Q11.26 12.74 11.65 11.39L12.1 9.83Q12.35 8.98 11.85 8.25L10.94 6.91Q10.15 5.74 11.56 5.7L13.18 5.65Q14.06 5.62 14.6 4.92Z"
        />
      </g>
      <g data-part="gleam">
        <path
          d="M4.5 4.05C4.66 3.35 5.18 3.35 5.34 4.05Q5.69 5.43 7.07 5.78C7.77 5.94 7.77 6.46 7.07 6.62Q5.69 6.97 5.34 8.35C5.18 9.05 4.66 9.05 4.5 8.35Q4.15 6.97 2.77 6.62C2.07 6.46 2.07 5.94 2.77 5.78Q4.15 5.43 4.5 4.05Z"
          fill="currentColor"
          stroke="none"
        />
      </g>
      <g data-part="flare">
        <path
          d="M17.46 16.54C17.65 15.74 18.23 15.74 18.42 16.54Q18.82 18.1 20.38 18.5C21.18 18.69 21.18 19.27 20.38 19.46Q18.82 19.86 18.42 21.42C18.23 22.22 17.65 22.22 17.46 21.42Q17.06 19.86 15.5 19.46C14.7 19.27 14.7 18.69 15.5 18.5Q17.06 18.1 17.46 16.54Z"
          fill="currentColor"
          stroke="none"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Magician’s hat. */
export function WandSparklesIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wand-sparkles-3">
      <path
        data-part="wish"
        data-fill="solid"
        d="M12 2.23Q13.01 4.57 15.61 5.5Q13.01 6.43 12 8.77Q10.99 6.43 8.39 5.5Q10.99 4.57 12 2.23Z"
      />
      <path
        data-part="left"
        strokeLinecap="butt"
        opacity="0"
        data-fill="solid"
        d="M8.28 12.32C6.55 9.86 5.91 3.68 8.03 3.48C10.64 3.23 10.66 9.65 10.08 12.32"
      />
      <path
        data-part="right"
        strokeLinecap="butt"
        opacity="0"
        data-fill="solid"
        d="M13.92 12.32C13.34 9.65 13.36 3.23 15.97 3.48C18.09 3.68 17.45 9.86 15.72 12.32"
      />
      <g data-part="crown">
        <path
          data-fill="surface"
          d="M5.18 11.45Q5.69 14.13 5.95 17.84C6.16 20.56 6.96 21.38 10.21 21.38H13.79C17.04 21.38 17.84 20.56 18.05 17.84Q18.31 14.13 18.82 11.45Q12 11.97 5.18 11.45Z"
        />
        <path data-fill="cutout" d="M5.72 15.08Q12 15.68 18.28 15.08" />
        <path data-fill="cutout" stroke="none" strokeLinecap="butt" d="M4.5 14.96L6.17 15.12M17.83 15.12L19.5 14.96" />
        <path d="M2.63 11.13C7.85 11.9 16.15 11.9 21.37 11.13" />
      </g>
    </AnimatedIcon>
  );
}
