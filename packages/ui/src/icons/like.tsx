import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Like. */
export function LikeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="like">
      <g data-part="wrist">
        <g data-part="cuff">
          <path
            data-fill="solid"
            d="M4 10.44c1.46 0 1.89.54 1.89 2.15v6.22c0 1.61-.43 2.15-1.89 2.15s-1.89-.54-1.89-2.15v-6.22c0-1.61.43-2.15 1.89-2.15Z"
          />
        </g>
        <g data-part="hand">
          <path
            data-fill="solid"
            d="M8.96 13.67c0-2.12.48-3.07 1.51-4.46 1.31-1.78 2.03-3.36 2.37-5.5.4-2.53 3.85-1.04 3.72 1.96-.04.93-.31 1.75-.65 2.61-.26.66-.05.93.69.93h1.56c2.78 0 4.03 1.55 3.35 4.51l-.93 4.02c-.55 2.39-1.59 3.22-4.9 3.22h-2.55c-3.17 0-4.17-.93-4.17-3.99Z"
          />
        </g>
      </g>
      <g data-part="plus" opacity="0">
        <path d="M1.67 4.32h3.86M3.6 2.39v3.86" />
      </g>
      <g data-part="one" opacity="0">
        <path d="M7.41 3.07l1.66-1.28v4.79" />
      </g>
    </AnimatedIcon>
  );
}
