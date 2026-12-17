import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Dice, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function DiceIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="dice">
      <g data-part="dust">
        <path d="M3.5 22.2h-2.3M20.5 22.2h2.3" />
      </g>
      <g data-part="toss">
        <g data-part="roll">
          <rect data-fill="solid" x="3.5" y="3.5" width="17" height="17" rx="3.5" />
          <path data-fill="cutout" d="M8 8h.01" />
          <path data-fill="cutout" d="M16 16h.01" />
          <g data-part="pips-b">
            <path data-fill="cutout" d="M16 8h.01" />
            <path data-fill="cutout" d="M8 16h.01" />
          </g>
          <g data-part="pip-mid">
            <path data-fill="cutout" d="M12 12h.01" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
