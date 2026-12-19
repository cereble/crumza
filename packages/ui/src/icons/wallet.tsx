import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Wallet. */
export function WalletIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wallet">
      <g data-part="card">
        <g transform="rotate(-9 11.65 10.3)">
          <path d="M8.3 4.8H15C17.65 4.8 18.6 5.77 18.6 8.4V12.3C18.6 14.93 17.65 15.9 15 15.9H8.3C5.65 15.9 4.7 14.93 4.7 12.3V8.4C4.7 5.77 5.65 4.8 8.3 4.8Z" />
          <path d="M7.94 8.72h2.14" />
        </g>
      </g>
      <g data-part="body">
        <path
          data-fill="paper"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          stroke="none"
          d="M7.6 7.95H15.5C19.18 7.95 20.6 9.35 20.6 13V15.6C20.6 19.25 19.18 20.65 15.5 20.65H7.6C3.92 20.65 2.5 19.25 2.5 15.6V13C2.5 9.35 3.92 7.95 7.6 7.95Z"
        />
        <path
          data-fill="solid"
          d="M7.6 7.95H15.5C19.18 7.95 20.6 9.35 20.6 13V15.6C20.6 19.25 19.18 20.65 15.5 20.65H7.6C3.92 20.65 2.5 19.25 2.5 15.6V13C2.5 9.35 3.92 7.95 7.6 7.95Z"
        />
      </g>
      <g data-part="clasp">
        <path
          data-fill="knockout"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M16.2 11.5H19.85C21.05 11.5 21.5 12 21.5 13.2V15.4C21.5 16.6 21.05 17.1 19.85 17.1H16.2A2.8 2.8 0 0 1 16.2 11.5Z"
        />
        <circle data-fill="hole" stroke="none" fill="currentColor" cx="16.3" cy="14.3" r=".91" />
      </g>
    </AnimatedIcon>
  );
}
