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

/** Dropper. */
export function PipetteIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pipette-2">
      <path
        data-part="sample"
        stroke="none"
        fill="currentColor"
        d="M10 17.2C10.47 17.2 12.3 19.12 12.3 20.19C12.3 21.45 11.39 22.25 10 22.25S7.7 21.45 7.7 20.19C7.7 19.12 9.53 17.2 10 17.2Z"
      />
      <g data-part="dropper">
        <g transform="rotate(21 10 14.63)">
          <path
            data-part="plunger"
            data-fill="solid"
            d="M7.16 7.74V6.04C7.16 3.83 8.03 2.64 10 2.64S12.84 3.83 12.84 6.04V7.74"
          />
          <path d="M7.16 8.1V10.77C7.16 12.75 8.53 12.77 9.43 14.21Q10 15.05 10.57 14.21C11.47 12.77 12.84 12.75 12.84 10.77V8.1" />
          <path data-fill="ink" d="M5.12 8.1H14.88" />
          <path
            data-part="level"
            stroke="none"
            fill="currentColor"
            opacity="0"
            d="M9.06 10.76C9.06 10.24 9.37 10.41 10 10.41S10.94 10.24 10.94 10.76C10.94 11.49 10.68 11.93 10 11.93S9.06 11.49 9.06 10.76Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Sample colour. */
export function PipetteIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pipette-3">
      <path
        data-part="left"
        data-fill="solid"
        d="M4.75 17.34C6.39 17.34 6.76 17.71 6.76 19.35S6.39 21.36 4.75 21.36S2.74 20.99 2.74 19.35S3.11 17.34 4.75 17.34Z"
      />
      <path
        data-part="middle"
        data-fill="solid"
        d="M12 17.34C13.64 17.34 14.01 17.71 14.01 19.35S13.64 21.36 12 21.36S9.99 20.99 9.99 19.35S10.36 17.34 12 17.34Z"
      />
      <path
        data-part="right"
        data-fill="solid"
        d="M19.25 17.34C20.89 17.34 21.26 17.71 21.26 19.35S20.89 21.36 19.25 21.36S17.24 20.99 17.24 19.35S17.61 17.34 19.25 17.34Z"
      />
      <g data-part="tool">
        <path
          data-part="bulb"
          data-fill="solid"
          d="M12.833 6.853 13.652 5.374C14.859 3.197 15.854 2.948 17.507 3.864C19.16 4.781 19.477 5.756 18.27 7.934L17.451 9.412"
        />
        <path
          data-fill="paper"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M12.92 6.901 11.737 9.035C10.835 10.662 11.933 11.487 11.67 12.931C11.512 13.793 12.265 14.21 12.912 13.619C13.997 12.632 15.278 13.125 16.18 11.498L17.363 9.364Z"
        />
        <path data-fill="ink" d="M11.267 5.985 19.016 10.28" />
        <circle data-part="sample" opacity="0" stroke="none" fill="currentColor" cx="13.823" cy="10.511" r="1" />
      </g>
    </AnimatedIcon>
  );
}
