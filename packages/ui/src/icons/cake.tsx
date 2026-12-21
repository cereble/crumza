import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cake. */
export function CakeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cake">
      <g data-part="cake">
        <path data-fill="solid" d="M4.13 20.94v-5.97c0-2.95 1.04-4.03 4.01-4.03h7.72c2.97 0 4.01 1.08 4.01 4.03v5.97" />
        <g data-part="icing">
          <path
            data-fill="cutout"
            d="M5.15 14.41c1.88.51 1.57 3.02 3.78 3.02 2.43 0 1.69-3.34 3.78-3.34 1.83 0 1.28 2.23 3.16 2.23 1.68 0 1.53-1.39 2.98-1.91"
          />
        </g>
        <g data-part="candle">
          <path data-fill="always" stroke="none" d="M10.6 11.13V9.28c0-1.14.34-1.46 1.4-1.46s1.4.32 1.4 1.46v1.85Z" />
          <g data-part="smoke" opacity="0">
            <path
              data-fill="always"
              stroke="none"
              d="M11.55 6.6c-.51-1.06.22-2.31 1.97-2.84 2.64-.8.96-1.54.2-2.07-.28-.21-.17-.57.2-.56 2.31.07 3.84 2.91 1.25 4.04-1.54.67-2.32.38-2.74 1.35-.25.57-.7.42-.88.08Z"
            />
          </g>
          <g data-part="flame">
            <path
              data-fill="always"
              stroke="none"
              d="M11.94 6.26C10.8 6.26 9.8 5.4 9.8 4.08c0-1.51 1.33-2.59 2.38-3.04.22-.09.4.02.41.26.05 1.36 1.59 1.57 1.59 2.96 0 1.22-.96 2-2.24 2Z"
            />
          </g>
        </g>
      </g>
      <path d="M2.1 20.61q.87.49 2.13.49h15.54q1.26 0 2.13-.49" />
    </AnimatedIcon>
  );
}
