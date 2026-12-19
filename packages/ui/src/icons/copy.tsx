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

/** Clipboard. */
export function CopyIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="copy-2">
      <g data-part="pad">
        <path
          data-fill="solid"
          d="M16.26 4.82C18.98 5.16 19.83 6.77 19.83 10.16V15.7C19.83 19.83 18.51 21.2 14.33 21.2H9.67C5.49 21.2 4.17 19.83 4.17 15.7V10.16C4.17 6.77 5.02 5.16 7.74 4.82"
        />
        <path data-part="title" data-fill="cutout" d="M8.42 11.76H15.58" />
        <path data-part="imprint" opacity="0" data-fill="cutout" d="M8.42 11.76H15.58" />
        <path data-part="caption" data-fill="cutout" d="M8.42 16.1H12.37" />
        <g data-part="clasp">
          <path
            data-fill="knockout"
            d="M10.56 2.52H13.44C15.35 2.52 16.05 3.15 16.05 4.72S15.35 6.92 13.44 6.92H10.56C8.65 6.92 7.95 6.29 7.95 4.72S8.65 2.52 10.56 2.52Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Duplicate text. */
export function CopyIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="copy-3">
      <g data-part="source">
        <path d="M7.45 2.6H12.15C15.55 2.6 16.65 3.7 16.65 7.1V12.7C16.65 16.1 15.55 17.2 12.15 17.2H7.45C4.05 17.2 2.95 16.1 2.95 12.7V7.1C2.95 3.7 4.05 2.6 7.45 2.6Z" />
      </g>
      <g data-part="reprint">
        <path
          data-fill="surface"
          d="M11.85 6.8H16.55C19.95 6.8 21.05 7.9 21.05 11.3V16.9C21.05 20.3 19.95 21.4 16.55 21.4H11.85C8.45 21.4 7.35 20.3 7.35 16.9V11.3C7.35 7.9 8.45 6.8 11.85 6.8Z"
        />
        <path data-part="heading" data-fill="cutout" d="M10.95 10.56H17.45" />
        <path data-part="body" data-fill="cutout" d="M10.95 14.1H17.45" />
        <path data-part="ending" data-fill="cutout" d="M10.95 17.64H14.72" />
      </g>
    </AnimatedIcon>
  );
}
