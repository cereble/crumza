import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Paintbrush. */
export function PaintbrushIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="paintbrush">
      <path data-part="streak" opacity="0" data-fill="ink" d="M3.1 21.55H10.46" />
      <g data-part="painter">
        <path
          data-fill="solid"
          d="M3.71 19.49C5.2 17.84 5.21 16.68 5.64 14.97C6.17 12.95 7.18 11.94 9.07 11.53C11.53 8.48 13.82 6.38 16.66 4.39C18.53 3.26 20.35 5.03 19.13 6.87C17.65 9.22 14.91 12.04 12 14.46C11.16 18.69 7.89 19.81 3.71 19.49Z"
        />
        <path data-fill="cutout" d="M9.07 11.53L12 14.46" />
        <path
          stroke="none"
          data-fill="cutout"
          strokeLinecap="butt"
          d="M7.76 10.22L9.22 11.68M11.85 14.31L13.31 15.77"
        />
      </g>
      <circle
        data-part="bead"
        opacity="0"
        fill="currentColor"
        data-fill="always"
        stroke="none"
        cx="18.54"
        cy="19.12"
        r="1.13"
      />
    </AnimatedIcon>
  );
}

/** Brushstroke. */
export function PaintbrushIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="paintbrush-2">
      <g data-part="flat">
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M12.25 7.91V4.8C12.25 3.05 12.86 2.51 14.42 2.51S16.59 3.05 16.59 4.8V7.91H17.32C19.95 7.91 20.7 8.8 20.7 11.15V13.32C20.7 15.92 19.93 16.71 17.32 16.71H11.52C8.91 16.71 8.14 15.92 8.14 13.32V11.15C8.14 8.8 8.89 7.91 11.52 7.91Z"
        />
        <path
          data-fill="cutout"
          d="M8.14 11.15C10.42 11.36 18.42 11.36 20.7 11.15M12.32 14.25V16.71M16.52 14.68V16.71"
        />
        <path
          data-fill="cutout"
          stroke="none"
          strokeLinecap="butt"
          d="M6.92 11.038L8.5 11.183M20.3 11.187L21.91 11.039M12.32 16.2V17.69M16.52 16.2V17.69"
        />
      </g>
      <path data-part="ribbon" data-fill="ink" d="M3.25 20.6C7.68 17.49 10.75 23.6 15.4 20.32" />
    </AnimatedIcon>
  );
}

/** Round brush. */
export function PaintbrushIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="paintbrush-3">
      <path data-fill="ink" d="M8.776 20.743A7.05 7.05 0 0 1 8.776 6.857" />
      <g data-part="sweep">
        <path data-fill="ink" d="M16.981 14.781A7.05 7.05 0 0 1 8.414 20.669" />
        <g data-part="press">
          <g data-part="brush" data-fill="ink">
            <path d="M17.53 6.96Q18.94 5.32 20.8 3.25" />
            <path
              data-fill="surface"
              fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
              d="M14.72 6.98c1.96-1.65 4.44.78 2.82 2.79-1.08 1.34-3.1 1.68-5.33 1.91 1.44-1.2 1.33-3.71 2.51-4.7Z"
            />
          </g>
        </g>
      </g>
      <path data-part="flick" opacity="0" d="M20.48 11.25l.62-.71" />
      <circle
        data-part="drop"
        opacity="0"
        data-fill="always"
        stroke="none"
        fill="currentColor"
        cx="20.91"
        cy="15.98"
        r="1"
      />
    </AnimatedIcon>
  );
}
