import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bar chart tile. */
export function BarChartTileIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bar-chart-tile">
      <path
        data-part="frame"
        data-fill="solid"
        d="M8.45 2.98H15.55C19.65 2.98 21.02 4.35 21.02 8.45V15.55C21.02 19.65 19.65 21.02 15.55 21.02H8.45C4.35 21.02 2.98 19.65 2.98 15.55V8.45C2.98 4.35 4.35 2.98 8.45 2.98Z"
      />
      <path data-part="climb" data-fill="cutout" d="M7.54 16.28V10.034" />
      <path data-part="dip" data-fill="cutout" d="M12 16.28V11.920" />
      <path data-part="peak" data-fill="cutout" d="M16.46 16.28V8.673" />
    </AnimatedIcon>
  );
}
