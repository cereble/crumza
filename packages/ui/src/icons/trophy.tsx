import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Trophy. */
export function TrophyIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="trophy">
      <g data-part="cup">
        <path d="M7.46 6.8H4.43C3.14 6.8 2.47 7.35 2.64 8.61C3.03 11.3 4.96 13.02 8.7 13.36M16.54 6.8H19.57C20.86 6.8 21.53 7.35 21.36 8.61C20.97 11.3 19.04 13.02 15.3 13.36" />
        <path data-fill="ink" d="M12 15V20.41" />
        <path
          fill="currentColor"
          stroke="none"
          d="M7.34 21.19C7.59 19.97 8.49 19.48 10.22 19.48H13.78C15.51 19.48 16.41 19.97 16.66 21.19Q16.84 22 15.82 22H8.18Q7.16 22 7.34 21.19Z"
        />
        <path
          data-fill="surface"
          d="M9 4.19H15C17.19 4.19 17.62 4.82 17.52 6.88C17.28 12.08 15.86 15.55 12 15.55C8.14 15.55 6.72 12.08 6.48 6.88C6.38 4.82 6.81 4.19 9 4.19Z"
        />
      </g>
      <path
        data-part="badge"
        data-fill="hole"
        stroke="none"
        fill="currentColor"
        d="M11.651 6.514Q12 5.73 12.349 6.514L12.758 7.434Q12.993 7.963 13.569 8.023L14.571 8.128Q15.424 8.218 14.786 8.791L14.038 9.465Q13.607 9.852 13.728 10.419L13.937 11.403Q14.116 12.242 13.373 11.813L12.501 11.31Q12 11.02 11.499 11.31L10.627 11.813Q9.884 12.242 10.063 11.403L10.272 10.419Q10.393 9.852 9.962 9.465L9.214 8.791Q8.576 8.218 9.429 8.128L10.431 8.023Q11.007 7.963 11.242 7.434Z"
      />
    </AnimatedIcon>
  );
}
