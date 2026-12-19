import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** RSS. */
export function RssIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="rss">
      <path
        data-part="source"
        data-fill="solid"
        d="M5.5 16.3C6.95 16.3 7.7 17.05 7.7 18.5S6.95 20.7 5.5 20.7S3.3 19.95 3.3 18.5S4.05 16.3 5.5 16.3Z"
      />
      <path data-part="inner" data-fill="ink" d="M3.5 10.25C9.5 10.25 13.75 14.5 13.75 20.5" />
      <path data-part="outer" data-fill="ink" d="M3.5 4C13.5 4 20 10.5 20 20.5" />
    </AnimatedIcon>
  );
}
