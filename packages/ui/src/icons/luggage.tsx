import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Luggage, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LuggageIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="luggage">
      <g data-part="dust">
        <path d="M3.5 21.500H1M4 18H2" />
      </g>
      <g data-part="thud">
        <path d="M3.500 22.500H1.500M20.500 22.500h2" />
      </g>
      <g data-part="case">
        <g data-part="handle">
          <path d="M9.500 7.500V4.500A1.500 1.500 0 0 1 11 3h2a1.500 1.500 0 0 1 1.500 1.500v3" />
        </g>
        <rect data-fill="solid" x="5" y="7.5" width="14" height="12.5" rx="2.5" />
        <path data-fill="cutout" d="M9.500 11v5.500M14.500 11v5.500" />
        <path d="M8.500 20v1.500M15.500 20v1.500" />
      </g>
    </AnimatedIcon>
  );
}

/** Luggage 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LuggageIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="luggage-2">
      <g data-part="loot">
        <path d="M7.5 1.8v2.4M6.3 3h2.4" />
        <circle cx="13" cy="1.5" r="0.9" />
        <path d="M18 3v2M17 4h2" />
      </g>
      <g data-part="case">
        <path data-fill="solid" d="M3 12.500h18v5a2.500 2.500 0 0 1-2.500 2.500h-13A2.500 2.500 0 0 1 3 17.500z" />
        <g data-part="lid">
          <path d="M9 7V5.500A1.500 1.500 0 0 1 10.500 4h3A1.500 1.500 0 0 1 15 5.500V7" />
          <path data-fill="solid" d="M3 12.500v-3A2.500 2.500 0 0 1 5.500 7h13A2.500 2.500 0 0 1 21 9.500v3z" />
          <path data-fill="cutout" d="M3.500 12.500h17" />
          <path data-fill="cutout" d="M8 11.500v2M16 11.500v2" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Luggage 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LuggageIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="luggage-3">
      <g data-part="whoosh">
        <path d="M3 8.500H.5M3.500 12h-2" />
      </g>
      <g data-part="belt">
        <rect x="2" y="16" width="20" height="5.5" rx="2.75" />
        <g data-part="rollers">
          <path d="M6.5 18.75h.01" />
          <path d="M12 18.75h.01" />
          <path d="M17.5 18.75h.01" />
        </g>
      </g>
      <g data-part="ride">
        <g data-part="bag">
          <path d="M10.500 7V5.500a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1V7" />
          <rect data-fill="solid" x="7.5" y="7" width="9" height="9" rx="2" />
          <path data-fill="cutout" d="M7.500 11.500h9" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
