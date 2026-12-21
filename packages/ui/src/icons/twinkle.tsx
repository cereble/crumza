import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Twinkle. */
export function TwinkleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="twinkle">
      <g data-part="core">
        <path
          data-fill="solid"
          d="M10.35 5.45C11.56 10.55 12.54 11.61 17.1 12.95Q17.65 13.1 17.1 13.25C12.54 14.59 11.56 15.65 10.35 20.75Q10.2 21.38 10.05 20.75C8.84 15.65 7.86 14.59 3.3 13.25Q2.75 13.1 3.3 12.95C7.86 11.61 8.84 10.55 10.05 5.45Q10.2 4.82 10.35 5.45Z"
        />
        <path
          data-part="glint"
          opacity="0"
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M10.32 11.32Q10.77 12.48 11.88 12.98Q12.15 13.1 11.88 13.22Q10.77 13.72 10.32 14.88Q10.2 15.19 10.08 14.88Q9.63 13.72 8.52 13.22Q8.25 13.1 8.52 12.98Q9.63 12.48 10.08 11.32Q10.2 11.01 10.32 11.32Z"
        />
      </g>
      <path
        data-part="leader"
        data-fill="solid"
        d="M18 3Q18.8 5.15 21 6Q18.8 6.85 18 9Q17.2 6.85 15 6Q17.2 5.15 18 3Z"
      />
      <path
        data-part="follower"
        data-fill="always"
        d="M19 17.1Q19.52 18.68 21.1 19.2Q19.52 19.72 19 21.3Q18.48 19.72 16.9 19.2Q18.48 18.68 19 17.1Z"
      />
    </AnimatedIcon>
  );
}
