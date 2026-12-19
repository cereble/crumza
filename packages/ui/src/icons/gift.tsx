import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Gift. */
export function GiftIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="gift">
      <path
        data-part="heart"
        opacity="0"
        data-fill="solid"
        d="M12 14.18C10.56 12.61 8.64 13.16 8.64 15.25C8.64 16.74 9.88 17.97 11.45 19.01Q12 19.39 12.55 19.01C14.12 17.97 15.36 16.74 15.36 15.25C15.36 13.16 13.44 12.61 12 14.18Z"
      />
      <g data-part="base">
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M4.65 12.2H19.35V15.72C19.35 19.83 18.17 21.01 14.06 21.01H9.94C5.83 21.01 4.65 19.83 4.65 15.72Z"
        />
        <path data-part="band" data-fill="cutout" d="M12 13.28V20.02" />
      </g>
      <g data-part="lid">
        <path
          data-fill="paper"
          stroke="none"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M1.37 9.95C1.37 7.16 2.63 5.82 5.42 5.82H18.58C21.37 5.82 22.65 7.16 22.65 9.95S21.37 14.08 18.58 14.08H5.42C2.63 14.08 1.37 12.74 1.37 9.95Z"
        />
        <path
          data-part="left-loop"
          data-fill="paper"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M12 7.72C11.03 4.75 9.68 3.37 7.84 3.37C6.49 3.37 5.82 4.05 5.82 5.12C5.82 7.34 8.09 7.72 12 7.72Z"
        />
        <path
          data-part="right-loop"
          data-fill="paper"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M12 7.72C12.97 4.75 14.32 3.37 16.16 3.37C17.51 3.37 18.18 4.05 18.18 5.12C18.18 7.34 15.91 7.72 12 7.72Z"
        />
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M3.13 9.95C3.13 8.22 3.69 7.7 5.42 7.7H18.58C20.31 7.7 20.87 8.22 20.87 9.95S20.31 12.2 18.58 12.2H5.42C3.69 12.2 3.13 11.68 3.13 9.95Z"
        />
        <path data-fill="cutout" d="M12 8.57V11.33" />
      </g>
    </AnimatedIcon>
  );
}

/** Gift bow. */
export function GiftIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="gift-2">
      <path
        data-part="left"
        data-fill="paper"
        fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
        d="M12 10.12C10.57 6.41 8.92 4.66 6.72 4.66C5.16 4.66 4.35 5.43 4.35 6.78C4.35 8.87 6.95 9.46 12 10.12Z"
      />
      <path
        data-part="right"
        data-fill="paper"
        fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
        d="M12 10.12C13.43 6.41 15.08 4.66 17.28 4.66C18.84 4.66 19.65 5.43 19.65 6.78C19.65 8.87 17.05 9.46 12 10.12Z"
      />
      <g data-part="parcel">
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M3.72 14.74C3.72 11.17 4.91 10.12 8.62 10.12H15.38C19.09 10.12 20.28 11.17 20.28 14.74V16.17C20.28 19.74 19.09 20.79 15.38 20.79H8.62C4.91 20.79 3.72 19.74 3.72 16.17Z"
        />
        <path data-fill="cutout" d="M12 11.01V19.9" />
      </g>
    </AnimatedIcon>
  );
}

/** Gift card. */
export function GiftIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="gift-3">
      <g data-part="sleeve">
        <g data-part="voucher">
          <path
            data-fill="solid"
            d="M13.08 11.41C13.08 9.24 13.73 8.59 15.9 8.59H17.77C19.94 8.59 20.59 9.24 20.59 11.41V15.94Q20.59 17.67 18.86 17.67H13.08Z"
          />
          <path data-fill="cutout" d="M15.27 13.54L18.4 10.87M15.27 10.87h.03M18.37 13.54h.03" />
        </g>
        <path
          data-fill="paper"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          stroke="none"
          d="M11.25 6.72H16.76C21.11 6.72 22.15 8.43 22.15 12.83V16.2H11.25Z"
        />
        <path
          data-part="loop-left"
          data-fill="paper"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M8.03 8.47C7.46 5.86 6.19 4.35 4.83 4.35C3.64 4.35 3.17 5.19 3.17 5.96C3.17 7.74 4.92 8.47 8.03 8.47Z"
        />
        <path
          data-part="loop-right"
          data-fill="paper"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M8.03 8.47C8.6 5.86 9.87 4.35 10.98 4.35C12.17 4.35 12.64 5.19 12.64 5.96C12.64 7.74 10.89 8.47 8.03 8.47Z"
        />
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M2.88 12.83C2.88 9.45 3.86 8.47 7.24 8.47H16.76C20.14 8.47 21.12 9.45 21.12 12.83V14.37C21.12 17.75 20.14 18.73 16.76 18.73H7.24C3.86 18.73 2.88 17.75 2.88 14.37Z"
        />
        <path data-fill="cutout" d="M8.03 9.31V17.89" />
        <path data-fill="cutout" d="M3.69 12.13H20.31" />
        <path data-fill="cutout" d="M14.23 15.53H17.43" />
      </g>
    </AnimatedIcon>
  );
}
