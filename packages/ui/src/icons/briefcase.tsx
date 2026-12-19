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

/** Portfolio. */
export function BriefcaseIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="briefcase-2">
      <g data-part="case">
        <g data-part="lid">
          <g transform="rotate(-16 3.5 13.78)">
            <path d="M8.67 8.52C8.67 5.8 9.25 5.18 12 5.18S15.33 5.8 15.33 8.52" />
            <path
              data-fill="solid"
              fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
              d="M3.5 13.78V12.79C3.5 9.65 4.66 8.52 7.79 8.52H16.21C19.34 8.52 20.5 9.65 20.5 12.79V13C20.5 13.55 20.26 13.78 19.68 13.78Z"
            />
          </g>
        </g>
        <g data-part="sheet" opacity="0">
          <path
            data-fill="paper"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M11.73 14.4V10.89C11.73 8.93 12.42 8.24 14.38 8.24H17.51C19.47 8.24 20.16 8.93 20.16 10.89V14.4"
          />
          <path d="M14.54 10.96h1.99" />
        </g>
        <path
          data-fill="paper"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          stroke="none"
          d="M3.5 13.78H19.68C20.26 13.78 20.5 14.01 20.5 14.56V16.45C20.5 19.78 19.32 20.93 15.98 20.93H8.02C4.68 20.93 3.5 19.78 3.5 16.45Z"
        />
        <g data-fill="solid">
          <path d="M3.5 13.78H19.68C20.26 13.78 20.5 14.01 20.5 14.56V16.45C20.5 19.78 19.32 20.93 15.98 20.93H8.02C4.68 20.93 3.5 19.78 3.5 16.45Z" />
          <path data-fill="cutout" d="M10.56 17.34h2.88" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Satchel. */
export function BriefcaseIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="briefcase-3">
      <g data-part="left-sheet" opacity="0">
        <path
          data-fill="solid"
          d="M4.72 12.58C4.72 10.85 5.26 10.31 6.99 10.31H8.69C10.42 10.31 10.96 10.85 10.96 12.58V17.19H4.72Z"
        />
        <path data-fill="cutout" d="M7.08 12.92H8.6" />
      </g>
      <g data-part="right-sheet" opacity="0">
        <path
          data-fill="solid"
          d="M13.04 12.58C13.04 10.85 13.58 10.31 15.31 10.31H17.01C18.74 10.31 19.28 10.85 19.28 12.58V17.19H13.04Z"
        />
        <path data-fill="cutout" d="M15.4 12.92H16.92" />
      </g>
      <g data-part="bag">
        <path
          data-fill="paper"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          stroke="none"
          d="M1.84 12.01C1.84 7.5 3.4 5.95 7.91 5.95H16.09C20.6 5.95 22.16 7.5 22.16 12.01V16.9H1.84Z"
        />
        <path
          data-part="handle"
          d="M8.25 8.86V6.69C8.25 4.23 9.02 3.56 11.58 3.56H12.42C14.98 3.56 15.75 4.23 15.75 6.69V8.86"
        />
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M3.64 11.72C3.84 8.68 4.83 7.8 7.91 7.8H16.09C19.17 7.8 20.16 8.68 20.36 11.72L20.67 15.38C20.91 19 19.81 20.08 16.2 20.08H7.8C4.19 20.08 3.09 19 3.33 15.38Z"
        />
        <path data-fill="cutout" d="M4.39 11.6Q12 16.91 19.61 11.6" />
        <path data-part="left-tab" data-fill="cutout" d="M7.77 11.84V16.41" />
        <path data-part="right-tab" data-fill="cutout" d="M16.23 11.84V16.41" />
      </g>
    </AnimatedIcon>
  );
}
