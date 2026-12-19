import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Hospital. */
export function HospitalIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="hospital">
      <path d="M2 14.04V18.29C2 20.52 2.72 21.24 4.95 21.24H8.6M15.4 21.24H19.05C21.28 21.24 22 20.52 22 18.29V14.04" />
      <g data-part="west">
        <path d="M6.15 10.04H5C2.73 10.04 2 10.77 2 13.04V17.34" />
      </g>
      <g data-part="east">
        <path d="M17.85 10.04H19C21.27 10.04 22 10.77 22 13.04V17.34" />
      </g>
      <path d="M6.15 11.95V21.24M17.85 11.95V21.24" />
      <path
        data-fill="solid"
        stroke="none"
        d="M6.15 12H17.85V16.4H6.15ZM6.15 16H8.44V21.24H6.15ZM15.56 16H17.85V21.24H15.56Z"
      />
      <g data-part="entry">
        <path data-fill="solid" stroke="none" d="M7.48 21.24H9.89V17.93Q9.89 16.4 11.42 16.4H12V15H7.48Z" />
        <path d="M8.5 21.24H9.89V17.93Q9.89 16.4 11.42 16.4H12.96" />
      </g>
      <g data-part="exit">
        <path data-fill="solid" stroke="none" d="M16.52 21.24H14.11V17.93Q14.11 16.4 12.58 16.4H12V15H16.52Z" />
        <path d="M15.5 21.24H14.11V17.93Q14.11 16.4 12.58 16.4H11.04" />
      </g>
      <g data-part="tower">
        <path
          data-fill="solid"
          d="M6.15 13.73V7.43C6.15 4.22 7.24 3.1 10.5 3.1H13.5C16.76 3.1 17.85 4.22 17.85 7.43V13.73"
        />
        <path data-fill="cutout" d="M9.56 8.88H14.44M12 6.44V11.32" />
      </g>
    </AnimatedIcon>
  );
}
