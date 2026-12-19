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

/** Attachment. */
export function PaperclipIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="paperclip-2">
      <g data-part="link">
        <g data-part="arch">
          <path data-fill="ink" d="M7.969 7.969L4.151 11.788C2.298 13.640 2.525 15.606 4.116 17.197" />
        </g>
        <g data-part="spine">
          <path data-fill="ink" d="M4.116 17.197L6.803 19.884" />
        </g>
        <g data-part="base">
          <path data-fill="ink" d="M6.803 19.884C8.394 21.475 10.360 21.702 12.212 19.849L16.031 16.031" />
          <g data-part="tip">
            <path data-fill="ink" d="M16.031 16.031L19.814 12.247" />
          </g>
        </g>
        <g data-part="hook">
          <path
            data-fill="ink"
            d="M7.969 7.969L11.965 3.974C13.732 2.207 15.571 2.207 17.339 3.974C19.106 5.742 19.106 7.581 17.339 9.348L13.344 13.344"
          />
        </g>
        <g data-part="bridge">
          <path data-fill="ink" d="M7.807 13.506L13.541 7.772" />
          <g data-part="bend">
            <path
              data-fill="ink"
              d="M13.344 13.344L10.494 16.193C9.610 17.077 8.691 17.077 7.807 16.193C6.923 15.309 6.923 14.390 7.807 13.506"
            />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Attached file. */
export function PaperclipIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="paperclip-3">
      <g data-part="page">
        <g data-part="clasp">
          <path d="M7.86 6.5V4.87C7.86 3.22 8.62 2.4 10.08 2.4C11.54 2.4 12.3 3.22 12.3 4.87V6.5" />
        </g>
        <path
          data-fill="solid"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M9.35 6.35H14.65C18.45 6.35 19.83 7.78 19.83 11.5V16.46C19.83 20.18 18.45 21.61 14.65 21.61H9.35C5.55 21.61 4.17 20.18 4.17 16.46V11.5C4.17 7.78 5.55 6.35 9.35 6.35Z"
        />
        <g data-part="clasp">
          <path
            data-fill="cutout"
            d="M7.86 7.08V8.38C7.86 9.92 8.62 10.66 10.08 10.66C11.54 10.66 12.3 9.92 12.3 8.38V7.08"
          />
        </g>
        <g data-part="long">
          <path data-fill="cutout" d="M8.1 14.35H15.9" />
        </g>
        <g data-part="short">
          <path data-fill="cutout" d="M8.1 17.93H12.2" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
