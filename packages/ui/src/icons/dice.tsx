import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Dice. */
export function DiceIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="dice">
      <g data-part="die">
        <path
          data-fill="solid"
          d="M9.25 4.15H14.75C18.54 4.15 19.85 5.46 19.85 9.25V14.75C19.85 18.54 18.54 19.85 14.75 19.85H9.25C5.46 19.85 4.15 18.54 4.15 14.75V9.25C4.15 5.46 5.46 4.15 9.25 4.15Z"
        />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="12" cy="12" r="1.44" />
      </g>
      <g data-part="descending">
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="8" cy="8" r="1.44" />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="16" cy="16" r="1.44" />
      </g>
      <g data-part="ascending">
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="16" cy="8" r="1.44" />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="8" cy="16" r="1.44" />
      </g>
    </AnimatedIcon>
  );
}
