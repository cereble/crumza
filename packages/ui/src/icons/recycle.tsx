import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Recycle. */
export function RecycleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="recycle">
      <g data-part="crest">
        <path data-fill="ink" d="M8.38 6.794L9.71 4.49C10.807 2.59 13.193 2.59 14.29 4.49L16.12 7.66" />
        <path data-fill="solid" d="M13.17 7.51L15.48 8.13Q16.59 8.43 16.89 7.32L17.51 5.01" />
      </g>
      <g data-part="return">
        <path
          data-fill="ink"
          d="M19.029 12.698L20.359 15.002C21.456 16.902 20.263 18.968 18.069 18.968L14.409 18.968"
        />
        <path data-fill="solid" d="M16.014 16.488L14.322 18.179Q13.507 18.99 14.318 19.805L16.009 21.497" />
      </g>
      <g data-part="rise">
        <path data-fill="ink" d="M8.591 18.968L5.931 18.968C3.737 18.968 2.544 16.902 3.641 15.002L5.471 11.832" />
        <path data-fill="solid" d="M6.816 14.462L6.198 12.151Q5.903 11.04 4.792 11.335L2.481 11.953" />
      </g>
    </AnimatedIcon>
  );
}
