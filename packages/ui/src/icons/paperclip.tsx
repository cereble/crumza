import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Paperclip. */
export function PaperclipIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="paperclip">
      <g data-part="outer">
        <path
          data-fill="ink"
          d="M17.385 14.090L13.035 18.920C10.707 21.506 8.003 21.655 5.409 19.320C2.815 16.985 2.681 14.280 5.009 11.694L12.069 3.854C13.594 2.159 15.459 2.061 17.153 3.587C18.847 5.113 18.945 6.977 17.419 8.671"
        />
      </g>
      <g data-part="paper" opacity="0">
        <path
          data-fill="paper"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M8.7 7H15.3C18.85 7 20 8.22 20 11.7V16.85C20 20.33 18.85 21.55 15.3 21.55H8.7C5.15 21.55 4 20.33 4 16.85V11.7C4 8.22 5.15 7 8.7 7Z"
        />
        <g data-part="writing" opacity="0">
          <path d="M7.65 13.2H10.95" />
        </g>
        <g data-part="line" opacity="0">
          <path d="M7.65 17.55H15.8" />
        </g>
      </g>
      <g data-part="inner">
        <path
          data-fill="ink"
          d="M17.419 8.671L10.427 16.437C9.637 17.314 8.762 17.360 7.885 16.570C7.008 15.781 6.962 14.905 7.752 14.028L11.432 9.941"
        />
      </g>
    </AnimatedIcon>
  );
}
