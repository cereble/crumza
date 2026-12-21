import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Grin. */
export function GrinIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="grin">
      <g data-part="face">
        <path
          data-fill="solid"
          d="M12 2.82C18.4 2.82 21.18 5.6 21.18 12S18.4 21.18 12 21.18S2.82 18.4 2.82 12S5.6 2.82 12 2.82Z"
        />
        <g data-part="grin">
          <path data-fill="hole" d="M7.66 11.51V12.45C7.66 15.81 9.37 17.31 12 17.31S16.34 15.81 16.34 12.45V11.51" />
          <g data-part="lip">
            <path stroke="none" data-fill="surface" d="M6.26 9.67H17.74V13.01H6.26Z" />
            <path data-fill="cutout" d="M7.66 13.01C10.02 13.53 13.98 13.53 16.34 13.01" />
          </g>
          <g data-part="left">
            <path data-fill="cutout" d="M6.79 9.73C7.08 8.84 7.61 8.47 8.4 8.47S9.72 8.84 10.01 9.73" />
          </g>
          <g data-part="right">
            <path data-fill="cutout" d="M13.99 9.73C14.28 8.84 14.81 8.47 15.6 8.47S16.92 8.84 17.21 9.73" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
