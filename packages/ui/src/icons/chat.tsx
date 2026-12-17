import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chat, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ChatIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chat">
      <g data-part="bubble">
        <path
          data-fill="solid"
          d="M12 3.75c4.7 0 8.25 3.4 8.25 7.75S16.7 19.25 12 19.25c-.9 0-1.8-.13-2.6-.37l-3.75 1.5a.75.75 0 0 1-1-.9l.9-3.2a7.4 7.4 0 0 1-1.8-4.78C3.75 7.15 7.3 3.75 12 3.75z"
        />
        <g data-part="dot-1">
          <path data-fill="cutout" d="M8.4 11.6h.01" />
        </g>
        <g data-part="dot-2">
          <path data-fill="cutout" d="M12 11.6h.01" />
        </g>
        <g data-part="dot-3">
          <path data-fill="cutout" d="M15.6 11.6h.01" />
        </g>
      </g>
      <g data-part="echo">
        <path d="M21.6 6.2c.9 1.5 1.3 3.2 1.3 5" />
      </g>
    </AnimatedIcon>
  );
}

/** Chat 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ChatIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chat-2">
      <g data-part="shout">
        <path d="M14 -0.83L14.43 -3.29" />
        <path d="M18.6 1.08L20.03 -0.97" />
        <path d="M21.96 4.75L24.12 3.5" />
        <path d="M23.46 9.5L25.95 9.28" />
        <path d="M22.81 14.43L25.16 15.29" />
      </g>
      <g data-part="bubble">
        <path
          data-fill="solid"
          d="M5.5 4h13A2.5 2.5 0 0 1 21 6.5v8a2.5 2.5 0 0 1-2.5 2.5H8.5L4 20.5a.6.6 0 0 1-1-.47V6.5A2.5 2.5 0 0 1 5.5 4z"
        />
        <path data-fill="cutout" data-part="l1" pathLength="1" d="M7.5 8.5h9" />
        <path data-fill="cutout" data-part="l2" pathLength="1" d="M7.5 12.5h5.5" />
      </g>
    </AnimatedIcon>
  );
}

/** Chat 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ChatIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chat-3">
      <g data-part="pair">
        <g data-part="b-level">
          <g data-part="b">
            <path
              data-fill="solid"
              d="M15.5 8.5h3A2.5 2.5 0 0 1 21 11v5a2.5 2.5 0 0 1-2.5 2.5V21l-3-2.5h-3A2.5 2.5 0 0 1 10 16v-3"
            />
          </g>
        </g>
        <g data-part="a-level">
          <g data-part="a">
            <path
              data-fill="knockout"
              d="M5 3.5h8A2.5 2.5 0 0 1 15.5 6v4.5a2.5 2.5 0 0 1-2.5 2.5H8l-3.5 3v-3.1A2.5 2.5 0 0 1 2.5 10.5V6A2.5 2.5 0 0 1 5 3.5z"
            />
            <g data-part="d1">
              <path data-fill="cutout" d="M6.5 8.3h.01" />
            </g>
            <g data-part="d2">
              <path data-fill="cutout" d="M9 8.3h.01" />
            </g>
            <g data-part="d3">
              <path data-fill="cutout" d="M11.5 8.3h.01" />
            </g>
          </g>
        </g>
      </g>
      <g data-part="spark">
        <path d="M20 2.6v2.8M18.6 4h2.8" />
      </g>
    </AnimatedIcon>
  );
}
