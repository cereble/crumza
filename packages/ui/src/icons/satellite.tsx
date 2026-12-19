import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Satellite. */
export function SatelliteIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="satellite">
      <g data-part="craft">
        <path d="M7.517 8.917L9.709 11.109M12.891 14.291L15.083 16.483" />
        <path data-fill="ink" d="M9.002 14.998L6.067 17.933" />
        <path
          data-fill="solid"
          d="M6.428 4.688L7.814 6.074Q9.087 7.347 7.814 8.62L7.22 9.214Q5.947 10.487 4.674 9.214L3.288 7.828Q2.016 6.555 3.288 5.282L3.882 4.688Q5.155 3.416 6.428 4.688Z"
        />
        <path
          data-fill="solid"
          d="M17.926 16.186L19.312 17.572Q20.584 18.845 19.312 20.118L18.718 20.712Q17.445 21.984 16.172 20.712L14.786 19.326Q13.513 18.053 14.786 16.78L15.38 16.186Q16.653 14.913 17.926 16.186Z"
        />
        <path
          data-fill="solid"
          d="M13.245 10.755C14.425 11.936 14.425 12.757 13.245 13.937L12.184 14.998C11.003 16.179 10.183 16.179 9.002 14.998S7.821 12.997 9.002 11.816L10.063 10.755C11.243 9.575 12.064 9.575 13.245 10.755Z"
        />
      </g>
      <g data-part="near">
        <path data-fill="ink" d="M14.638 7.071Q16.54 7.46 16.929 9.362" />
      </g>
      <g data-part="far">
        <path data-fill="ink" d="M15.825 3.225Q19.962 4.038 20.775 8.175" />
      </g>
    </AnimatedIcon>
  );
}
