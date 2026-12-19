import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chat quote. */
export function ChatQuoteIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chat-quote">
      <path
        data-part="shell"
        data-fill="solid"
        d="M12 3.12C18.16 3.12 21.36 6 21.36 11.35C21.36 16.86 18.23 19.63 12 19.63C10.86 19.63 10.02 19.55 9.04 19.37C8.12 19.2 7.65 19.37 6.88 19.69L6.07 20.03C3.9 20.94 3.01 20.27 3.43 18.05L3.67 16.78C3.79 16.13 3.79 15.74 3.41 14.98C2.9 13.96 2.64 12.73 2.64 11.35C2.64 6 5.84 3.12 12 3.12Z"
      />
      <path
        data-part="first"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        d="M10.86 10.19c0 2.19-0.89 3.7-2.81 4.68c-0.66 0.34-1.2 0.06-1.2-0.65c0-0.51 0.18-0.72 0.72-1.05c0.7-0.43 1.11-0.92 1.25-1.5h-0.14c-1.35 0-1.78-0.44-1.78-1.73v-0.18c0-1.32 0.47-1.76 1.8-1.76h0.36c1.33 0 1.8 0.44 1.8 1.76Z"
      />
      <path
        data-part="second"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        d="M17.1 10.19c0 2.19-0.89 3.7-2.81 4.68c-0.66 0.34-1.2 0.06-1.2-0.65c0-0.51 0.18-0.72 0.72-1.05c0.7-0.43 1.11-0.92 1.25-1.5h-0.14c-1.35 0-1.78-0.44-1.78-1.73v-0.18c0-1.32 0.47-1.76 1.8-1.76h0.36c1.33 0 1.8 0.44 1.8 1.76Z"
      />
    </AnimatedIcon>
  );
}
