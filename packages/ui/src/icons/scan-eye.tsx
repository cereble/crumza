import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Scan eye. */
export function ScanEyeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="scan-eye">
      <path
        data-part="left"
        data-fill="ink"
        d="M4.24 5.4V5.04Q4.24 2.68 6.6 2.68H8.06M4.24 18.6V18.96Q4.24 21.32 6.6 21.32H8.06"
      />
      <path
        data-part="right"
        data-fill="ink"
        d="M19.76 5.4V5.04Q19.76 2.68 17.4 2.68H15.94M19.76 18.6V18.96Q19.76 21.32 17.4 21.32H15.94"
      />
      <path
        data-fill="solid"
        d="M4.48 12C4.48 10.55 7.47 7.28 12 7.28S19.52 10.55 19.52 12S16.53 16.72 12 16.72S4.48 13.45 4.48 12Z"
      />
      <path
        data-part="pupil"
        data-fill="hole"
        stroke="none"
        fill="currentColor"
        d="M12 10.24a1.76 1.76 0 1 1 0 3.52a1.76 1.76 0 1 1 0-3.52Z"
      />
    </AnimatedIcon>
  );
}

/** Iris scan. */
export function ScanEyeIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="scan-eye-2">
      <path
        data-fill="solid"
        d="M6.7 12C6.7 10.95 8.75 7.77 12 7.77S17.3 10.95 17.3 12S15.25 16.23 12 16.23S6.7 13.05 6.7 12Z"
      />
      <path data-fill="hole" fill="currentColor" stroke="none" d="M12 10.5a1.5 1.5 0 1 1 0 3a1.5 1.5 0 1 1 0-3Z" />
      <path
        data-part="scope"
        data-fill="ink"
        d="M5.65 5.45C3.92 7.05 2.85 9.1 2.85 12S3.92 16.95 5.65 18.55M18.35 5.45C20.08 7.05 21.15 9.1 21.15 12S20.08 16.95 18.35 18.55"
      />
      <path data-part="sights" d="M12 2.45V4.49M12 19.51V21.55" />
    </AnimatedIcon>
  );
}

/** Eye on phone. */
export function ScanEyeIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="scan-eye-3">
      <g data-part="phone">
        <path
          data-fill="solid"
          d="M9.85 2.9H14.15C17.84 2.9 19.5 4.56 19.5 8.25V15.75C19.5 19.44 17.84 21.1 14.15 21.1H9.85C6.16 21.1 4.5 19.44 4.5 15.75V8.25C4.5 4.56 6.16 2.9 9.85 2.9Z"
        />
        <path data-fill="cutout" d="M10.35 18.23h3.3" />
      </g>
      <g data-part="eye">
        <path
          data-fill="hole"
          d="M7.6 11.1C8.47 9.15 9.8 7.56 12 7.56S15.53 9.15 16.4 11.1C15.53 13.05 14.2 14.64 12 14.64S8.47 13.05 7.6 11.1Z"
        />
      </g>
      <g data-part="pupil">
        <circle data-fill="always" stroke="none" cx="12" cy="11.1" r="1.2" />
      </g>
    </AnimatedIcon>
  );
}
