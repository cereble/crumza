import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Utensils, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function UtensilsIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="utensils">
      <g data-part="spark">
        <path d="M12.92 1.6L11.02 0.5" />
        <path d="M14.18 0.54L13.43 -1.52" />
        <path d="M15.82 0.54L16.57 -1.52" />
        <path d="M17.08 1.6L18.98 0.5" />
      </g>
      <g data-part="fork">
        <path d="M4.5 2.5v5a3 3 0 0 0 6 0v-5" />
        <path d="M7.5 2.5v19" />
      </g>
      <g data-part="knife">
        <path data-fill="solid" d="M19.5 14V2.5c-2.5 1.5-4 4.5-4 8.5v3z" />
        <path d="M19.5 14v7.5" />
      </g>
    </AnimatedIcon>
  );
}

/** Utensils 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function UtensilsIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="utensils-2">
      <g data-part="glint">
        <path d="M3.5 12.8v2.4M2.3 14h2.4" />
        <path d="M20.5 11.9v2.2M19.4 13h2.2" />
      </g>
      <g data-part="dust">
        <path d="M3.5 22h-2.3M20.5 22h2.3" />
      </g>
      <g data-part="toss">
        <g data-part="pair">
          <g data-part="spoon">
            <path d="M9.6 9.6L19.78 19.78" />
            <path data-fill="solid" d="M4.22 4.22A3 3.8 -45 0 1 9.6 9.6A3 3.8 -45 0 1 4.22 4.22z" />
          </g>
          <g data-part="fork">
            <path d="M19.78 4.22L4.22 19.78" />
            <path d="M17.8 2.24L14.62 5.42A2.8 2.8 0 0 0 18.58 9.38L21.76 6.2" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Utensils 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function UtensilsIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="utensils-3">
      <g data-part="ring">
        <circle cx="12" cy="12" r="5.25" />
      </g>
      <g data-part="tap-l">
        <path d="M1.3 21.8.3 20.9M4.7 21.8l1-.9" />
      </g>
      <g data-part="tap-r">
        <path d="M19.5 21.8l-1-.9M22.9 21.8l1-.9" />
      </g>
      <g data-part="fork">
        <path d="M1.75 4.5v3a1.25 1.25 0 0 0 2.5 0v-3" />
        <path d="M3 8.75V19.5" />
      </g>
      <g data-part="knife">
        <path data-fill="solid" d="M21.25 12.5v-8c-1.4 1.2-1.75 3-1.75 5.5v2.5z" />
        <path d="M21.25 12.5v7" />
      </g>
      <g data-part="plate">
        <circle data-fill="solid" cx="12" cy="12" r="5.25" />
        <circle data-fill="cutout" cx="12" cy="12" r="2.75" />
      </g>
    </AnimatedIcon>
  );
}
