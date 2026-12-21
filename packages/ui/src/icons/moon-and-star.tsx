import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Moon and star. */
export function MoonAndStarIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="moon-and-star">
      <path
        data-part="moon"
        data-fill="solid"
        d="M3.76 13.7C3.76 10.68 4.86 9.11 6.96 8.06C8.08 7.5 8.97 8.38 8.64 9.59C8.49 10.14 8.43 10.61 8.43 11.17C8.43 13.92 10.08 15.57 12.83 15.57C13.39 15.57 13.86 15.51 14.41 15.36C15.62 15.03 16.5 15.92 15.94 17.04C14.89 19.14 13.32 20.24 10.3 20.24C6.47 20.24 3.76 17.53 3.76 13.7Z"
      />
      <path
        data-part="star"
        data-fill="always"
        stroke="none"
        d="M16.335 4.476Q16.73 3.88 17.125 4.476L17.635 5.244Q17.906 5.652 18.377 5.783L19.265 6.031Q19.954 6.222 19.51 6.783L18.936 7.505Q18.632 7.888 18.653 8.377L18.692 9.298Q18.723 10.013 18.052 9.763L17.188 9.441Q16.73 9.27 16.272 9.441L15.408 9.763Q14.737 10.013 14.768 9.298L14.807 8.377Q14.828 7.888 14.524 7.505L13.95 6.783Q13.506 6.222 14.195 6.031L15.083 5.783Q15.554 5.652 15.825 5.244Z"
      />
      <path data-part="trail" opacity="0" d="M12.423 3.922A8.089 8.089 0 0 0 8.454 4.729" />
    </AnimatedIcon>
  );
}
