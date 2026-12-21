import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Shooting star. */
export function ShootingStarIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shooting-star">
      <path
        data-part="comet"
        data-fill="solid"
        d="M12.937 4.448C13.846 3.985 15.109 5.819 16.018 5.963C16.926 6.107 18.694 4.753 19.416 5.474C20.137 6.196 18.783 7.964 18.927 8.872C19.071 9.781 20.905 11.044 20.442 11.953C19.979 12.862 17.879 12.121 17.059 12.539C16.239 12.956 15.605 15.091 14.597 14.931C13.59 14.772 13.646 12.545 12.995 11.895C12.345 11.244 10.118 11.3 9.959 10.293C9.799 9.285 11.934 8.651 12.351 7.831C12.769 7.011 12.028 4.911 12.937 4.448Z"
      />
      <path data-part="upper-trail" d="M1.78 14.06Q3.05 11.85 5.53 10.62" />
      <path data-part="long-trail" d="M3.98 20.93Q5.57 17.88 9.04 15.93" />
      <path data-part="lower-trail" d="M10.58 21.76Q11.6 19.98 13.49 18.94" />
    </AnimatedIcon>
  );
}
