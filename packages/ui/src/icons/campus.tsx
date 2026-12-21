import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Campus. */
export function CampusIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="campus">
      <g data-part="sun" opacity="0">
        <path data-fill="solid" d="M14.61 5.91A2.22 2.22 0 1 1 19.05 5.91A2.22 2.22 0 1 1 14.61 5.91Z" />
        <path
          data-part="rays"
          opacity="0"
          d="M12.98 3.42L12.67 3.21M16.83 1.35V1.11M20.66 3.42L20.96 3.24M21.14 7.41L21.46 7.53"
        />
      </g>
      <path d="M3.28 20.45V3.51" />
      <path
        data-part="pennant"
        data-fill="solid"
        d="M3.28 3.32C5.77 1.91 6.95 4.32 8.59 3.57Q9.37 3.21 9.37 4.16V6.48Q9.37 7.29 8.61 7.55C6.84 8.11 5.3 6.17 3.28 7.34Z"
      />
      <path
        data-fill="paper"
        stroke="none"
        fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
        d="M10.15 8.05L12.1 6.76Q14.44 5.2 16.78 6.76L23.06 10.93V19.74H10.15Z"
      />
      <path
        data-fill="surface"
        fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
        d="M7.62 20.73V13.67Q7.62 11.95 9.01 11.01L12.98 8.36Q14.44 7.4 15.9 8.36L19.88 11.01Q21.26 11.95 21.26 13.67V20.73"
      />
      <path data-fill="hole" d="M12.4 20.48V18.34C12.4 15.53 16.48 15.53 16.48 18.34V20.48" />
      <path data-part="west" data-fill="cutout" d="M10.98 13.61V14.28" />
      <path data-part="middle" data-fill="cutout" d="M14.44 12V12.67" />
      <path data-part="east" data-fill="cutout" d="M17.9 13.61V14.28" />
      <path d="M2.15 20.73H21.85" />
    </AnimatedIcon>
  );
}
