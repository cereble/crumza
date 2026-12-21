import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Face ID. */
export function FaceIdIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="face-id">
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
