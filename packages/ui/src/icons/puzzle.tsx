import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Puzzle. */
export function PuzzleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="puzzle">
      <g data-part="pair">
        <path
          data-part="tab"
          data-fill="solid"
          d="M11.87 5.91H10.87C9.06 5.91 10.58 3.09 8.02 3.09C5.36 3.09 7.11 5.71 5.54 6.14Q4.62 6.54 4.62 8.49V15.3Q4.62 18.09 7.15 18.09H11.87V14.98C11.87 13.72 12.39 14.34 13.12 14.34C15.56 14.34 15.56 9.66 13.12 9.66C12.39 9.66 11.87 10.28 11.87 9.02V5.91Z"
        />
        <g data-part="socket">
          <path
            data-fill="solid"
            stroke="none"
            d="M11.87 5.91H16.85Q19.38 5.91 19.38 8.7V15.51Q19.38 17.46 18.46 17.86C16.89 18.29 18.64 20.91 15.98 20.91C13.42 20.91 14.94 18.09 13.13 18.09H11.87V14.98C11.87 13.72 12.39 14.34 13.12 14.34C15.56 14.34 15.56 9.66 13.12 9.66C12.39 9.66 11.87 10.28 11.87 9.02V5.91Z"
          />
          <path
            strokeLinecap="butt"
            d="M11.87 5.91H16.85Q19.38 5.91 19.38 8.7V15.51Q19.38 17.46 18.46 17.86C16.89 18.29 18.64 20.91 15.98 20.91C13.42 20.91 14.94 18.09 13.13 18.09H11.87"
          />
          <path
            data-fill="cutout"
            d="M11.87 18.09V14.98C11.87 13.72 12.39 14.34 13.12 14.34C15.56 14.34 15.56 9.66 13.12 9.66C12.39 9.66 11.87 10.28 11.87 9.02V5.91"
          />
          <path data-fill="hole" stroke="none" d="M11.02 4.73H12.72V5.98H11.02ZM11.02 18.02H12.72V19.27H11.02Z" />
        </g>
      </g>
      <g data-part="snap" opacity="0">
        <path d="M16.89 3.08L17.41 1.92M19.83 4.23L21.06 3.44" />
      </g>
    </AnimatedIcon>
  );
}
