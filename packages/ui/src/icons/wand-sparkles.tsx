import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Wand sparkles, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function WandSparklesIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wand-sparkles">
      <g data-part="whirl">
        <path d="M2.5 10a8.5 8.5 0 0 1 5-4M17.5 18a8.5 8.5 0 0 1-5 4" />
      </g>
      <g data-part="flare">
        <path d="M21.77 2.23L22.9 1.1" />
        <path d="M21.77 8.17L22.9 9.3" />
        <path d="M15.83 8.17L14.7 9.3" />
        <path d="M15.83 2.23L14.7 1.1" />
      </g>
      <g data-part="wand">
        <path
          data-fill="solid"
          d="M6.41 19.99L15.99 10.41A1 1 0 0 0 15.99 8.99L15.01 8.01A1 1 0 0 0 13.59 8.01L4.01 17.59A1 1 0 0 0 4.01 19.01L4.99 19.99A1 1 0 0 0 6.41 19.99z"
        />
        <path data-fill="cutout" d="M11.9 9.7l2.4 2.4" />
      </g>
      <g data-part="big">
        <path
          data-fill="solid"
          d="M18.8 2.4Q19.36 4.64 21.6 5.2Q19.36 5.76 18.8 8Q18.24 5.76 16 5.2Q18.24 4.64 18.8 2.4z"
        />
      </g>
      <g data-part="twinkle-1">
        <path d="M8.5 4.2v2.6M7.2 5.5h2.6" />
      </g>
      <g data-part="twinkle-2">
        <path d="M19.5 12.8v2.4M18.3 14h2.4" />
      </g>
    </AnimatedIcon>
  );
}

/** Wand sparkles 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function WandSparklesIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wand-sparkles-2">
      <g data-part="burst">
        <path d="M15.91 -0.06L14.97 -1.35" />
        <path d="M21.09 -0.06L22.03 -1.35" />
        <path d="M22.68 4.86L24.21 5.35" />
        <path d="M18.5 7.9L18.5 9.5" />
        <path d="M14.32 4.86L12.79 5.35" />
      </g>
      <g data-part="twinkle-1">
        <path d="M5.5 6.7v2.6M4.2 8h2.6" />
      </g>
      <g data-part="twinkle-2">
        <path d="M19.5 16.3v2.4M18.3 17.5h2.4" />
      </g>
      <g data-part="wand">
        <path d="M12.94 12.21 4.5 20.5" />
        <g data-part="star">
          <path
            data-fill="solid"
            d="M16 2.8L17.35 6.14L20.95 6.39L18.19 8.71L19.06 12.21L16 10.3L12.94 12.21L13.81 8.71L11.05 6.39L14.65 6.14z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Wand sparkles 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function WandSparklesIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wand-sparkles-3">
      <g data-part="burst">
        <path d="M10.09 10.4L8.02 9.2" />
        <path d="M10.9 9.59L9.7 7.52" />
        <path d="M12 9.3L12 6.9" />
        <path d="M13.1 9.59L14.3 7.52" />
        <path d="M13.91 10.4L15.98 9.2" />
      </g>
      <g data-part="big">
        <path data-fill="solid" d="M6 3.4Q6.52 5.48 8.6 6Q6.52 6.52 6 8.6Q5.48 6.52 3.4 6Q5.48 5.48 6 3.4z" />
      </g>
      <g data-part="twinkle">
        <path d="M11.5 2.3v2.4M10.3 3.5h2.4" />
      </g>
      <g data-part="hat">
        <path data-fill="solid" d="M7.5 20.5V13a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v7.5" />
        <path d="M4 20.5h16" />
        <path data-fill="cutout" d="M7.5 17h9" />
      </g>
      <g data-part="wand">
        <path
          data-fill="solid"
          d="M18.94 2.58L15.08 6.44A0.8 0.8 0 0 0 15.08 7.58L15.92 8.42A0.8 0.8 0 0 0 17.06 8.42L20.92 4.56A0.8 0.8 0 0 0 20.92 3.42L20.08 2.58A0.8 0.8 0 0 0 18.94 2.58z"
        />
        <path data-fill="cutout" d="M16.07 5.45l1.98 1.98" />
      </g>
    </AnimatedIcon>
  );
}
