import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Suitcase. */
export function SuitcaseIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="suitcase">
      <g data-part="trunk">
        <path
          data-fill="solid"
          d="M20.97 13.56V16.35C20.97 19.65 19.73 20.84 16.37 20.84H7.63C4.27 20.84 3.03 19.65 3.03 16.35V13.56"
        />
        <g data-part="lid">
          <path d="M8.99 8.74V6.83C8.99 4.88 9.56 4.12 11.41 4.12H12.59C14.44 4.12 15.01 4.88 15.01 6.83V8.74" />
          <path
            data-fill="surface"
            d="M3.03 13.15V11.94C3.03 8.81 4.23 7.65 7.63 7.65H16.37C19.77 7.65 20.97 8.81 20.97 11.94V13.15Z"
          />
        </g>
        <path data-fill="cutout" d="M3.03 13.15H20.97" />
        <path
          stroke="none"
          data-fill="hole"
          d="M1.53 12.3H22.28V14.85H21.82Q21.82 14 20.97 14H3.03Q2.18 14 2.18 14.85H1.53Z"
        />
        <g data-part="left">
          <path data-fill="cutout" d="M7.74 11.75V14.55" />
        </g>
        <g data-part="right">
          <path data-fill="cutout" d="M16.26 11.75V14.55" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
