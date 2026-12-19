import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cloud lightning. */
export function CloudLightningIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-lightning">
      <path
        data-part="cloud"
        data-fill="solid"
        d="M7.08 10.72C4.46 10.72 3.12 9.84 3.12 8.12C3.12 6.34 4.33 5.35 6.43 5.35Q6.93 5.36 7.2 5C8.11 3.74 9.62 3.09 11.76 3.09C14.04 3.09 15.71 4 16.47 5.46Q16.69 5.89 17.17 5.85C19.48 5.64 20.88 6.57 20.88 8.2C20.88 10.02 19.32 10.72 16.87 10.72Z"
      />
      <path
        data-part="bolt"
        data-fill="ink"
        d="M13.22 14.34L9.87 17.11Q9.34 17.56 10.05 17.56H14.01Q14.69 17.56 14.17 18.01L10.88 20.78"
      />
    </AnimatedIcon>
  );
}

/** Thundercloud. */
export function CloudLightningIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-lightning-2">
      <path
        data-part="back"
        data-fill="solid"
        d="M6.62 10.47C4.02 10.47 2.78 9.42 2.78 7.6C2.78 5.89 3.8 4.79 5.32 4.27C5.76 4.11 6.03 3.94 6.39 3.71C7.32 3.09 8.43 2.68 10.45 2.68C13.28 2.68 15.08 4.28 15.08 6.77C15.08 9.19 13.55 10.47 10.8 10.47Z"
      />
      <g data-part="front">
        <path
          data-fill="paper"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          stroke="none"
          d="M13.55 14.93C9.92 14.93 7.72 12.93 7.72 9.48C7.72 6.01 10.12 3.78 13.64 3.78C15.81 3.78 17.51 4.63 18.71 5.87C21.17 6.1 23.12 7.73 23.12 10.4C23.12 13.23 21 14.93 17.87 14.93Z"
        />
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M13.55 12.95C11.14 12.95 9.7 11.76 9.7 9.48C9.7 7.18 11.19 5.76 13.64 5.76C15.33 5.76 16.94 6.52 17.65 7.77C19.85 7.78 21.14 8.6 21.14 10.4C21.14 12.12 20.01 12.95 17.87 12.95Z"
        />
      </g>
      <path
        data-part="strike"
        data-fill="ink"
        d="M7.07 14.11L4.86 16.58Q4.36 17.2 5.13 17.2H9.32Q10.04 17.2 9.59 17.74L6.93 20.54"
      />
      <path data-part="rain-left" opacity="0" d="M6.03 16.29L4.82 19.28" />
      <path data-part="rain-middle" opacity="0" d="M10.34 16.29L9.52 18.32" />
      <path data-part="rain-right" opacity="0" d="M17.78 16.29L16.57 19.28" />
    </AnimatedIcon>
  );
}

/** Electric cloud. */
export function CloudLightningIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-lightning-3">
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
