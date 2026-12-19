import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Mountain. */
export function MountainIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mountain">
      <path
        data-part="summit"
        data-fill="solid"
        d="M10.3 5.65Q12 2.93 13.7 5.65L20.83 17.06C22 18.94 21.45 20 19.23 20H4.77C2.55 20 2 18.94 3.17 17.06Z"
      />
      <path data-part="left" data-fill="cutout" d="M7.28 12.72 8.8 13.66Q9.5 14.1 10.2 13.4L11.87 11.73" />
      <path data-part="right" data-fill="cutout" d="M16.53 12.41 15.9 12.8Q15.08 13.32 14.55 12.79L13.49 11.73" />
      <path data-part="ridge" data-fill="cutout" d="M10.23 13.37 11.91 11.69Q12.68 10.92 13.45 11.69L14.51 12.75" />
    </AnimatedIcon>
  );
}

/** Summit trail. */
export function MountainIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mountain-2">
      <g data-part="flag" opacity="0">
        <path d="M12 8.3V2.72" />
        <path
          fill="currentColor"
          stroke="none"
          d="M12 1.87C13.67 1.87 15.38 2.41 17.17 3.06Q18.69 3.61 17.17 4.15L12 5.22Z"
        />
      </g>
      <path
        data-part="peak"
        data-fill="surface"
        d="M10.2 6.43Q12 3.75 13.8 6.43L20.69 16.47C21.82 18.12 21.24 19.06 19.12 19.06H4.88C2.76 19.06 2.18 18.12 3.31 16.47Z"
      />
      <path
        data-part="trail"
        data-fill="cutout"
        d="M8.68 17.86C9.1 15.95 13.85 17.15 13.85 14.96C13.85 13.2 10.85 13.81 10.85 12.15Q10.85 11.24 12.19 10.54"
      />
    </AnimatedIcon>
  );
}

/** Sunset peaks. */
export function MountainIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mountain-3">
      <path
        data-part="star"
        fill="currentColor"
        stroke="none"
        opacity="0"
        d="M19.66 2.83Q19.94 2.23 20.14 2.83C20.54 4.04 20.83 4.28 21.91 4.64Q22.63 4.89 21.91 5.14C20.83 5.5 20.54 5.74 20.14 6.94Q19.9 7.54 19.66 6.94C19.26 5.74 18.97 5.5 17.89 5.14Q17.17 4.89 17.89 4.64C18.97 4.28 19.26 4.04 19.66 2.83Z"
      />
      <circle data-part="spark" opacity="0" fill="currentColor" stroke="none" cx="13.08" cy="3.37" r="0.91" />
      <circle data-part="sun" data-fill="solid" cx="16.97" cy="6.24" r="2.65" />
      <path
        data-part="moon"
        opacity="0"
        data-fill="always"
        stroke="none"
        d="M7.12 3.12C4.85 3.21 3.61 4.52 3.61 6.79C3.61 8.88 5.13 10.56 7.32 10.56C9.21 10.56 10.58 9.52 10.98 7.91Q11.22 7.02 10.39 7.3C7.52 8.11 5.99 6.16 7.47 3.81Q7.91 3.09 7.12 3.12Z"
      />
      <g data-part="ridge">
        <path
          data-fill="paper"
          stroke="none"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M1.15 16.72L5.45 7.11C6.77 4.18 10.48 4.18 11.81 7.11L16.11 16.72Q16.3 18 14.81 18H2.46Q.95 17.98 1.15 16.72Z"
        />
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M3.21 17.54L7.22 7.93C7.88 6.46 9.38 6.46 10.04 7.93L14.05 17.54C14.72 19.1 14.09 20.02 12.28 20.02H4.98C3.17 20.02 2.54 19.1 3.21 17.54Z"
        />
      </g>
      <g data-part="hill">
        <path
          data-fill="paper"
          stroke="none"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M9.39 16.71L12.94 11.25C14.36 9.14 17.36 9.14 18.78 11.25L22.33 16.71C24.08 19.44 22.03 21.95 19.47 21.95H12.25C9.69 21.95 7.64 19.44 9.39 16.71Z"
        />
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M10.95 17.89L14.62 12.5C15.35 11.51 16.37 11.51 17.1 12.5L20.77 17.89C21.68 19.14 21.12 20.02 19.47 20.02H12.25C10.6 20.02 10.04 19.14 10.95 17.89Z"
        />
      </g>
    </AnimatedIcon>
  );
}
