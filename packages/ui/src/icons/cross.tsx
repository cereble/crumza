import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cross. */
export function CrossIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cross">
      <path
        data-part="cross"
        data-fill="solid"
        d="M9.86 5.86C9.86 4.74 10.35 4.24 11.48 4.24H12.52C13.65 4.24 14.14 4.74 14.14 5.86V6.82C14.14 7.62 14.79 8.27 15.59 8.27H16.64C17.76 8.27 18.26 8.77 18.26 9.89V10.83C18.26 11.95 17.76 12.45 16.64 12.45H15.59C14.79 12.45 14.14 13.1 14.14 13.9V18.14C14.14 19.26 13.65 19.76 12.52 19.76H11.48C10.35 19.76 9.86 19.26 9.86 18.14V13.9C9.86 13.1 9.21 12.45 8.41 12.45H7.36C6.24 12.45 5.74 11.95 5.74 10.83V9.89C5.74 8.77 6.24 8.27 7.36 8.27H8.41C9.21 8.27 9.86 7.62 9.86 6.82Z"
      />
    </AnimatedIcon>
  );
}
