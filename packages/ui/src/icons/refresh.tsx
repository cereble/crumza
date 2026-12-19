import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Refresh. */
export function RefreshIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="refresh">
      <g data-part="cycle">
        <path data-part="tail" data-fill="ink" d="M19.0016 15.4149A7.79 7.79 0 0 1 4.2147 12.2719" />
        <path data-fill="ink" d="M4.5504 14.2776A7.79 7.79 0 0 1 19.1165 8.8315" />
        <path
          data-part="head"
          data-fill="ink"
          d="M14.81 9.03C15.95 9.22 17.2 9.32 18.22 9.26Q19.65 9.17 19.89 7.74C20.07 6.74 20.15 5.57 20.2 4.72"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Sync. */
export function RefreshIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="refresh-2">
      <g data-part="send">
        <path data-fill="ink" d="M3.72 10.73C3.72 7.88 4.62 7 7.65 7H12.68" />
        <g data-part="send-shaft">
          <path data-fill="ink" d="M11.76 7H19.02" />
          <path
            data-part="send-tip"
            data-fill="ink"
            d="M15.64 3.56C16.72 4.39 17.83 5.23 18.58 5.99Q19.6 7 18.58 8.01C17.83 8.77 16.72 9.61 15.64 10.44"
          />
        </g>
      </g>
      <g data-part="return">
        <path data-fill="ink" d="M20.28 13.27C20.28 16.12 19.38 17 16.35 17H11.32" />
        <g data-part="return-shaft">
          <path data-fill="ink" d="M12.24 17H4.98" />
          <path
            data-part="return-tip"
            data-fill="ink"
            d="M8.36 20.44C7.28 19.61 6.17 18.77 5.42 18.01Q4.4 17 5.42 15.99C6.17 15.23 7.28 14.39 8.36 13.56"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
