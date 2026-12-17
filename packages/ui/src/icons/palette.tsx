import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Palette, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PaletteIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="palette">
      <g data-part="pal">
        <path
          data-fill="solid"
          d="M12 21a9 9 0 1 1 0-18c5 0 9 3.5 9 8a4.5 4.5 0 0 1-4.5 4.5h-2.1a1.6 1.6 0 0 0-1.3 2.5l.3.5a1.6 1.6 0 0 1-1.4 2.5z"
        />
        <g data-part="ring-1">
          <circle data-fill="cutout" cx="6.5" cy="12.5" r="1.5" />
        </g>
        <g data-part="ring-2">
          <circle data-fill="cutout" cx="8.5" cy="8" r="1.5" />
        </g>
        <g data-part="ring-3">
          <circle data-fill="cutout" cx="13.5" cy="7" r="1.5" />
        </g>
        <g data-part="ring-4">
          <circle data-fill="cutout" cx="17" cy="11" r="1.5" />
        </g>
        <g data-part="dab-1">
          <circle data-fill="hole" cx="6.5" cy="12.5" r="0.7" />
        </g>
        <g data-part="dab-2">
          <circle data-fill="hole" cx="8.5" cy="8" r="0.7" />
        </g>
        <g data-part="dab-3">
          <circle data-fill="hole" cx="13.5" cy="7" r="0.7" />
        </g>
        <g data-part="dab-4">
          <circle data-fill="hole" cx="17" cy="11" r="0.7" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Palette 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PaletteIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="palette-2">
      <g data-part="c-top">
        <circle data-fill="knockout" cx="12" cy="8" r="4.6" />
      </g>
      <g data-part="c-left">
        <circle data-fill="knockout" cx="8.5" cy="14.2" r="4.6" />
      </g>
      <g data-part="c-right">
        <circle data-fill="knockout" cx="15.5" cy="14.2" r="4.6" />
      </g>
      <g data-part="flash">
        <path d="M12 2.5L12 0.5" />
        <path d="M20.23 7.25L21.96 6.25" />
        <path d="M20.23 16.75L21.96 17.75" />
        <path d="M12 21.5L12 23.5" />
        <path d="M3.77 16.75L2.04 17.75" />
        <path d="M3.77 7.25L2.04 6.25" />
      </g>
    </AnimatedIcon>
  );
}

/** Palette 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PaletteIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="palette-3">
      <g data-part="box">
        <rect data-fill="solid" x="2.5" y="5.5" width="19" height="13" rx="2.5" />
        <g data-part="pan-1">
          <circle data-fill="hole" cx="7" cy="9.5" r="1.6" />
        </g>
        <g data-part="pan-2">
          <circle data-fill="hole" cx="12" cy="9.5" r="1.6" />
        </g>
        <g data-part="pan-3">
          <circle data-fill="hole" cx="17" cy="9.5" r="1.6" />
        </g>
        <g data-part="pan-4">
          <circle data-fill="hole" cx="7" cy="15" r="1.6" />
        </g>
        <g data-part="pan-5">
          <circle data-fill="hole" cx="12" cy="15" r="1.6" />
        </g>
        <g data-part="pan-6">
          <circle data-fill="hole" cx="17" cy="15" r="1.6" />
        </g>
      </g>
      <g data-part="glint">
        <path d="M20.5 1.7v2.6M19.2 3h2.6" />
        <path d="M3.5 20v2M2.5 21h2" />
      </g>
    </AnimatedIcon>
  );
}
