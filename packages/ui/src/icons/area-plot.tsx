import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Area plot. */
export function AreaPlotIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="area-plot">
      <path
        data-fill="solid"
        strokeLinecap="butt"
        d="M3 12V18.25C3 20.3 3.89 21.15 6.4 21.15H17.6C20.11 21.15 21 20.3 21 18.25V12"
      />
      <path
        data-part="crest"
        data-fill="solid"
        strokeLinecap="butt"
        d="M3 16V10.08C3 9.03 3.3 8.62 4.4 7.99L6.49 6.79C7.78 6.05 8.61 6.39 9.85 7.59L11.17 8.85C12.51 10.06 13.27 10.08 14.74 8.73L17.94 5.83C19.7 4.24 21 4.5 21 6.8V16"
      />
      <path
        data-part="ridge"
        data-fill="cutout"
        d="M4.27 15.65C5 15.51 5.3 14.92 6.1 14.02C7.4 12.56 8.18 12.72 9.97 13.7L11.97 14.79C13.38 15.56 14.36 15.29 15.51 14.14L18.08 11.73C18.67 11.18 19.06 10.9 19.73 10.72"
      />
    </AnimatedIcon>
  );
}
