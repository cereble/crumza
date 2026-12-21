import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Pipette. */
export function PipetteIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pipette">
      <path
        data-part="drop"
        opacity="0"
        fill="currentColor"
        stroke="none"
        d="M3.52 14.34c.42 0 1.7 1.8 1.7 2.66 0 1.11-.64 1.71-1.7 1.71s-1.7-.6-1.7-1.71c0-.86 1.28-2.66 1.7-2.66Z"
      />
      <path data-part="pool" opacity="0" d="M2.48 21.5h2.82" />
      <circle data-part="bead" opacity="0" fill="currentColor" stroke="none" cx="6.62" cy="20.18" r=".89" />
      <g data-part="tool">
        <path
          data-part="bulb"
          data-fill="solid"
          d="M11.359 8.993C12.773 7.578 13.954 5.719 15.361 4.312C17.242 2.431 18.72 2.409 20.155 3.845C21.591 5.28 21.569 6.758 19.688 8.639C18.281 10.046 16.422 11.227 15.007 12.641"
        />
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M10.92 8.554 5.85 13.624C4.175 15.3 5.207 16.53 3.793 17.945C2.98 18.758 3.057 19.217 3.92 20.08C4.783 20.943 5.242 21.02 6.055 20.207C7.47 18.793 8.7 19.825 10.376 18.15L15.446 13.08Z"
        />
        <path d="M9.492 7.126 16.874 14.508" />
        <path data-fill="cutout" d="M11.274 8.908 15.092 12.726" />
        <path data-fill="cutout" data-part="liquid" d="M10.701 13.299 8.431 15.569" />
      </g>
    </AnimatedIcon>
  );
}
