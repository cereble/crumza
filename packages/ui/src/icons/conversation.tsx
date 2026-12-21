import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Conversation. */
export function ConversationIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="conversation">
      <g data-part="reply">
        <path
          data-fill="solid"
          d="M13.34 8.67H16.57C20.25 8.67 21.51 10 21.51 13.61V14.55C21.51 16.33 21.16 17.22 20.17 18.02C19.78 18.34 19.69 18.64 19.69 19.27V19.87A1.24 1.24 0 0 1 17.73 20.88L16.39 19.93C15.46 19.28 15.1 19.12 13.96 19.12H13.34C9.62 19.12 8.4 17.77 8.4 14.33V13.61C8.4 10 9.62 8.67 13.34 8.67Z"
        />
        <path
          data-part="heart"
          opacity="0"
          data-fill="cutout"
          pathLength="1"
          d="M15.97 16.46C14.5 15.55 13.42 14.56 13.42 13.4C13.42 11.95 15.16 11.48 15.97 12.89M15.97 16.46C17.44 15.55 18.52 14.56 18.52 13.4C18.52 11.95 16.78 11.48 15.97 12.89"
        />
      </g>
      <g data-part="message">
        <path
          data-fill="knockout"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M7.42 3.05H10.86C14.55 3.05 15.89 4.37 15.89 7.87V8.33C15.89 11.76 14.55 13.1 10.86 13.1H10.05C8.95 13.1 8.59 13.22 7.62 13.82L6.01 14.88A1.25 1.25 0 0 1 4.1 13.82V13.41C4.1 12.65 3.97 12.38 3.54 11.91C2.81 11.1 2.55 10.24 2.55 8.74V7.87C2.55 4.37 3.89 3.05 7.42 3.05Z"
        />
        <path data-part="first" data-fill="cutout" d="M6.21 8.04v.01" />
        <path data-part="middle" data-fill="cutout" d="M9.22 8.04v.01" />
        <path data-part="last" data-fill="cutout" d="M12.23 8.04v.01" />
      </g>
    </AnimatedIcon>
  );
}
