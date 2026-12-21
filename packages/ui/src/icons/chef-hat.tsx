import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chef hat. */
export function ChefHatIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chef-hat">
      <g data-part="band">
        <g data-part="crown">
          <path
            data-fill="solid"
            d="M5.61 16.29v-2.35C3.62 13.45 2.4 12 2.4 10.02c0-2.77 2.29-4.54 5.39-4.01M16.21 6.01c3.1-.53 5.39 1.24 5.39 4.01 0 1.98-1.22 3.43-3.21 3.92v2.35"
          />
          <path
            data-fill="solid"
            stroke="none"
            d="M5.61 16.78v-3.12l.71-7.65h1.47q4.21-1.5 8.42 0h1.47l.71 7.65v3.12Z"
          />
          <g data-part="puff">
            <path data-fill="solid" d="M7.79 6.01c.72-2.21 2.15-3.58 4.21-3.58s3.49 1.37 4.21 3.58" />
          </g>
          <g data-part="left">
            <path data-fill="cutout" d="M8.86 12.68c0-1.04-.24-2.04-.84-2.93" />
          </g>
          <g data-part="center">
            <path data-fill="cutout" d="M12 12.68V8.04" />
          </g>
          <g data-part="right">
            <path data-fill="cutout" d="M15.14 12.68c0-1.04.24-2.04.84-2.93" />
          </g>
        </g>
        <path data-fill="solid" d="M5.61 16.29v1.81c0 2.29.87 3.13 3.13 3.13h6.52c2.26 0 3.13-.84 3.13-3.13v-1.81" />
        <path d="M5.61 16.29Q12 15.61 18.39 16.29" />
        <path data-fill="cutout" stroke="none" d="M8.39 16.06q3.61-.22 7.22 0" />
      </g>
    </AnimatedIcon>
  );
}
