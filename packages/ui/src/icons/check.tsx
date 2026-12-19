import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Check. */
export function CheckIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="check">
      <g data-part="tick">
        <path data-fill="ink" d="M5.75 14.08L8.14 16.47Q8.86 17.19 9.38 17.19Q9.92 17.19 10.64 16.47L15.83 11.28" />
        <path data-part="short" data-fill="ink" d="M3.86 12.19L6.3 14.63" />
        <path data-part="long" data-fill="ink" d="M15 12.11L20.6 6.51" />
      </g>
    </AnimatedIcon>
  );
}

/** Check circle. */
export function CheckIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="check-2">
      <g data-part="dial">
        <circle data-fill="solid" cx="12" cy="12" r="9.25" />
        <path data-fill="cutout" data-part="hours" opacity="0" d="M18.12 12h.38M12 18.12v.38M5.88 12H5.5" />
        <path data-fill="cutout" data-part="noon" opacity="0" d="M12 5.88V5.5" />
        <g data-part="joint">
          <path data-fill="cutout" data-part="hour" d="M10.55 15.18Q10.13 15.18 9.58 14.63L7.2 12.25" />
          <g data-part="minute">
            <path data-fill="cutout" d="M10.55 15.18Q10.97 15.18 11.52 14.63L14.55 11.6" />
            <path data-fill="cutout" data-part="tip" d="M14.28 11.87L16.8 9.35" />
          </g>
          <circle data-fill="cutout" data-part="pin" opacity="0" cx="10.55" cy="15.18" r=".55" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Checks. */
export function CheckIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="check-3">
      <path
        data-part="first"
        data-fill="ink"
        d="M2.55 12.75L4.68 14.88Q5.23 15.43 5.65 15.43Q6.07 15.43 6.62 14.88L14.6 6.9"
      />
      <path
        data-part="second"
        data-fill="ink"
        d="M11.65 15.15L13.18 16.68Q13.73 17.23 14.15 17.23Q14.57 17.23 15.12 16.68L21.45 10.35"
      />
      <path data-part="wake" opacity="0" d="M3 15.8l3.2-3.2" />
      <path data-part="streak" opacity="0" d="M5.75 18.5l2.35-2.35" />
      <path data-part="trail" opacity="0" d="M8.5 20.25l2.8-2.8" />
      <path data-part="echo" opacity="0" d="M12.3 20.5l1.9-1.9" />
    </AnimatedIcon>
  );
}
