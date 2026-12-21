import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Lightbulb. */
export function LightbulbIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="lightbulb">
      <g data-part="bulb">
        <path
          data-fill="solid"
          d="M12 2.86C16.29 2.86 18.9 5.43 18.9 9.29C18.9 12.56 16.76 13.49 15.78 15.73C15.36 16.69 14.99 16.86 13.32 16.86H10.68C9.01 16.86 8.64 16.69 8.22 15.73C7.24 13.49 5.1 12.56 5.1 9.29C5.1 5.43 7.71 2.86 12 2.86Z"
        />
        <path data-fill="cutout" d="M12 12.59V16.65" />
        <path data-fill="hole" stroke="none" d="M11.15 16.38H12.85V17.95H11.15Z" />
        <path data-fill="ink" d="M9.71 20.32Q12 21.02 14.29 20.32" />
      </g>
      <path data-part="left" data-fill="cutout" d="M12 12.59Q10.78 11.81 9.78 10.91" />
      <path data-part="right" data-fill="cutout" d="M12 12.59Q13.22 11.81 14.22 10.91" />
      <path data-part="glint" data-fill="cutout" d="M9.19 7.58C9.7 6.77 10.49 6.36 11.6 6.26" />
    </AnimatedIcon>
  );
}
