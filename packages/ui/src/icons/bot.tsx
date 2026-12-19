import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bot. */
export function BotIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bot">
      <g data-part="aerial">
        <path d="M12 7.98V3.38" />
        <circle data-fill="always" cx="12" cy="3.38" r="0.87" />
      </g>
      <g data-part="face">
        <path
          data-fill="always"
          d="M4.38 11.96H4.14C2.83 11.96 2.36 12.43 2.36 13.74V14.98C2.36 16.29 2.83 16.76 4.14 16.76H4.38ZM19.62 11.96H19.86C21.17 11.96 21.64 12.43 21.64 13.74V14.98C21.64 16.29 21.17 16.76 19.86 16.76H19.62Z"
        />
        <path
          data-fill="solid"
          d="M9.39 7.98H14.61C18.24 7.98 19.48 9.22 19.48 12.85V15.87C19.48 19.5 18.24 20.74 14.61 20.74H9.39C5.76 20.74 4.52 19.5 4.52 15.87V12.85C4.52 9.22 5.76 7.98 9.39 7.98Z"
        />
      </g>
      <path data-part="look" data-fill="cutout" d="M9.38 13.05V15.55" />
      <path data-part="wink" data-fill="cutout" d="M14.62 13.05V15.55" />
    </AnimatedIcon>
  );
}

/** Robot. */
export function BotIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bot-2">
      <g data-part="nod">
        <path data-fill="ink" d="M11.12 9.14V12.45" />
        <path
          data-fill="solid"
          d="M9.23 2.5H13.01C15.26 2.5 16.04 3.28 16.04 5.53V6.11C16.04 8.36 15.26 9.14 13.01 9.14H9.23C6.98 9.14 6.2 8.36 6.2 6.11V5.53C6.2 3.28 6.98 2.5 9.23 2.5Z"
        />
        <path data-fill="cutout" d="M9.42 5.46V6.18M12.82 5.46V6.18" />
      </g>
      <path data-part="balance" data-fill="ink" d="M7.24 14.41L3.48 16.23L4.03 19.95" />
      <path data-part="shoulder" data-fill="ink" d="M15 14.41H19.13" />
      <path data-part="wave" data-fill="ink" d="M19.13 14.41L21.3 11.08" />
      <path data-fill="ink" d="M9.04 18.15V21.47M13.2 18.15V21.47" />
      <path
        data-fill="surface"
        d="M9.76 12.45H12.48C14.44 12.45 15.11 13.12 15.11 15.08V15.52C15.11 17.48 14.44 18.15 12.48 18.15H9.76C7.8 18.15 7.13 17.48 7.13 15.52V15.08C7.13 13.12 7.8 12.45 9.76 12.45Z"
      />
      <path data-fill="cutout" d="M10.88 15.3H11.36" />
    </AnimatedIcon>
  );
}

/** Droid. */
export function BotIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bot-3">
      <path data-part="left" d="M8.6 7.06L6.53 3.37" />
      <path data-part="right" d="M15.4 7.06L17.47 3.37" />
      <g data-part="shell">
        <path
          data-fill="solid"
          d="M2.86 14.85C2.86 9.38 5.69 6.91 12 6.91C18.31 6.91 21.14 9.38 21.14 14.85V16.8C21.14 19.89 20.08 20.95 16.99 20.95H7.01C3.92 20.95 2.86 19.89 2.86 16.8Z"
        />
        <path
          data-fill="hole"
          d="M9.51 10.57H14.49C17.04 10.57 17.92 11.45 17.92 14C17.92 16.55 17.04 17.43 14.49 17.43H9.51C6.96 17.43 6.08 16.55 6.08 14C6.08 11.45 6.96 10.57 9.51 10.57Z"
        />
      </g>
      <circle data-part="lens" data-fill="always" cx="12" cy="14" r="1.31" stroke="none" />
    </AnimatedIcon>
  );
}
