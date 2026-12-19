import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Shield check. */
export function ShieldCheckIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shield-check">
      <g data-part="shield">
        <path
          data-fill="solid"
          d="M3.73 9.04C3.73 6.35 3.93 5.16 6.47 4.92C9.96 4.59 10.33 2.94 12 2.94S14.04 4.59 17.53 4.92C20.07 5.16 20.27 6.35 20.27 9.04C20.27 14.04 19.05 16.98 13.99 20.24Q12 21.56 10.01 20.24C4.95 16.98 3.73 14.04 3.73 9.04Z"
        />
        <path
          data-part="shackle"
          data-fill="cutout"
          opacity="0"
          d="M9.8 11.48V9.97C9.8 8.69 10.6 7.94 12 7.94S14.2 8.69 14.2 9.97V11.48"
        />
        <path
          data-part="case"
          data-fill="cutout"
          opacity="0"
          d="M8.45 11.48V13.6C8.45 15.24 8.92 15.8 10.16 15.8M13.84 15.8C15.08 15.8 15.55 15.24 15.55 13.6V11.48"
        />
        <path data-part="short" data-fill="cutout" d="M8.2 12.05L10.8 14.65" />
        <path data-part="long" data-fill="cutout" d="M10.8 14.65L15.82 9.63" />
      </g>
    </AnimatedIcon>
  );
}

/** Verification seal. */
export function ShieldCheckIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shield-check-2">
      <path
        data-part="seal"
        data-fill="solid"
        d="M12 2C13.36 2 14.2 3.14 15.46 3.66C16.71 4.18 18.11 3.97 19.07 4.93C20.03 5.89 19.82 7.29 20.34 8.54C20.86 9.8 22 10.64 22 12C22 13.36 20.86 14.2 20.34 15.46C19.82 16.71 20.03 18.11 19.07 19.07C18.11 20.03 16.71 19.82 15.46 20.34C14.2 20.86 13.36 22 12 22C10.64 22 9.8 20.86 8.54 20.34C7.29 19.82 5.89 20.03 4.93 19.07C3.97 18.11 4.18 16.71 3.66 15.46C3.14 14.2 2 13.36 2 12C2 10.64 3.14 9.8 3.66 8.54C4.18 7.29 3.97 5.89 4.93 4.93C5.89 3.97 7.29 4.18 8.54 3.66C9.8 3.14 10.64 2 12 2Z"
      />
      <path
        data-part="emblem"
        data-fill="hole"
        d="M12 5.92C13.12 5.92 13.86 7.1 15.52 7.61C17.02 8.07 17.53 8.55 17.53 10.4C17.53 13.83 16.58 15.66 13.24 17.73Q12 18.5 10.76 17.73C7.42 15.66 6.47 13.83 6.47 10.4C6.47 8.55 6.98 8.07 8.48 7.61C10.14 7.1 10.88 5.92 12 5.92Z"
      />
      <path data-part="short-arm" d="M11.35 13.35L9.75 11.75" />
      <path data-part="long-arm" d="M11.35 13.35L14.12 10.58" />
    </AnimatedIcon>
  );
}

/** Approval mark. */
export function ShieldCheckIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shield-check-3">
      <path
        data-part="guard"
        data-fill="solid"
        d="M3.08 9.04C3.08 6.44 3.24 5.36 5.61 5.01C8.34 4.61 9.2 3.1 10.82 3.1S13.3 4.61 16.03 5.01C18.4 5.36 18.56 6.44 18.56 9.04C18.56 14.41 17.21 17.02 12.54 20.31Q10.82 21.55 9.1 20.31C4.43 17.02 3.08 14.41 3.08 9.04Z"
      />
      <g data-part="tick">
        <path
          data-fill="paper"
          stroke="none"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M5.81 13.17A2.19 2.19 0 0 1 8.91 10.07L10.66 11.82 14.55 7.93A2.19 2.19 0 0 1 17.65 11.03L12.21 16.47A2.19 2.19 0 0 1 9.11 16.47Z"
        />
        <path
          data-part="channel"
          data-fill="paper"
          stroke="none"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M14.44 8.04 19.1 3.38A2.19 2.19 0 0 1 22.2 6.48L17.54 11.14A2.19 2.19 0 0 1 14.44 8.04Z"
        />
        <path d="M7.36 11.62 10.17 14.43Q10.66 14.92 11.15 14.43L16.1 9.48" />
        <path data-part="tip" d="M15.99 9.59 20.65 4.93" />
      </g>
    </AnimatedIcon>
  );
}
