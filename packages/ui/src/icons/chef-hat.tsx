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

/** Chef. */
export function ChefHatIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chef-hat-2">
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

/** Chef badge. */
export function ChefHatIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chef-hat-3">
      <g data-part="badge">
        <path
          data-fill="solid"
          d="M22.14 12C22.14 13.33 21.1 14.44 20.63 15.57S20.11 18.23 19.17 19.17 16.7 20.16 15.57 20.63 13.33 22.14 12 22.14 9.56 21.1 8.43 20.63 5.77 20.11 4.83 19.17 3.84 16.7 3.37 15.57 1.86 13.33 1.86 12 2.9 9.56 3.37 8.43 3.89 5.77 4.83 4.83 7.3 3.84 8.43 3.37 10.67 1.86 12 1.86 14.44 2.9 15.57 3.37 18.23 3.89 19.17 4.83 20.16 7.3 20.63 8.43 22.14 10.67 22.14 12Z"
        />
        <g data-part="hat">
          <path
            data-fill="hole"
            d="M8.03 13.26c-3.75-.83-3.02-6.07.95-5.36C9.52 6.43 10.49 5.62 12 5.62s2.48.81 3.02 2.28c3.97-.71 4.7 4.53.95 5.36v2.42c0 1.54-.63 2.21-2.26 2.21h-3.42c-1.63 0-2.26-.67-2.26-2.21Z"
          />
          <g data-part="band">
            <path d="M10.8 14.58h2.4" />
          </g>
        </g>
        <g data-part="downstroke" opacity="0">
          <path data-fill="cutout" d="M9.24 16.9l1.99 1.93" />
        </g>
        <g data-part="upstroke" opacity="0">
          <path data-fill="cutout" d="M11.23 18.83l3.93-3.91" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
