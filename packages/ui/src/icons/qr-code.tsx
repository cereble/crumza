import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** QR code. */
export function QrCodeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="qr-code">
      <g data-part="start">
        <path
          data-fill="solid"
          d="M5.85 3.45h1.5c1.78 0 2.4.62 2.4 2.4v1.5c0 1.78-.62 2.4-2.4 2.4H5.85c-1.78 0-2.4-.62-2.4-2.4v-1.5c0-1.78.62-2.4 2.4-2.4Z"
        />
        <circle data-fill="hole" cx="6.6" cy="6.6" r="1.55" stroke="none" />
      </g>
      <g data-part="end">
        <path
          data-fill="solid"
          d="M16.65 3.45h1.5c1.78 0 2.4.62 2.4 2.4v1.5c0 1.78-.62 2.4-2.4 2.4H16.65c-1.78 0-2.4-.62-2.4-2.4v-1.5c0-1.78.62-2.4 2.4-2.4Z"
        />
        <circle data-fill="hole" cx="17.4" cy="6.6" r="1.55" stroke="none" />
      </g>
      <g data-part="lower">
        <path
          data-fill="solid"
          d="M5.85 14.25h1.5c1.78 0 2.4.62 2.4 2.4v1.5c0 1.78-.62 2.4-2.4 2.4H5.85c-1.78 0-2.4-.62-2.4-2.4v-1.5c0-1.78.62-2.4 2.4-2.4Z"
        />
        <circle data-fill="hole" cx="6.6" cy="17.4" r="1.55" stroke="none" />
      </g>
      <g data-part="modules">
        <path
          data-fill="ink"
          d="M14.4 14.4h.01M14.4 20.4v-1.6q0-.9.9-.9H17q.9 0 .9-.9v-1.7q0-.9.9-.9h1.6M20.4 20.4h.01"
        />
      </g>
      <g data-part="reader" opacity="0">
        <path d="M9.3 12h5.4" />
      </g>
    </AnimatedIcon>
  );
}
