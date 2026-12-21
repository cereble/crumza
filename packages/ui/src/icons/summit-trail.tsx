import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Summit trail. */
export function SummitTrailIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="summit-trail">
      <g data-part="flag" opacity="0">
        <path d="M12 8.3V2.72" />
        <path
          fill="currentColor"
          stroke="none"
          d="M12 1.87C13.67 1.87 15.38 2.41 17.17 3.06Q18.69 3.61 17.17 4.15L12 5.22Z"
        />
      </g>
      <path
        data-part="peak"
        data-fill="surface"
        d="M10.2 6.43Q12 3.75 13.8 6.43L20.69 16.47C21.82 18.12 21.24 19.06 19.12 19.06H4.88C2.76 19.06 2.18 18.12 3.31 16.47Z"
      />
      <path
        data-part="trail"
        data-fill="cutout"
        d="M8.68 17.86C9.1 15.95 13.85 17.15 13.85 14.96C13.85 13.2 10.85 13.81 10.85 12.15Q10.85 11.24 12.19 10.54"
      />
    </AnimatedIcon>
  );
}
