import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Tree. */
export function TreeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="tree">
      <g data-part="trunk">
        <path d="M12 21.18V16.75" />
        <g data-part="crown">
          <path
            data-fill="solid"
            d="M12 16.75C10.84 17.24 9.84 17.35 8.82 17.35C5.78 17.35 4.04 15.44 4.04 12.36C4.04 9.92 5 8.33 6.79 7.4C7.24 4.32 8.94 2.8 12 2.8C15.06 2.8 16.76 4.32 17.21 7.4C19 8.33 19.96 9.92 19.96 12.36C19.96 15.44 18.22 17.35 15.18 17.35C14.16 17.35 13.16 17.24 12 16.75Z"
          />
          <path d="M12 16.75V13.86" />
          <path data-fill="cutout" d="M12 13.86V6.14M12 12.71Q10.16 12.27 8.38 10.55M12 10.98Q13.8 10.48 15.19 9.28" />
        </g>
      </g>
      <path
        data-part="leaf"
        data-fill="always"
        opacity="0"
        stroke="none"
        d="M17.77 11.22C17.58 9.45 18.2 8.41 19.91 8.17Q20.28 8.11 20.3 8.55C20.37 10.27 19.61 11.31 18.09 11.5Q17.8 11.53 17.77 11.22Z"
      />
    </AnimatedIcon>
  );
}
