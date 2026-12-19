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

/** Dashboard blocks. */
export function LayoutDashboardIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="layout-dashboard-2">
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

/** Dashboard window. */
export function LayoutDashboardIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="layout-dashboard-3">
      <g data-part="frame">
        <path
          data-fill="solid"
          d="M7.05 3.3H16.95C20.083 3.3 21.4 4.617 21.4 7.75V16.25C21.4 19.383 20.083 20.7 16.95 20.7H7.05C3.917 20.7 2.6 19.383 2.6 16.25V7.75C2.6 4.617 3.917 3.3 7.05 3.3Z"
        />
        <g data-part="rail">
          <path data-fill="cutout" strokeLinecap="butt" d="M8.46 3.3V20.7" />
          <path data-fill="cutout" stroke="none" strokeLinecap="butt" d="M8.46 2.21V4M8.46 20V21.79" />
        </g>
        <g data-part="row">
          <path data-part="joint" data-fill="cutout" strokeLinecap="butt" d="M8.46 9.54H21.4" />
          <path data-fill="cutout" stroke="none" strokeLinecap="butt" d="M21.18 9.54H22.42" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
