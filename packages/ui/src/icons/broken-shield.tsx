import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Broken shield. */
export function BrokenShieldIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="broken-shield">
      <g data-part="guard">
        <g data-part="main">
          <path
            data-fill="solid"
            stroke="none"
            d="M18.78 12.67c0 4.25-5.48 8.9-8 8.9s-8-4.65-8-8.9V9.76c0-2.33.32-3.1 2.18-3.56 2.84-.66 4.32-1.53 5.82-1.53l.52-.52c.91 1.97 1.35 4.09 3.15 5.14 1.21.7 3.05 1.49 4.85 2.86Z"
          />
          <path d="M18.78 12.67c0 4.25-5.48 8.9-8 8.9s-8-4.65-8-8.9V9.76c0-2.33.32-3.1 2.18-3.56 2.84-.66 4.32-1.53 5.82-1.53" />
          <g data-part="edge">
            <path d="M10.78 4.67c.91 1.97 1.35 4.09 3.15 5.14 1.21.7 3.05 1.49 4.85 2.86" />
          </g>
          <g data-part="stem">
            <path data-fill="cutout" d="M9.92 9.91v3.98" />
          </g>
          <g data-part="dot">
            <path data-fill="cutout" d="M9.9 16.98h.04" />
          </g>
        </g>
        <g data-part="shard">
          <path
            data-fill="solid"
            stroke="none"
            d="M21.22 10.33V7.42c0-2.33-.32-3.1-2.18-3.56-2.84-.66-4.32-1.53-5.82-1.53l-.52.52c.91 1.97 1.35 4.09 3.15 5.14 1.21.7 3.05 1.49 4.85 2.86Z"
          />
          <path d="M21.22 10.33V7.42c0-2.33-.32-3.1-2.18-3.56-2.84-.66-4.32-1.53-5.82-1.53" />
          <g data-part="edge">
            <path d="M13.22 2.33c.91 1.97 1.35 4.09 3.15 5.14 1.21.7 3.05 1.49 4.85 2.86" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
