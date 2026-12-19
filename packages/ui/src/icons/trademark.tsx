import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Trademark. */
export function TrademarkIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="trademark">
      <path
        data-part="swing"
        data-fill="ink"
        d="M2.54 7.92C2.54 7.12 2.89 6.9 3.92 6.9H7.64C8.67 6.9 9.02 7.12 9.02 7.92M5.78 6.9V17.5"
      />
      <path
        data-part="jump"
        data-fill="ink"
        d="M12.94 17.5V8.07C12.94 6.65 13.61 6.55 14.36 7.79L16.5 11.37C17.01 12.22 17.42 12.22 17.93 11.37L20.07 7.79C20.82 6.55 21.49 6.65 21.49 8.07V17.5"
      />
    </AnimatedIcon>
  );
}
