import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Package. */
export function PackageIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="package">
      <g data-part="parcel">
        <g data-part="lid">
          <path
            data-fill="surface"
            d="M3.49 8.16L10.13 4.64C11.59 3.87 12.41 3.87 13.87 4.64L20.51 8.16L13.88 11.72C12.42 12.5 11.58 12.5 10.12 11.72L3.49 8.16Z"
          />
          <path data-fill="cutout" d="M8.29 6.1L16.12 10.33" />
        </g>
        <path
          data-fill="solid"
          d="M3.49 8.16V14.13C3.49 16.1 3.94 16.94 5.74 17.92L10.12 20.29C11.58 21.08 12.42 21.08 13.88 20.29L18.26 17.92C20.06 16.94 20.51 16.1 20.51 14.13V8.16L13.88 11.72C12.42 12.5 11.58 12.5 10.12 11.72L3.49 8.16Z"
        />
        <path data-fill="cutout" d="M12 12.99V20.06" />
        <path data-fill="cutout" d="M16.23 11.12V13.98" />
        <g data-part="seal">
          <path
            data-fill="hole"
            stroke="none"
            d="M4.15 7.45L10.68 10.94C11.7 11.48 12.3 11.48 13.32 10.94L19.85 7.45Q20.63 7.04 20.63 8.07Q20.63 9.02 19.77 9.49L14.29 12.46C12.59 13.39 11.41 13.39 9.71 12.46L4.23 9.49Q3.37 9.02 3.37 8.07Q3.37 7.04 4.15 7.45Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
