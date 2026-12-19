import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Train. */
export function TrainIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="train">
      <g data-part="cab">
        <g data-part="left-track">
          <path data-fill="ink" d="M8.36 17.94 4.97 21.41" />
        </g>
        <g data-part="right-track">
          <path data-fill="ink" d="M15.64 17.94 19.03 21.41" />
        </g>
        <path
          data-fill="solid"
          d="M12 2.31C18.28 2.31 20.27 4.04 20.27 8.94V12.51C20.27 16.42 18.46 17.84 14.77 17.84H9.23C5.54 17.84 3.73 16.42 3.73 12.51V8.94C3.73 4.04 5.72 2.31 12 2.31Z"
        />
        <path
          data-fill="hole"
          d="M9.86 6.19H14.14C15.33 6.19 15.91 6.62 16.06 7.72L16.2 8.73C16.35 9.82 15.86 10.29 14.69 10.29H9.31C8.14 10.29 7.65 9.82 7.8 8.73L7.94 7.72C8.09 6.62 8.67 6.19 9.86 6.19Z"
        />
        <path data-fill="cutout" d="M8.06 14.07l1.38 .16M15.94 14.07l-1.38 .16" />
      </g>
    </AnimatedIcon>
  );
}

/** Steam train. */
export function TrainIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="train-2">
      <g data-part="steam">
        <path d="M16.35 2.3C15.79 1.7 15.06 1.6 14.09 2C13.12 2.4 12.35 2.29 11.76 1.67" />
      </g>
      <g data-part="loco">
        <g data-part="cab">
          <path
            data-fill="solid"
            d="M3.53 11.5V8.35C3.53 6.57 4.21 5.89 6.05 5.89H8.93C10.77 5.89 11.45 6.57 11.45 8.35V9.62H16.93C19.31 9.62 20.47 10.43 20.47 12.02C20.47 13.03 20 13.47 18.96 13.47H5.58C4.13 13.47 3.53 12.9 3.53 11.5Z"
          />
          <path data-fill="cutout" d="M7.12 9.58H7.86" />
          <path
            stroke="none"
            fill="currentColor"
            data-fill="always"
            d="M15.36 9.7L14.91 7.08C14.47 7.03 14.19 6.74 14.19 6.26C14.19 5.71 14.52 5.42 15.06 5.42H17.72C18.26 5.42 18.59 5.71 18.59 6.26C18.59 6.74 18.31 7.03 17.87 7.08L17.42 9.7Z"
          />
        </g>
        <circle data-fill="solid" cx="7.24" cy="19.42" r="2.18" />
        <circle data-fill="solid" cx="16.76" cy="19.42" r="2.18" />
        <g data-part="rod">
          <path d="M9.42 19.42H14.58" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Railway. */
export function TrainIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="train-3">
      <path d="M2.22 20.94H21.78" />
      <g data-part="link">
        <path d="M9.79 12.76H12.63" />
      </g>
      <g data-part="wagon">
        <circle data-fill="always" stroke="none" cx="6.02" cy="18.43" r="2.04" />
        <path
          data-fill="solid"
          d="M5.02 7.22H7.03C8.78 7.22 9.45 7.97 9.45 9.72V13.45C9.45 15.2 8.78 15.95 7.03 15.95H5.02C3.27 15.95 2.58 15.2 2.58 13.45V9.72C2.58 7.97 3.27 7.22 5.02 7.22Z"
        />
        <path data-fill="cutout" d="M6.02 10.91v1.29" />
      </g>
      <g data-part="engine">
        <g data-part="arm">
          <path d="M15.5 7.16 12.81 3.86Q12.17 3.08 11.16 2.84" />
          <g data-part="contact">
            <path d="M11.16 2.84H7.59" />
          </g>
        </g>
        <circle data-fill="always" stroke="none" cx="17.16" cy="18.43" r="2.04" />
        <path
          data-fill="solid"
          d="M12.97 10.04C12.97 8.04 13.72 7.22 15.57 7.22C17.24 7.22 18.48 7.83 19.46 9.55L20.44 11.27C21.09 12.41 21.35 13.02 21.35 13.86C21.35 15.28 20.63 15.95 19.02 15.95H15.59C13.7 15.95 12.97 15.22 12.97 13.34Z"
        />
        <path data-fill="cutout" d="M16.38 11.08 16.98 12.14" />
      </g>
    </AnimatedIcon>
  );
}
