import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Partnership. */
export function PartnershipIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="partnership">
      <g data-part="pass">
        <path
          data-part="heart"
          data-fill="solid"
          d="M12 4.78C10.48 2.15 8.13 3.12 8.13 5.39C8.13 7.17 9.71 8.48 11.43 9.62Q12 9.99 12.57 9.62C14.29 8.48 15.87 7.17 15.87 5.39C15.87 3.12 13.52 2.15 12 4.78Z"
        />
      </g>
      <g data-part="left">
        <path
          data-fill="solid"
          d="M3.63 13.74Q3.85 12.79 4.91 12.31L5.98 11.96Q7.42 11.39 8.81 11.72C10.44 12.09 10.75 12.96 10.32 14.84L9.5 18.4C9.09 20.14 8.17 20.65 6.28 20.22L5.65 20.07Q4.6 19.83 3.86 19.31L3.62 19.14Q2.55 18.44 2.92 16.81Z"
        />
        <path data-fill="cutout" d="M9.43 14.75L8.49 14.54Q7.25 14.25 6.4 14.99L6.08 15.28M8.72 17.86L7.6 17.6" />
      </g>
      <g data-part="right">
        <path
          data-fill="solid"
          d="M20.37 13.74Q20.15 12.79 19.09 12.31L18.02 11.96Q16.58 11.39 15.19 11.72C13.56 12.09 13.25 12.96 13.68 14.84L14.5 18.4C14.91 20.14 15.83 20.65 17.72 20.22L18.35 20.07Q19.4 19.83 20.14 19.31L20.38 19.14Q21.45 18.44 21.08 16.81Z"
        />
        <path
          data-fill="cutout"
          d="M14.57 14.75L15.51 14.54Q16.75 14.25 17.6 14.99L17.92 15.28M15.28 17.86L16.4 17.6"
        />
      </g>
    </AnimatedIcon>
  );
}
