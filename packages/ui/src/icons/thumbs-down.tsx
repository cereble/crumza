import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Thumbs down. */
export function ThumbsDownIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="thumbs-down">
      <path
        data-part="hand"
        data-fill="solid"
        d="M14.43 7.52C14.43 4.57 13.42 3.72 10.5 3.72H8.25C5.57 3.72 4.18 4.51 3.58 6.91L2.83 9.91C2.12 12.75 3.14 14.21 5.75 14.21H7.17C8.32 14.21 8.89 14.97 8.57 16.09C8.37 16.79 8.13 17.54 8.13 18.28C8.13 21.04 11.15 21.35 11.77 19.18C12.21 17.64 12.61 16.86 13.44 15.2C14.14 13.8 14.43 12.77 14.43 11.06Z"
      />
      <path
        data-part="cuff"
        data-fill="solid"
        d="M19.83 3.72C18.4 3.72 17.95 4.24 17.95 5.86V11.96C17.95 13.58 18.4 14.1 19.83 14.1C21.26 14.1 21.71 13.58 21.71 11.96V5.86C21.71 4.24 21.26 3.72 19.83 3.72Z"
      />
    </AnimatedIcon>
  );
}

/** Dislike. */
export function ThumbsDownIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="thumbs-down-2">
      <g data-part="wrist">
        <path
          data-part="cuff"
          data-fill="solid"
          d="M4 13.56c1.46 0 1.89-.54 1.89-2.15V5.19c0-1.61-.43-2.15-1.89-2.15s-1.89.54-1.89 2.15v6.22c0 1.61.43 2.15 1.89 2.15Z"
        />
        <path
          data-part="palm"
          data-fill="solid"
          d="M8.96 10.33c0 2.12.48 3.07 1.51 4.46 1.31 1.78 2.03 3.36 2.37 5.5.4 2.53 3.85 1.04 3.72-1.96-.04-.93-.31-1.75-.65-2.61-.26-.66-.05-.93.69-.93h1.56c2.78 0 4.03-1.55 3.35-4.51l-.93-4.02c-.55-2.39-1.59-3.22-4.9-3.22h-2.55c-3.17 0-4.17.93-4.17 3.99Z"
        />
      </g>
      <path data-part="minus" opacity="0" d="M1.52 19.62h2.9" />
      <path data-part="one" opacity="0" d="M7.04 18.44 8.62 17.1v4.79" />
    </AnimatedIcon>
  );
}

/** Dislike tile. */
export function ThumbsDownIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="thumbs-down-3">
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
