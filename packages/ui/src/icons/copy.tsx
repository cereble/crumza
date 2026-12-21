import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Copy. */
export function CopyIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="copy">
      <g data-part="original">
        <path d="M9.5 3C15.07 3 16 3.93 16 9.5S15.07 16 9.5 16S3 15.07 3 9.5S3.93 3 9.5 3Z" />
      </g>
      <g data-part="duplicate">
        <path data-fill="surface" d="M14.5 8C20.07 8 21 8.93 21 14.5S20.07 21 14.5 21S8 20.07 8 14.5S8.93 8 14.5 8Z" />
        <g data-part="stamp" opacity="0">
          <path
            data-fill="cutout"
            d="M11.35 14.65Q12.15 15.55 12.92 16.21C13.28 16.52 13.6 16.5 13.96 16.13Q15.97 14.02 17.63 12.51"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
