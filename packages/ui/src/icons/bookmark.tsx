import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bookmark, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BookmarkIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bookmark">
      <g data-part="ribbon">
        <path data-fill="solid" d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
      </g>
      <g data-part="spark">
        <path data-fill="cutout" d="M12 8.2v3.6M10.2 10h3.6" />
      </g>
    </AnimatedIcon>
  );
}

/** Bookmark 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BookmarkIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bookmark-2">
      <g data-part="lines">
        <path d="M3 9.5H1M3 13.5H.5M21 9.5h2M21 13.5h2.5" />
      </g>
      <g data-part="snap">
        <path d="M12.92 21.77L14.76 23.31" />
        <path d="M12 22.2L12 24.6" />
        <path d="M11.08 21.77L9.24 23.31" />
      </g>
      <g data-part="ribbon">
        <path data-fill="solid" d="M18.5 21l-6.5-3.8L5.5 21V5.5A2.5 2.5 0 0 1 8 3h8a2.5 2.5 0 0 1 2.5 2.5z" />
        <path data-fill="cutout" data-part="tick" pathLength="1" d="M9 10.3l2.1 2.1 3.9-4.2" />
      </g>
    </AnimatedIcon>
  );
}

/** Bookmark 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BookmarkIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bookmark-3">
      <g data-part="dust">
        <path d="M4 21.5c-1.2-.2-2 .3-2.4 1.2M20 21.5c1.2-.2 2 .3 2.4 1.2" />
      </g>
      <g data-part="jump">
        <g data-part="book">
          <path
            data-fill="solid"
            d="M6.5 3h11A2.5 2.5 0 0 1 20 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 18.5v-13A2.5 2.5 0 0 1 6.5 3z"
          />
          <path data-fill="cutout" d="M8 3v18" />
          <g data-part="ribbon">
            <path data-fill="knockout" d="M12 3v7.5l2.25-1.7 2.25 1.7V3z" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
