import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Electric cloud. */
export function ElectricCloudIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="electric-cloud">
      <g data-part="surge">
        <path
          data-part="west"
          data-fill="solid"
          d="M11.4 17.26H7.22C4.19 17.26 2.88 15.44 2.88 12.84C2.88 10.58 3.96 9.03 6.04 8.63C6.73 6.35 9.34 5.55 13.52 6.4"
        />
        <path
          data-part="east"
          data-fill="solid"
          d="M13.68 5.88C16.25 5.18 18.46 6.62 18.89 8.94C20.37 9.54 21.26 10.74 21.26 13.17C21.26 15.93 19.35 17.26 16.55 17.26H11.11"
        />
        <g data-part="bolt">
          <path
            data-fill="paper"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            stroke="none"
            d="M11.96 2.23H16.24L15.58 8.44C18.11 8.48 18.82 11.08 17.53 12.88L11.78 21.4H7.58L8.41 15.24C5.99 15.16 5.13 12.58 6.48 10.77Z"
          />
          <path
            data-fill="surface"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M13.53 4.91Q14.22 3.98 14.06 5.2L13.44 9.45Q13.28 10.56 14.32 10.56H15.26Q16.64 10.56 15.75 11.73L10.39 18.98Q9.65 19.99 9.82 18.79L10.51 14.24Q10.69 13.1 9.58 13.1H8.57Q7.27 13.1 8.09 12.01Z"
          />
        </g>
      </g>
      <path
        data-part="branch-east"
        data-fill="always"
        stroke="none"
        opacity="0"
        d="M20.14 17.19Q20.81 16.62 20.53 17.48L19.95 19.14H20.71Q21.62 19.14 20.97 19.87L18.25 22.38Q17.45 23.13 17.81 22.05L18.42 20.6H17.53Q16.72 20.6 17.34 19.92Z"
      />
      <path
        data-part="branch-west"
        data-fill="always"
        stroke="none"
        opacity="0"
        d="M5.61 18.01Q6.28 17.44 6 18.3L5.42 19.59H6.18Q7.09 19.59 6.44 20.32L3.72 22.68Q2.92 23.43 3.28 22.35L3.89 21.05H3Q2.19 21.05 2.81 20.37Z"
      />
    </AnimatedIcon>
  );
}
