import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Shield. */
export function ShieldIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shield">
      <path
        data-part="crest"
        data-fill="solid"
        d="M12 3C13.48 3 14.62 4.28 17.03 4.83C19.32 5.35 19.82 6.12 19.82 8.65V10.55C19.82 15.83 16.61 18.96 13.28 20.54C12.73 20.8 12.38 20.96 12 20.96C11.62 20.96 11.27 20.8 10.72 20.54C7.39 18.96 4.18 15.83 4.18 10.55V8.65C4.18 6.12 4.68 5.35 6.97 4.83C9.38 4.28 10.52 3 12 3Z"
      />
      <path data-part="shot" opacity="0" d="M1.48 2.76h1.6" />
    </AnimatedIcon>
  );
}

/** Quartered shield. */
export function ShieldIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shield-2">
      <g data-part="crest">
        <path
          data-part="keyhole"
          opacity="0"
          fill="currentColor"
          stroke="none"
          d="M12 9.07C12.81 9.07 13.39 9.64 13.39 10.46C13.39 10.98 13.17 11.35 12.8 11.64C12.69 11.73 12.67 11.83 12.68 11.99L12.97 14.11C13.06 14.76 12.79 14.92 12 14.92C11.21 14.92 10.94 14.76 11.03 14.11L11.32 11.99C11.33 11.83 11.31 11.73 11.2 11.64C10.83 11.35 10.61 10.98 10.61 10.46C10.61 9.64 11.19 9.07 12 9.07Z"
        />
        <g data-part="left">
          <path
            data-fill="solid"
            stroke="none"
            d="M4.62 10.62V8.62C4.62 6.09 5.1 5.34 7.32 4.83C9.68 4.29 10.68 3.02 12 3.02V11.78C9.64 11.78 7.07 10.62 4.62 10.62Z"
          />
          <path d="M12 3.02C10.68 3.02 9.68 4.29 7.32 4.83C5.1 5.34 4.62 6.09 4.62 8.62V10.62C4.62 16.11 7.98 19.09 10.81 20.55C11.29 20.8 11.62 20.94 12 20.94ZM4.62 10.62C7.07 10.62 9.64 11.78 12 11.78" />
        </g>
        <g data-part="right">
          <path
            data-fill="solid"
            stroke="none"
            d="M19.38 10.62C19.38 16.11 16.02 19.09 13.19 20.55C12.71 20.8 12.38 20.94 12 20.94V11.78C14.36 11.78 16.93 10.62 19.38 10.62Z"
          />
          <path d="M12 3.02C13.32 3.02 14.32 4.29 16.68 4.83C18.9 5.34 19.38 6.09 19.38 8.62V10.62C19.38 16.11 16.02 19.09 13.19 20.55C12.71 20.8 12.38 20.94 12 20.94ZM19.38 10.62C16.93 10.62 14.36 11.78 12 11.78" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Star shield. */
export function ShieldIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shield-3">
      <g data-part="left" opacity="0">
        <path
          data-fill="solid"
          d="M7.7 12.7L2.97 20.97Q2.37 21.99 3.54 21.61L5.33 21.04Q5.86 20.86 6.21 21.29L7.19 22.43Q7.88 23.25 8.25 22.22L11.41 14.26Z"
        />
      </g>
      <g data-part="right" opacity="0">
        <path
          data-fill="solid"
          d="M16.3 12.7L21.03 20.97Q21.63 21.99 20.46 21.61L18.67 21.04Q18.14 20.86 17.79 21.29L16.81 22.43Q16.12 23.25 15.75 22.22L12.59 14.26Z"
        />
      </g>
      <g data-part="crest">
        <g data-part="seam" opacity="0">
          <path
            stroke="none"
            data-fill="hole"
            d="M2.62 13.2C3.56 17.45 7.01 20.75 10.02 22.12Q12 23.02 13.98 22.12C16.99 20.75 20.44 17.45 21.38 13.2L16 11.9H8Z"
          />
        </g>
        <path
          data-fill="surface"
          d="M12 4.1C13.77 4.1 15.39 5.24 18 5.65C19.9 5.95 20.44 6.56 20.44 8.76V10.24C20.44 15.35 17.17 18.69 13.36 20.48C12.26 21 11.74 21 10.64 20.48C6.83 18.69 3.56 15.35 3.56 10.24V8.76C3.56 6.56 4.1 5.95 6 5.65C8.61 5.24 10.23 4.1 12 4.1Z"
        />
        <g data-part="star">
          <path
            data-fill="hole"
            d="M11.75 7.72Q12 7.24 12.25 7.72L13.07 9.33Q13.42 10 14.17 10.12L15.95 10.41Q16.49 10.5 16.11 10.89L14.84 12.17Q14.3 12.71 14.42 13.46L14.69 15.24Q14.77 15.78 14.29 15.53L12.68 14.72Q12 14.38 11.32 14.72L9.71 15.53Q9.23 15.78 9.31 15.24L9.58 13.46Q9.7 12.71 9.16 12.17L7.89 10.89Q7.51 10.5 8.05 10.41L9.83 10.12Q10.58 10 10.93 9.33Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
