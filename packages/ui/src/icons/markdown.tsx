import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Markdown. */
export function MarkdownIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="markdown">
      <path
        data-part="key"
        data-fill="solid"
        d="M7.38 4.2H16.62C20.55 4.2 21.9 5.55 21.9 9.48V14.52C21.9 18.45 20.55 19.8 16.62 19.8H7.38C3.45 19.8 2.1 18.45 2.1 14.52V9.48C2.1 5.55 3.45 4.2 7.38 4.2Z"
      />
      <path
        data-part="glyph"
        data-fill="cutout"
        d="M5.37 15.24V9.1C5.37 8.57 5.67 8.5 5.96 8.89L7.82 11.74Q8.19 12.3 8.56 11.74L10.42 8.89C10.71 8.5 11.01 8.57 11.01 9.1V15.24"
      />
      <path
        data-part="down"
        data-fill="cutout"
        d="M16.42 8.84V14.95M14.09 12.8L15.52 14.38Q16.42 15.52 17.32 14.38L18.75 12.8"
      />
    </AnimatedIcon>
  );
}
