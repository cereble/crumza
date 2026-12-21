import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Gift bow. */
export function GiftBowIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="gift-bow">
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
