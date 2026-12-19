import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Translate. */
export function TranslateIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="translate">
      <path
        data-part="source"
        data-fill="ink"
        d="M3.04 5.26H12.66M7.41 3.23Q7.78 3.93 7.86 5.26M11.09 5.26C10.29 7.61 7.16 10.05 3.74 10.95M4.81 8.08C6.55 8.8 8.69 10.38 11.96 10.95"
      />
      <path
        data-part="translation"
        data-fill="ink"
        d="M11.99 20.85L15.15 14.43C15.82 13.02 17.18 13.02 17.85 14.43L21.01 20.85M13.15 18.49H19.85"
      />
    </AnimatedIcon>
  );
}
