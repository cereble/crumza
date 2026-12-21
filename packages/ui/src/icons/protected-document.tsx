import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Protected document. */
export function ProtectedDocumentIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="protected-document">
      <g data-part="sheet">
        <path
          data-fill="solid"
          stroke="none"
          d="M8.84 21.1H7.57C3.85 21.1 2.63 19.95 2.63 15.93V9.45C2.63 7.42 2.91 6.93 4.18 5.66L5.97 3.87C6.78 3.06 7.41 2.77 9.3 2.77H11.92C15.21 2.77 16.59 3.91 16.8 6.91L16.86 7.76C13.99 7.96 12.16 8.92 11.48 11.84C10.96 14.08 9.75 13.5 9.75 17.9V20.56C9.75 21.55 9.56 21.95 8.84 21.95Z"
        />
        <path d="M8.84 21.1H7.57C3.85 21.1 2.63 19.95 2.63 15.93V9.45C2.63 7.42 2.91 6.93 4.18 5.66L5.97 3.87C6.78 3.06 7.41 2.77 9.3 2.77H11.92C15.21 2.77 16.59 3.91 16.8 6.91" />
        <path data-fill="cutout" strokeLinecap="butt" d="M7.89 2.93V5.27C7.89 7.3 7.39 7.86 5.37 7.86H2.86" />
        <path data-fill="cutout" stroke="none" strokeLinecap="butt" d="M7.89 3.34V1.89M3.53 7.86H1.74" />
        <g data-part="middle">
          <path data-fill="cutout" d="M6.37 11.92H9.21" />
        </g>
        <g data-part="last">
          <path data-fill="cutout" d="M6.37 16.35H7.62" />
        </g>
      </g>
      <g data-part="lock">
        <path d="M14.27 15.1V14.2C14.27 11.84 15.03 10.95 16.82 10.95S19.37 11.84 19.37 14.2V15.1" />
        <path
          data-fill="solid"
          d="M15.6 15.21H18.04C20.61 15.21 21.45 15.89 21.45 18.21C21.45 20.53 20.61 21.21 18.04 21.21H15.6C13.03 21.21 12.19 20.53 12.19 18.21C12.19 15.89 13.03 15.21 15.6 15.21Z"
        />
        <g data-part="key">
          <path data-fill="cutout" d="M16.82 17.81V18.61" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
