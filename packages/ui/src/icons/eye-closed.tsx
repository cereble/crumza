import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Eye closed. */
export function EyeClosedIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="eye-closed">
      <g data-part="eye">
        <g data-part="peek" opacity="0">
          <path
            data-fill="solid"
            stroke="none"
            d="M3 8.15C4.63 6.82 8.8 5.72 12 5.72S19.37 6.82 21 8.15C19.75 10.57 16.62 13.44 12 13.44S4.25 10.57 3 8.15Z"
          />
          <path data-fill="ink" d="M3 8.15C4.63 6.82 8.8 5.72 12 5.72S19.37 6.82 21 8.15" />
          <path
            data-fill="hole"
            fill="currentColor"
            stroke="none"
            d="M9.68 8.53Q12 8.05 14.32 8.53C14.12 9.69 13.18 10.38 12 10.38S9.88 9.69 9.68 8.53Z"
          />
        </g>
        <g data-part="open" opacity="0">
          <path
            data-fill="solid"
            stroke="none"
            d="M3 8.15C4.15 5.3 7.44 2.3 12 2.3S19.85 5.3 21 8.15C19.75 10.57 16.62 13.44 12 13.44S4.25 10.57 3 8.15Z"
          />
          <path data-fill="ink" d="M3 8.15C4.15 5.3 7.44 2.3 12 2.3S19.85 5.3 21 8.15" />
          <circle data-part="iris" data-fill="hole" fill="currentColor" stroke="none" cx="12" cy="7.88" r="2.48" />
        </g>
        <path data-fill="ink" d="M3 8.15C4.25 10.57 7.38 13.44 12 13.44S19.75 10.57 21 8.15" />
        <path data-part="outer-left" data-fill="ink" d="M4.987 10.714Q4.197 12.164 2.797 13.054" />
        <path data-part="outer-right" data-fill="ink" d="M19.013 10.714Q19.803 12.164 21.203 13.054" />
        <path data-part="inner-left" data-fill="ink" d="M9.446 13.131Q9.226 14.581 8.606 16.271" />
        <path data-part="inner-right" data-fill="ink" d="M14.554 13.131Q14.774 14.581 15.394 16.271" />
      </g>
    </AnimatedIcon>
  );
}
