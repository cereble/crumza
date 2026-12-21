import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Dislike tile. */
export function DislikeTileIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="dislike-tile">
      <path data-part="seat" opacity="0" d="M3.13 14.29c0 4.76 1.67 6.51 6.83 6.51h4.08c5.16 0 6.83-1.75 6.83-6.51" />
      <g data-part="face">
        <path
          data-fill="solid"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M9.45 3.2h5.1c5.04 0 6.76 1.69 6.76 6.61v4.38c0 4.92-1.72 6.61-6.76 6.61h-5.1c-5.04 0-6.76-1.69-6.76-6.61V9.81c0-4.92 1.72-6.61 6.76-6.61Z"
        />
        <g data-part="press">
          <path
            data-fill="hole"
            d="M14.37 10.79c0 1.15-.16 1.64-.76 2.65-.8 1.35-1.29 2.27-1.74 3.33-.69 1.64-3.16.97-3.11-1.4.02-.67.11-1.11.25-1.67.09-.39-.04-.54-.45-.54h-.67c-1.73 0-2.24-.97-1.88-2.72l.3-1.45c.33-1.61 1-2.11 2.82-2.11h2.53c2.1 0 2.71.6 2.71 2.52Z"
          />
          <path data-fill="cutout" d="M17.41 7.05v5.26" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
