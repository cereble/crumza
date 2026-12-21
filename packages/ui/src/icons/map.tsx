import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Map. */
export function MapIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="map">
      <path
        data-part="west"
        data-fill="solid"
        d="M9.45 3.7375 5.15 5.35C3.13 6.11 2.6 6.67 2.6 8.85V16.66C2.6 19.03 3.47 19.54 5.62 18.736L9.45 17.3Z"
      />
      <path
        data-part="east"
        data-fill="solid"
        d="M14.55 20.2625 18.85 18.65C20.87 17.89 21.4 17.33 21.4 15.15V7.34C21.4 4.97 20.53 4.46 18.38 5.264L14.55 6.7Z"
      />
      <g data-part="centre">
        <path
          data-fill="paper"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          stroke="none"
          d="M7.65 1.32H15.25V19.7H16.35V22.68H8.75V4.3H7.65Z"
        />
        <path data-fill="solid" stroke="none" d="M8.75 4 15.25 6.438V20L8.75 17.562Z" />
        <path d="M8.75 4.47V17.47M15.25 6.53V19.53" />
        <path data-fill="cutout" d="M8.75 5.91V16.03M15.25 7.97V18.09" />
        <path d="M7.75 4.375Q8.75 4 9.75 4.375L14.25 6.063Q15.25 6.438 16.25 6.063M16.25 19.625Q15.25 20 14.25 19.625L9.75 17.937Q8.75 17.562 7.75 17.937" />
      </g>
    </AnimatedIcon>
  );
}
