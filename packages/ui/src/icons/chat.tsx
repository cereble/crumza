import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chat. */
export function ChatIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chat">
      <g data-part="bubble">
        <path
          data-fill="solid"
          d="M12 3.12C18.16 3.12 21.36 6 21.36 11.35C21.36 16.86 18.23 19.63 12 19.63C10.86 19.63 10.02 19.55 9.04 19.37C8.12 19.2 7.65 19.37 6.88 19.69L6.07 20.03C3.9 20.94 3.01 20.27 3.43 18.05L3.67 16.78C3.79 16.13 3.79 15.74 3.41 14.98C2.9 13.96 2.64 12.73 2.64 11.35C2.64 6 5.84 3.12 12 3.12Z"
        />
        <path
          data-part="left"
          data-fill="cutout"
          opacity="0"
          pathLength="1"
          strokeDasharray="1 1.25"
          strokeDashoffset=".999"
          d="M6 11.35v10"
        />
        <path
          data-part="first"
          data-fill="cutout"
          pathLength="1"
          strokeDasharray="1 1.25"
          strokeDashoffset=".999"
          d="M7.8 11.35v10"
        />
        <path
          data-part="middle"
          data-fill="cutout"
          pathLength="1"
          strokeDasharray="1 1.25"
          strokeDashoffset=".999"
          d="M12 11.35v10"
        />
        <path
          data-part="last"
          data-fill="cutout"
          pathLength="1"
          strokeDasharray="1 1.25"
          strokeDashoffset=".999"
          d="M16.2 11.35v10"
        />
        <path
          data-part="right"
          data-fill="cutout"
          opacity="0"
          pathLength="1"
          strokeDasharray="1 1.25"
          strokeDashoffset=".999"
          d="M18 11.35v10"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Text bubble. */
export function ChatIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chat-2">
      <g data-part="bubble">
        <path
          data-fill="solid"
          d="M2.9 9.85C2.9 5.03 4.38 3.55 9.2 3.55H14.8C19.62 3.55 21.1 5.03 21.1 9.85V11.38C21.1 16.2 19.62 17.68 14.8 17.68H11.63C10.16 17.68 9.34 17.9 8.08 18.63L5.93 19.88C3.84 21.1 2.9 20.54 2.9 18.12Z"
        />
        <g data-part="line">
          <path data-fill="cutout" pathLength="1" d="M16.2 8.48H7.8" />
        </g>
        <g data-part="wink">
          <path data-fill="cutout" pathLength="1" d="M7.8 12.77H13.4" />
        </g>
        <g data-part="smile" opacity="0">
          <path data-fill="cutout" d="M8.91 12.48C9.57 13.61 10.52 14.06 12 14.06S14.43 13.61 15.09 12.48" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Conversation. */
export function ChatIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chat-3">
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
