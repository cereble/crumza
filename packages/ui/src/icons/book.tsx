import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Book, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BookIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="book">
      <g data-part="spark">
        <path d="M20.5 1.7v2.6M19.2 3h2.6" />
      </g>
      <g data-part="dust">
        <path d="M2.5 22.5h-1.5M21.5 22.5h1.5" />
      </g>
      <g data-part="book">
        <rect data-fill="solid" x="4.5" y="2.5" width="15" height="19" rx="2" />
        <path data-fill="cutout" d="M8.5 2.5v19" />
        <g data-part="ribbon">
          <path data-fill="knockout" d="M13 2.5v6.5l2-1.6 2 1.6V2.5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Book 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BookIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="book-2">
      <g data-part="whoosh">
        <path d="M22.5 10.5h3M23 13.5h2" />
      </g>
      <g data-part="thud">
        <path d="M1.5 21h-2M21.5 21h2" />
      </g>
      <g data-part="bottom">
        <rect data-fill="knockout" x="3" y="15" width="17" height="6" rx="1.5" />
        <path data-fill="cutout" d="M7 15v6" />
      </g>
      <g data-part="mid">
        <rect data-fill="knockout" x="5.5" y="9" width="15.5" height="6" rx="1.5" />
        <path data-fill="cutout" d="M17 9v6" />
      </g>
      <g data-part="top">
        <rect data-fill="knockout" x="4.5" y="3" width="14" height="6" rx="1.5" />
        <path data-fill="cutout" d="M8.5 3v6" />
      </g>
    </AnimatedIcon>
  );
}

/** Book 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BookIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="book-3">
      <g data-part="dust">
        <path d="M3.5 22.5c-1.2-.2-2 .3-2.4 1.2M20.5 22.5c1.2-.2 2 .3 2.4 1.2" />
      </g>
      <g data-part="flare">
        <path d="M17.04 6.72L18.45 5.31" />
        <path d="M17.04 13.51L18.45 14.93" />
        <path d="M10.25 13.51L8.84 14.93" />
        <path d="M10.25 6.72L8.84 5.31" />
      </g>
      <g data-part="jump">
        <g data-part="roll">
          <path
            data-fill="solid"
            d="M6.32 4.52L14.15 2.85Q16.59 2.33 17.11 4.78L19.61 16.52Q20.13 18.96 17.68 19.48L9.85 21.15Q7.41 21.67 6.89 19.22L4.39 7.48Q3.87 5.04 6.32 4.52z"
          />
          <path data-fill="cutout" d="M7.3 4.31L10.83 20.94" />
          <g data-part="gem">
            <path
              data-fill="hole"
              d="M13.64 6.92Q14.35 9.41 16.84 10.12Q14.35 10.82 13.64 13.32Q12.94 10.82 10.44 10.12Q12.94 9.41 13.64 6.92z"
            />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
