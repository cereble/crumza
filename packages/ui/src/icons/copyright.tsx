import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Copyright. */
export function CopyrightIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="copyright">
      <path data-part="line" opacity="0" d="M5.32 22.08H18.68" />
      <path
        data-part="rim"
        data-fill="solid"
        d="M12 3.42C17.18 3.42 20.58 6.82 20.58 12S17.18 20.58 12 20.58S3.42 17.18 3.42 12S6.82 3.42 12 3.42Z"
      />
      <path
        data-part="mark"
        data-fill="cutout"
        d="M15.72 8.94C14.94 8.04 13.87 7.61 12.48 7.61C9.79 7.61 8.42 9.11 8.42 12S9.79 16.39 12.48 16.39C13.87 16.39 14.94 15.96 15.72 15.06"
      />
    </AnimatedIcon>
  );
}
