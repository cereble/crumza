import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Stairs. */
export function StairsIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="stairs">
      <path data-part="bottom" data-fill="ink" d="M2.7 19.95H6.55C7.4 19.95 8 19.35 8 18.5V16.72" />
      <path
        data-part="middle"
        data-fill="ink"
        d="M8 17.68V15.9C8 15.05 8.6 14.45 9.45 14.45H13.05C13.9 14.45 14.5 13.85 14.5 13V11.22"
      />
      <path
        data-part="top"
        data-fill="ink"
        d="M14.5 12.18V10.4C14.5 9.55 15.1 8.95 15.95 8.95H19.55C20.4 8.95 21 8.35 21 7.5V3.2"
      />
      <g data-part="ball" opacity="0">
        <circle data-fill="always" cx="3.3" cy="17.3" r="0.95" />
      </g>
    </AnimatedIcon>
  );
}
