import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Dashboard. */
export function LayoutDashboardIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="layout-dashboard">
      <g data-part="left">
        <path
          data-fill="solid"
          d="M2.32 6.26V4.4C2.32 3.025 2.855 2.49 4.23 2.49H7.6C8.975 2.49 9.51 3.025 9.51 4.4V6.26M2.32 17.74V19.6C2.32 20.975 2.855 21.51 4.23 21.51H7.6C8.975 21.51 9.51 20.975 9.51 19.6V17.74"
        />
        <g data-part="left-seam">
          <path d="M2.32 6.01V7.84M9.51 6.01V7.84M2.32 17.63V19.46M9.51 17.63V19.46" />
          <path data-fill="solid" stroke="none" d="M2.32 4.52H9.51V9.33H2.32ZM2.32 16.14H9.51V20.95H2.32Z" />
          <g data-part="left-split">
            <path
              data-fill="solid"
              d="M2.32 7.59V9.45C2.32 10.825 2.855 11.36 4.23 11.36H7.6C8.975 11.36 9.51 10.825 9.51 9.45V7.59M2.32 19.35V17.49C2.32 16.115 2.855 15.58 4.23 15.58H7.6C8.975 15.58 9.51 16.115 9.51 17.49V19.35"
            />
          </g>
        </g>
      </g>
      <g data-part="right">
        <path
          data-fill="solid"
          d="M14.49 6.26V4.4C14.49 3.025 15.025 2.49 16.4 2.49H19.77C21.145 2.49 21.68 3.025 21.68 4.4V6.26M14.49 17.74V19.6C14.49 20.975 15.025 21.51 16.4 21.51H19.77C21.145 21.51 21.68 20.975 21.68 19.6V17.74"
        />
        <g data-part="right-seam">
          <path d="M14.49 4.54V6.37M21.68 4.54V6.37M14.49 16.16V17.99M21.68 16.16V17.99" />
          <path data-fill="solid" stroke="none" d="M14.49 3.05H21.68V7.86H14.49ZM14.49 14.67H21.68V19.48H14.49Z" />
          <g data-part="right-split">
            <path
              data-fill="solid"
              d="M14.49 4.65V6.51C14.49 7.885 15.025 8.42 16.4 8.42H19.77C21.145 8.42 21.68 7.885 21.68 6.51V4.65M14.49 16.41V14.55C14.49 13.175 15.025 12.64 16.4 12.64H19.77C21.145 12.64 21.68 13.175 21.68 14.55V16.41"
            />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
