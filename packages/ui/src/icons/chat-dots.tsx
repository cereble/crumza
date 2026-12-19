import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chat dots. */
export function ChatDotsIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chat-dots">
      <path
        data-part="shell"
        data-fill="solid"
        d="M12 3.25C19 3.25 21.25 5 21.25 11.1C21.25 17.2 19 19 12 19H11Q10.2 19 9.45 19.45L6.8 21Q5.25 21.9 5.55 20.1L5.9 18Q2.75 16.5 2.75 11.1C2.75 5 5 3.25 12 3.25Z"
      />
      <circle data-part="left" data-fill="hole" cx="7.5" cy="11.25" r="1.4" fill="currentColor" stroke="none" />
      <circle data-part="middle" data-fill="hole" cx="12" cy="11.25" r="1.4" fill="currentColor" stroke="none" />
      <circle data-part="right" data-fill="hole" cx="16.5" cy="11.25" r="1.4" fill="currentColor" stroke="none" />
    </AnimatedIcon>
  );
}
