import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chat off. */
export function ChatOffIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chat-off">
      <path
        data-part="tail"
        data-fill="solid"
        d="M4.85 4.85C3.35 6 2.75 8 2.75 11.1Q2.75 16.5 5.9 18L5.55 20.1Q5.25 21.9 6.8 21L9.45 19.45Q10.2 19 11 19H12Q16 19 18.1 18.1"
      />
      <path
        data-part="cap"
        data-fill="solid"
        d="M12 3.25C19 3.25 21.25 5 21.25 11.1Q21.25 12.25 20.985 13.5A1 1 0 0 1 19.3 14L10.3 5A1 1 0 0 1 10.94 3.295Q11.6 3.25 12 3.25Z"
      />
      <path data-part="bar" data-fill="ink" d="M3.6 3.6L20.4 20.4" />
    </AnimatedIcon>
  );
}
