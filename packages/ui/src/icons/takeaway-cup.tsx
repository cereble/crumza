import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Takeaway cup. */
export function TakeawayCupIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="takeaway-cup">
      <g data-part="cup">
        <path
          data-fill="solid"
          d="M5.05 7.25L6.55 18.16C6.85 20.36 7.85 21 10.1 21H13.9C16.15 21 17.15 20.36 17.45 18.16L18.95 7.25"
        />
        <path
          data-part="heart"
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M12 17.86C11.69 17.86 8.85 15.9 8.85 14.08C8.85 12.12 10.97 11.55 12 12.88C13.03 11.55 15.15 12.12 15.15 14.08C15.15 15.9 12.31 17.86 12 17.86Z"
        />
        <path data-fill="hole" stroke="none" d="M3.5 6.25H20.5L20.1 9.56H3.9Z" />
        <g data-part="lid">
          <path
            data-fill="solid"
            d="M5.75 7.25L6.14 5.2C6.45 3.57 7.34 3.25 9.13 3.25H14.87C16.66 3.25 17.55 3.57 17.86 5.2L18.25 7.25Z"
          />
          <path d="M3.45 7.25H20.55" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
