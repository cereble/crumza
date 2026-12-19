import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Lock keyhole. */
export function LockKeyholeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="lock-keyhole">
      <g data-part="body">
        <g data-part="shackle">
          <path data-fill="ink" d="M7.63 9.25V7.22C7.63 4.31 9.15 2.76 12 2.76S16.37 4.31 16.37 7.22V9.25" />
        </g>
        <path
          data-fill="solid"
          d="M9.18 9.48H14.82C18.47 9.48 19.73 10.74 19.73 14.39V16.35C19.73 20 18.47 21.26 14.82 21.26H9.18C5.53 21.26 4.27 20 4.27 16.35V14.39C4.27 10.74 5.53 9.48 9.18 9.48Z"
        />
        <g data-part="keyhole">
          <circle data-fill="hole" cx="12" cy="14.33" r="1.59" />
          <path data-fill="cutout" d="M12 15.92V18" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Padlock. */
export function LockKeyholeIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="lock-keyhole-2">
      <g data-part="shackle">
        <path data-fill="ink" d="M8.32 7.89V6.68C8.32 4.06 9.54 2.68 12 2.68S15.68 4.06 15.68 6.68V7.89" />
        <g data-part="lock">
          <path
            data-fill="solid"
            d="M12 7.55C17.15 7.55 19.42 9.65 19.42 14.54S17.15 21.53 12 21.53S4.58 19.43 4.58 14.54S6.85 7.55 12 7.55Z"
          />
          <g data-part="keyhole">
            <path
              data-fill="hole"
              d="M10.8 14.48A1.84 1.84 0 1 1 13.2 14.48L13.78 16.72Q14 17.54 13.1 17.54H10.9Q10 17.54 10.22 16.72Z"
            />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Keyhole circle. */
export function LockKeyholeIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="lock-keyhole-3">
      <g data-part="plate">
        <path
          data-fill="solid"
          d="M12 2.56C17.72 2.56 21.44 6.28 21.44 12S17.72 21.44 12 21.44S2.56 17.72 2.56 12S6.28 2.56 12 2.56Z"
        />
        <g data-part="keyhole">
          <path
            data-fill="hole"
            d="M9.98 11.98C9.24 11.41 8.88 10.67 8.88 9.68C8.88 7.85 10.12 6.61 12 6.61S15.12 7.85 15.12 9.68C15.12 10.67 14.76 11.41 14.02 11.98C13.47 12.4 13.31 12.94 13.56 13.69L14.05 15.16C14.61 16.84 14.22 17.41 12.66 17.41H11.34C9.78 17.41 9.39 16.84 9.95 15.16L10.44 13.69C10.69 12.94 10.53 12.4 9.98 11.98Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
