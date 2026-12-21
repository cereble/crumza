import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Dislike. */
export function DislikeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="dislike">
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
