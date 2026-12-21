import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Copy to clipboard. */
export function CopyToClipboardIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="copy-to-clipboard">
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
