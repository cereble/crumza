import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Dashboard blocks. */
export function DashboardBlocksIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="dashboard-blocks">
      <path
        data-part="lead"
        data-fill="solid"
        d="M4.435 3.35H8.765C10.286 3.35 10.925 3.989 10.925 5.51V7.69C10.925 9.211 10.286 9.85 8.765 9.85H4.435C2.914 9.85 2.275 9.211 2.275 7.69V5.51C2.275 3.989 2.914 3.35 4.435 3.35Z"
      />
      <path
        data-part="east"
        data-fill="solid"
        d="M17.385 3.35H19.565C21.086 3.35 21.725 3.989 21.725 5.51V7.69C21.725 9.211 21.086 9.85 19.565 9.85H17.385C15.864 9.85 15.225 9.211 15.225 7.69V5.51C15.225 3.989 15.864 3.35 17.385 3.35Z"
      />
      <path
        data-part="trail"
        data-fill="solid"
        d="M15.235 14.15H19.565C21.086 14.15 21.725 14.789 21.725 16.31V18.49C21.725 20.011 21.086 20.65 19.565 20.65H15.235C13.714 20.65 13.075 20.011 13.075 18.49V16.31C13.075 14.789 13.714 14.15 15.235 14.15Z"
      />
      <path
        data-part="west"
        data-fill="solid"
        d="M4.435 14.15H6.615C8.136 14.15 8.775 14.789 8.775 16.31V18.49C8.775 20.011 8.136 20.65 6.615 20.65H4.435C2.914 20.65 2.275 20.011 2.275 18.49V16.31C2.275 14.789 2.914 14.15 4.435 14.15Z"
      />
    </AnimatedIcon>
  );
}
