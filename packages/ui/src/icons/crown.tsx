import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Crown. */
export function CrownIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="crown">
      <g data-part="coronet">
        <path
          data-fill="solid"
          d="M4.84 13.96C4.42 11.53 3.26 9.07 3.26 7.45C3.26 6.07 4.14 5.89 5.35 6.96C8.1 9.39 8.29 9.33 9.88 6.22C11.39 3.27 12.61 3.27 14.12 6.22C15.71 9.33 15.9 9.39 18.65 6.96C19.86 5.89 20.74 6.07 20.74 7.45C20.74 9.07 19.58 11.53 19.16 13.96C18.83 15.89 18.17 16.48 12 16.48C5.83 16.48 5.17 15.89 4.84 13.96Z"
        />
        <g data-part="left-glint" opacity="0">
          <path
            data-fill="hole"
            stroke="none"
            fill="currentColor"
            d="M7.6 11.08Q7.89 10.23 8.18 11.08Q8.5 12.08 9.09 12.24Q9.92 12.55 9.09 12.86Q8.5 13.02 8.18 14.02Q7.89 14.87 7.6 14.02Q7.28 13.02 6.69 12.86Q5.86 12.55 6.69 12.24Q7.28 12.08 7.6 11.08Z"
          />
        </g>
        <g data-part="diamond">
          <path
            data-fill="hole"
            stroke="none"
            fill="currentColor"
            d="M11.23 9.61Q12 8.42 12.77 9.61L13.69 11.03Q14.03 11.56 13.69 12.09L12.77 13.51Q12 14.7 11.23 13.51L10.31 12.09Q9.97 11.56 10.31 11.03Z"
          />
        </g>
        <g data-part="right-glint" opacity="0">
          <path
            data-fill="hole"
            stroke="none"
            fill="currentColor"
            d="M15.82 11.08Q16.11 10.23 16.4 11.08Q16.72 12.08 17.31 12.24Q18.14 12.55 17.31 12.86Q16.72 13.02 16.4 14.02Q16.11 14.87 15.82 14.02Q15.5 13.02 14.91 12.86Q14.08 12.55 14.91 12.24Q15.5 12.08 15.82 11.08Z"
          />
        </g>
      </g>
      <g data-part="band">
        <path data-fill="ink" d="M5.86 19.68C7.82 20.3 16.18 20.3 18.14 19.68" />
      </g>
    </AnimatedIcon>
  );
}
