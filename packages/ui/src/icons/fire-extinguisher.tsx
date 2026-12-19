import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Fire extinguisher. */
export function FireExtinguisherIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="fire-extinguisher">
      <g data-part="tank">
        <path
          data-fill="solid"
          d="M10.18 14.29C10.18 10.99 11.61 9.28 14.58 9.28C17.55 9.28 18.98 10.99 18.98 14.29V17.68C18.98 20.31 18.24 21.07 15.63 21.07H13.53C10.92 21.07 10.18 20.31 10.18 17.68Z"
        />
        <path data-fill="cutout" d="M12.93 13.57H16.23M12.93 16.95H16.23" />
        <path d="M14.58 9.28V5.62L20.54 7.82" />
      </g>
      <path data-part="lever" d="M14.58 5.62L20.12 2.62" />
      <g data-part="pipe">
        <path d="M14.58 5.62H12.3C7.4 5.62 5.4 7.59 5.4 11.42" />
        <path
          fill="currentColor"
          stroke="none"
          d="M4.55 11.32Q4.55 11 5.4 11Q6.25 11 6.25 11.32C6.25 12.67 7.63 13.98 7.63 14.69Q7.63 15.44 6.74 15.44H4.06Q3.17 15.44 3.17 14.69C3.17 13.98 4.55 12.67 4.55 11.32Z"
        />
      </g>
      <path
        data-part="mist"
        opacity="0"
        fill="currentColor"
        stroke="none"
        d="M5.4 17.53C6.46 17.53 6.46 19.56 6.46 20.68C6.46 22.33 4.34 22.33 4.34 20.68C4.34 19.56 4.34 17.53 5.4 17.53ZM3.19 17.05C4.08 17.62 3.36 19.09 2.78 19.96C2.06 21.04 .65 20.26 1.24 19.08C1.66 18.24 2.44 16.57 3.19 17.05ZM7.61 17.05C8.36 16.57 9.14 18.24 9.56 19.08C10.15 20.26 8.74 21.04 8.02 19.96C7.44 19.09 6.72 17.62 7.61 17.05Z"
      />
    </AnimatedIcon>
  );
}
