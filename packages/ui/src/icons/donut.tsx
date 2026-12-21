import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Donut. */
export function DonutIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="donut">
      <g data-part="rim">
        <path
          data-fill="solid"
          d="M19.792 16.7A9.1 9.1 0 1 1 9.938 3.137Q10.506 3.023 10.496 3.614L10.449 6.297Q10.439 6.904 9.894 7.104A5.33 5.33 0 1 0 16.006 15.516Q16.364 15.06 16.945 15.237L19.511 16.022Q20.076 16.194 19.792 16.7Z"
        />
      </g>
      <g data-part="slice">
        <path
          data-fill="solid"
          d="M14.37 3.214A9.1 9.1 0 0 1 21.088 12.461Q21.041 13.039 20.476 12.866L17.909 12.081Q17.329 11.904 17.287 11.326A5.33 5.33 0 0 0 14.275 7.18Q13.738 6.961 13.749 6.355L13.796 3.671Q13.806 3.081 14.37 3.214Z"
        />
      </g>
      <g data-part="low" opacity="0">
        <path data-fill="solid" d="M8.47 13.5V12.31" />
      </g>
      <g data-part="mid" opacity="0">
        <path data-fill="solid" d="M11.4 13.5V10.92" />
      </g>
      <g data-part="high" opacity="0">
        <path data-fill="solid" d="M14.37 13.5V9.54" />
      </g>
    </AnimatedIcon>
  );
}
