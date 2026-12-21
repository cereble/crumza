import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Briefcase. */
export function BriefcaseIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="briefcase">
      <path
        data-part="handle"
        d="M8.34 8.55V7.11C8.34 4.52 9.12 3.74 11.71 3.74H12.29C14.88 3.74 15.66 4.52 15.66 7.11V8.55"
      />
      <g data-part="case">
        <path
          data-fill="surface"
          d="M7.85 7.68H16.15C19.82 7.68 21 8.56 21 11.25V16.01C21 19.61 19.8 20.8 16.18 20.8H7.82C4.2 20.8 3 19.61 3 16.01V11.25C3 8.56 4.18 7.68 7.85 7.68Z"
        />
        <path
          data-fill="cutout"
          strokeLinecap="butt"
          d="M2.36 12.05H3C4.41 12.05 7.36 14.08 12 14.08C16.64 14.08 19.59 12.05 21 12.05H21.64"
        />
      </g>
      <path
        data-part="clasp"
        data-fill="knockout"
        fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
        d="M10.11 13.04C10.11 11.58 10.54 11.15 12 11.15C13.46 11.15 13.89 11.58 13.89 13.04V15.12C13.89 16.58 13.46 17.01 12 17.01C10.54 17.01 10.11 16.58 10.11 15.12Z"
      />
    </AnimatedIcon>
  );
}
