import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Blocks. */
export function BlocksIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="blocks">
      <path
        data-part="beam"
        data-fill="solid"
        d="M6.52 14.3H17.48C19.96 14.3 20.75 15.02 20.75 17.34S19.96 20.38 17.48 20.38H6.52C4.04 20.38 3.25 19.66 3.25 17.34S4.04 14.3 6.52 14.3Z"
      />
      <path
        data-part="first"
        data-fill="solid"
        d="M6.4 3.74h.8c2.36 0 3.15 .79 3.15 3.15v.8c0 2.36-.79 3.15-3.15 3.15h-.8c-2.36 0-3.15-.79-3.15-3.15v-.8c0-2.36.79-3.15 3.15-3.15Z"
      />
      <path
        data-part="second"
        data-fill="solid"
        d="M16.8 3.74h.8c2.36 0 3.15 .79 3.15 3.15v.8c0 2.36-.79 3.15-3.15 3.15h-.8c-2.36 0-3.15-.79-3.15-3.15v-.8c0-2.36.79-3.15 3.15-3.15Z"
      />
    </AnimatedIcon>
  );
}

/** Brick. */
export function BlocksIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="blocks-2">
      <g data-part="left">
        <path data-fill="solid" d="M6.1 9.25V7.05C6.1 5.6 6.6 5.1 8.05 5.1H8.55C10 5.1 10.5 5.6 10.5 7.05V9.25" />
        <path
          data-fill="solid"
          d="M6.1 9.25H13.5V12.45C13.5 13.55 13.1 13.95 12 13.95S10.5 14.35 10.5 15.45V18.65H6.1C4.54 18.65 4 18.11 4 16.55V11.35C4 9.79 4.54 9.25 6.1 9.25Z"
        />
      </g>
      <g data-part="right">
        <path data-fill="solid" d="M13.5 9.25V7.05C13.5 5.6 14 5.1 15.45 5.1H15.95C17.4 5.1 17.9 5.6 17.9 7.05V9.25" />
        <path
          data-fill="solid"
          d="M17.9 9.25C19.46 9.25 20 9.79 20 11.35V16.55C20 18.11 19.46 18.65 17.9 18.65H10.5V15.45C10.5 14.35 10.9 13.95 12 13.95S13.5 13.55 13.5 12.45V9.25Z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Stack. */
export function BlocksIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="blocks-3">
      <g data-part="peak">
        <path
          data-fill="solid"
          d="M10.9 2.9h2.2c1.85 0 2.5 .65 2.5 2.5v2.2c0 1.85-.65 2.5-2.5 2.5h-2.2c-1.85 0-2.5-.65-2.5-2.5v-2.2c0-1.85.65-2.5 2.5-2.5Z"
        />
      </g>
      <g data-part="left">
        <path
          data-fill="solid"
          d="M5.4 13.9h2.2c1.85 0 2.5 .65 2.5 2.5v2.2c0 1.85-.65 2.5-2.5 2.5h-2.2c-1.85 0-2.5-.65-2.5-2.5v-2.2c0-1.85.65-2.5 2.5-2.5Z"
        />
      </g>
      <g data-part="right">
        <path
          data-fill="solid"
          d="M16.4 13.9h2.2c1.85 0 2.5 .65 2.5 2.5v2.2c0 1.85-.65 2.5-2.5 2.5h-2.2c-1.85 0-2.5-.65-2.5-2.5v-2.2c0-1.85.65-2.5 2.5-2.5Z"
        />
      </g>
    </AnimatedIcon>
  );
}
