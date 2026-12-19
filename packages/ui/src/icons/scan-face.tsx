import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Scan face. */
export function ScanFaceIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="scan-face">
      <path
        data-part="brow"
        data-fill="ink"
        d="M3.18 8.28V7.48C3.18 4.28 4.28 3.18 7.48 3.18H8.28M15.72 3.18H16.52C19.72 3.18 20.82 4.28 20.82 7.48V8.28"
      />
      <path
        data-part="chin"
        data-fill="ink"
        d="M3.18 15.72V16.52C3.18 19.72 4.28 20.82 7.48 20.82H8.28M15.72 20.82H16.52C19.72 20.82 20.82 19.72 20.82 16.52V15.72"
      />
      <path data-part="left" data-fill="ink" d="M8.56 8.39Q8.3 9.5 8.56 10.61" />
      <path data-part="right" data-fill="ink" d="M15.44 8.39Q15.7 9.5 15.44 10.61" />
      <path data-part="grin" data-fill="ink" d="M8.55 14.72C9.47 15.96 10.52 16.48 12 16.48S14.53 15.96 15.45 14.72" />
    </AnimatedIcon>
  );
}

/** Face ID. */
export function ScanFaceIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="scan-face-2">
      <g data-part="phone">
        <path
          data-fill="solid"
          d="M10.05 2.28H13.95C17.58 2.28 18.88 3.58 18.88 7.21V16.79C18.88 20.42 17.58 21.72 13.95 21.72H10.05C6.42 21.72 5.12 20.42 5.12 16.79V7.21C5.12 3.58 6.42 2.28 10.05 2.28Z"
        />
        <path data-fill="cutout" d="M10.46 18.14H13.54" />
        <g data-part="face">
          <path data-part="left-eye" data-fill="cutout" d="M9.5 7.64V9.16" />
          <path data-part="right-eye" data-fill="cutout" d="M14.5 7.64V9.16" />
          <g data-part="smile">
            <path data-part="left-arc" data-fill="cutout" d="M12 13.56C10.97 13.56 10.01 12.82 9.12 12.14" />
            <g data-part="right-arc">
              <path data-fill="cutout" d="M12 13.56C13.03 13.56 13.99 12.82 14.88 12.14" />
              <path
                data-part="check-tip"
                opacity="0"
                data-fill="cutout"
                d="M14.88 12.14C15.77 11.46 16.84 10.71 17.86 10.11"
              />
            </g>
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Face in circle. */
export function ScanFaceIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="scan-face-3">
      <path data-part="upper-left" d="M2.3775 8.4977A10.24 10.24 0 0 1 8.4977 2.3775" />
      <path data-part="upper-right" d="M15.5023 2.3775A10.24 10.24 0 0 1 21.6225 8.4977" />
      <path data-part="lower-left" d="M8.4977 21.6225A10.24 10.24 0 0 1 2.3775 15.5023" />
      <path data-part="lower-right" d="M21.6225 15.5023A10.24 10.24 0 0 1 15.5023 21.6225" />
      <g data-part="head">
        <path
          data-fill="solid"
          d="M12 6.32C16.14 6.32 17.68 7.86 17.68 12C17.68 16.14 16.14 17.68 12 17.68C7.86 17.68 6.32 16.14 6.32 12C6.32 7.86 7.86 6.32 12 6.32Z"
        />
        <g data-part="gaze">
          <path data-fill="cutout" d="M9.91 9.86V10.88" />
          <path data-fill="cutout" data-part="wink" d="M14.09 9.86V10.88" />
          <path
            data-fill="cutout"
            d="M9.91 13.64C10.42 14.25 11.15 14.59 12 14.59C12.85 14.59 13.58 14.25 14.09 13.64"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
