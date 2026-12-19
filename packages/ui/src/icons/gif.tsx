import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** GIF. */
export function GifIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="gif">
      <path
        data-part="card"
        data-fill="solid"
        d="M6.55 4.12H17.45C20.8 4.12 21.89 5.21 21.89 8.56V15.44C21.89 18.79 20.8 19.88 17.45 19.88H6.55C3.2 19.88 2.11 18.79 2.11 15.44V8.56C2.11 5.21 3.2 4.12 6.55 4.12Z"
      />
      <path
        data-part="letter-g"
        data-fill="cutout"
        d="M9.02 9.34Q8.43 8.98 7.63 8.98C6 8.98 5.38 9.94 5.38 12C5.38 14.06 6 15.02 7.63 15.02Q8.59 15.02 9.25 14.61V12.4H8.28"
      />
      <path data-part="letter-i" data-fill="cutout" d="M12.55 9.04V14.96" />
      <path
        data-part="letter-f"
        data-fill="cutout"
        d="M15.85 14.96V10.3Q15.85 9.04 17.11 9.04H18.53M15.85 12.09H18.19"
      />
    </AnimatedIcon>
  );
}
