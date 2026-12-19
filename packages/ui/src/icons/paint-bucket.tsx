import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Paint bucket. */
export function PaintBucketIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="paint-bucket">
      <g data-part="pool" opacity="0">
        <path data-part="spill" data-fill="ink" d="M13.23 21.33h4.24" />
        <path data-part="ink" data-fill="ink" d="M16.8 21.33h4.39" />
      </g>
      <path
        data-part="drop"
        data-fill="solid"
        d="M19.75 15.61c.54 0 2.02 2.36 2.02 3.49 0 1.3-.72 2-2.02 2s-2.02-.7-2.02-2c0-1.13 1.48-3.49 2.02-3.49Z"
      />
      <g data-part="pour">
        <g data-part="pail">
          <path
            data-fill="surface"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M19.35 11.1 12.6 4.35Q11.32 3.07 10 4.35l-5.8 5.8c-2.26 2.26-2.11 3.81.3 6.22l1.89 1.89c2.46 2.46 4.21 2.44 6.68-.03l6.28-6.28q.42-.43 0-.85Z"
          />
          <path data-part="bail" d="M3.45 4.6c.09-1.92 2.04-2.21 3.52-1.15l4.3 3.53" />
        </g>
        <g data-part="surface">
          <path data-part="near" data-fill="cutout" d="M4.1 11.54h8.16" />
          <path data-part="far" data-fill="cutout" d="M10.26 11.54h8.16" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
