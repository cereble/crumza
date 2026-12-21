import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Envelope with letter. */
export function EnvelopeWithLetterIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="envelope-with-letter">
      <path
        data-part="flap"
        data-fill="paper"
        d="M2.23 14.33V11.2C2.23 10.29 2.6 9.78 3.9 8.91L5.89 7.68C7.82 6.29 8.9 6.16 12 6.16C15.1 6.16 16.18 6.29 18.11 7.68L20.1 8.91C21.4 9.78 21.77 10.29 21.77 11.2V14.33"
      />
      <g data-part="letter">
        <path
          data-fill="paper"
          d="M6.1 17.78V8.49C6.1 5.58 6.86 4.74 9.61 4.74H14.39C17.14 4.74 17.9 5.58 17.9 8.49V17.78"
        />
        <path d="M9.97 8.55H14.03" />
      </g>
      <path data-part="sign" opacity="0" d="M10.66 12.07H13.34" />
      <path
        data-part="pocket"
        data-fill="surface"
        d="M2.23 11.2L9.64 15.4C11.36 16.38 12.64 16.38 14.36 15.4L21.77 11.2V15.32C21.77 19.24 19.97 20.61 16.04 20.61H7.96C4.03 20.61 2.23 19.24 2.23 15.32Z"
      />
    </AnimatedIcon>
  );
}
