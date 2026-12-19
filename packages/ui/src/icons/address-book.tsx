import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Address book. */
export function AddressBookIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="address-book">
      <path
        data-fill="solid"
        d="M10.15 2.15H15.75C20 2.15 21.45 3.6 21.45 7.85V16.15C21.45 20.4 20 21.85 15.75 21.85H10.15C5.9 21.85 4.45 20.4 4.45 16.15V7.85C4.45 3.6 5.9 2.15 10.15 2.15Z"
      />
      <g data-part="rings">
        <path
          data-fill="hole"
          stroke="none"
          d="M2.45 5.85H5.81a2.15 2.15 0 0 1 0 4.3H2.45ZM2.45 13.85H5.81a2.15 2.15 0 0 1 0 4.3H2.45Z"
        />
        <path data-fill="solid" d="M2.68 8H5.81M2.68 16H5.81" />
      </g>
      <g data-part="portrait">
        <path
          data-part="head"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M12.1 9.13C12.1 7.72 12.83 6.95 14.25 6.95S16.4 7.72 16.4 9.13S15.67 11.32 14.25 11.32S12.1 10.54 12.1 9.13Z"
        />
        <path data-fill="cutout" d="M10.93 16.68C11.06 13.74 17.44 13.74 17.57 16.68" />
      </g>
      <path data-part="name" data-fill="cutout" opacity="0" d="M12.21 18.03H16.29" />
    </AnimatedIcon>
  );
}
