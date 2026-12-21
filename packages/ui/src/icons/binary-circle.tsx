import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Binary circle. */
export function BinaryCircleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="binary-circle">
      <g data-part="disc">
        <circle data-fill="solid" cx="12" cy="12" r="9.25" />
        <path
          data-part="left-zero"
          data-fill="cutout"
          d="M8.56 8.46C10.061 8.46 10.46 9.201 10.46 10.512V13.488C10.46 14.799 10.061 15.54 8.56 15.54S6.66 14.799 6.66 13.488V10.512C6.66 9.201 7.059 8.46 8.56 8.46Z"
        />
        <path
          data-part="left-one"
          data-fill="cutout"
          opacity="0"
          d="M6.86 10.02 8.19 8.97Q8.88 8.38 8.88 9.28V15.42M7.48 15.42h2.8"
        />
        <path
          data-part="right-zero"
          data-fill="cutout"
          opacity="0"
          d="M15.44 8.46C16.941 8.46 17.34 9.201 17.34 10.512V13.488C17.34 14.799 16.941 15.54 15.44 15.54S13.54 14.799 13.54 13.488V10.512C13.54 9.201 13.939 8.46 15.44 8.46Z"
        />
        <path
          data-part="right-one"
          data-fill="cutout"
          d="M13.74 10.02 15.07 8.97Q15.76 8.38 15.76 9.28V15.42M14.36 15.42h2.8"
        />
      </g>
    </AnimatedIcon>
  );
}
