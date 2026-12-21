import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Gift card. */
export function GiftCardIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="gift-card">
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
