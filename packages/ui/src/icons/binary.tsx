import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Binary. */
export function BinaryIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="binary">
      <path data-part="high" data-fill="ink" d="M5.27 5.87L6.54 4.65Q7.45 3.75 7.45 5.08V9.87M5.64 9.87H8.52" />
      <path
        data-part="upper"
        data-fill="ink"
        d="M16.95 4.23C18.8 4.23 19.39 4.86 19.39 6.67V7.43C19.39 9.24 18.8 9.87 16.95 9.87S14.51 9.24 14.51 7.43V6.67C14.51 4.86 15.1 4.23 16.95 4.23Z"
      />
      <path
        data-part="lower"
        data-fill="ink"
        d="M7.05 14.13C8.9 14.13 9.49 14.76 9.49 16.57V17.33C9.49 19.14 8.9 19.77 7.05 19.77S4.61 19.14 4.61 17.33V16.57C4.61 14.76 5.2 14.13 7.05 14.13Z"
      />
      <path
        data-part="low"
        data-fill="ink"
        d="M15.17 15.77L16.44 14.55Q17.35 13.65 17.35 14.98V19.77M15.54 19.77H18.42"
      />
    </AnimatedIcon>
  );
}

/** Binary circle. */
export function BinaryIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="binary-2">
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

/** Binary file. */
export function BinaryIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="binary-3">
      <g data-part="sheet">
        <path
          data-fill="solid"
          d="M3.65 8.51C3.65 4.22 4.9 2.78 9.19 2.78H14.1C15.31 2.78 15.83 3.07 16.7 3.94L19.19 6.43C20.06 7.30 20.35 7.82 20.35 9.03V15.49C20.35 19.94 19.1 21.22 14.81 21.22H9.19C4.9 21.22 3.65 19.94 3.65 15.49Z"
        />
        <path data-fill="cutout" d="M13.75 3.76V4.83C13.75 7.36 14.51 8.06 17.04 8.06H19.29" />
        <path data-part="one" data-fill="cutout" d="M7.67 12.91l.91-.9q.67-.58.67.25V17.31" />
        <path
          data-part="zero"
          data-fill="cutout"
          d="M15 11.6C16.488 11.6 16.86 12.288 16.86 13.46V15.54C16.86 16.712 16.488 17.4 15 17.4S13.14 16.712 13.14 15.54V13.46C13.14 12.288 13.512 11.6 15 11.6Z"
        />
      </g>
    </AnimatedIcon>
  );
}
