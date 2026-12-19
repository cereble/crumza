import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Edit. */
export function EditIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="edit">
      <path data-fill="ink" d="M3.85 20.5h6.02" />
      <g data-part="line">
        <path data-fill="ink" d="M14.13 20.5h6.02" />
      </g>
      <g data-part="lift">
        <g data-part="pen">
          <path
            data-fill="solid"
            d="M5.98 15.47Q5.63 15.12 5.82 14.18L6.58 11.22Q6.79 10.52 7.39 9.91L12.63 4.68C14.45 2.86 15.78 2.76 17.24 4.21C18.69 5.67 18.59 7 16.77 8.82L11.54 14.06Q10.93 14.66 10.23 14.87L7.27 15.63Q6.33 15.82 5.98 15.47Z"
          />
          <path data-fill="cutout" d="M12.48 6.03L15.42 8.97" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Edit square. */
export function EditIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="edit-2">
      <g data-part="pad">
        <path
          data-fill="solid"
          d="M10.84 4.06H9.39C5.09 4.06 3.36 5.79 3.36 10.09V14.53C3.36 18.83 5.09 20.56 9.39 20.56H13.83C18.13 20.56 19.86 18.83 19.86 14.53V13.51"
        />
        <path
          data-fill="solid"
          stroke="none"
          d="M10.84 3.21Q11.93 3.21 12.73 4.06L19.91 11.62Q20.71 12.47 20.71 13.51L18.9 14.01L10.1 5.14Z"
        />
        <g data-part="ink" opacity="0">
          <path data-fill="cutout" d="M7.56 13.66L8.72 14.82" />
          <g data-part="tail">
            <path data-fill="cutout" d="M8.72 14.82L9.93 16.03L13.55 12.41" />
          </g>
        </g>
        <g data-part="pen">
          <path
            data-fill="knockout"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M10.43 12.84Q10.13 12.54 10.33 11.77L11.12 9.51Q11.19 9.04 11.84 8.39L15.15 5.08C16.43 3.8 17.39 3.72 18.47 4.8C19.55 5.88 19.47 6.84 18.19 8.12L14.88 11.43Q14.23 12.08 13.76 12.15L11.5 12.94Q10.73 13.14 10.43 12.84Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Pen nib. */
export function EditIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="edit-3">
      <g data-part="ink" opacity="0">
        <path d="M7.45 21H8.7" />
        <path data-part="start" d="M8.5 21H10.5" />
        <path data-part="middle" d="M10.2 21H13.5" />
        <path data-part="end" d="M13.2 21H16.5" />
      </g>
      <g data-part="nib">
        <path
          data-fill="solid"
          d="M12 3.15C14.78 3.15 15.82 3.31 16.09 5.12Q16.24 6.14 17.03 7.37L18.11 9.07C18.96 10.41 18.94 11.19 18 12.41C16.38 14.52 14.74 16.63 13.1 18.36Q12.5 19 12 19Q11.5 19 10.9 18.36C9.26 16.63 7.62 14.52 6 12.41C5.06 11.19 5.04 10.41 5.89 9.07L6.97 7.37Q7.76 6.14 7.91 5.12C8.18 3.31 9.22 3.15 12 3.15Z"
        />
        <path data-fill="cutout" d="M8.12 6.4Q12 6.27 15.88 6.4M12 12.86V17.41" />
        <circle data-fill="hole" cx="12" cy="11.22" r="1.62" />
      </g>
    </AnimatedIcon>
  );
}
