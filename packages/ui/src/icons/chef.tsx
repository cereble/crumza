import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chef. */
export function ChefIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chef">
      <g data-part="face">
        <path d="M5.45 10.76v4.61c0 4.14 2.41 6.39 6.55 6.39s6.55-2.25 6.55-6.39v-4.61" />
        <g data-part="hat">
          <path
            data-fill="solid"
            d="M5.45 10.76v-.8c-4.63-.95-3.48-6.84 2.45-5.26C8.59 2.98 10 2.1 12 2.1s3.41.88 4.1 2.6c5.93-1.58 7.08 4.31 2.45 5.26v.8q-6.55-.71-13.1 0Z"
          />
          <path data-fill="cutout" d="M10.12 7.09q1.88-.56 3.76 0" />
        </g>
        <g data-part="eyes">
          <g data-part="left-eye">
            <path d="M9.48 13.79v.47" />
          </g>
          <g data-part="right-eye">
            <path d="M14.52 13.79v.47" />
          </g>
          <g data-part="wink" opacity="0">
            <path d="M13.57 14.26q.95-1 1.9 0" />
          </g>
        </g>
        <g data-part="moustache">
          <g data-part="curl-left">
            <path d="M12 17.45c-1.17-.67-2.23 1.87-3.49-.31" />
          </g>
          <g data-part="curl-right">
            <path d="M12 17.45c1.17-.67 2.23 1.87 3.49-.31" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
