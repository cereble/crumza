import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Trending down, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function TrendingDownIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="trending-down">
      <g data-part="hope">
        <path d="M21.5 1.2v2.6M20.2 2.5h2.6" />
      </g>
      <g data-part="dust">
        <path d="M24.13 18.96L26.01 19.64" />
        <path d="M21.99 20.76L22.33 22.73" />
        <path d="M19.36 19.8L17.82 21.09" />
      </g>
      <g data-part="trend">
        <path d="M2.5 7l6 6 4-4 9 9" />
        <path d="M15.5 18h6v-6" />
      </g>
    </AnimatedIcon>
  );
}

/** Trending down 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function TrendingDownIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="trending-down-2">
      <g data-part="ball">
        <circle data-fill="solid" cx="5.5" cy="2.4" r="1.9" />
      </g>
      <g data-part="slope">
        <path d="M3 6h4.5c3.5 0 4.5 2 6.5 4l4.5 4.5" />
        <g data-part="tip">
          <path data-fill="solid" d="M21 12v5h-5z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Trending down 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function TrendingDownIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="trending-down-3">
      <g data-part="debris">
        <path d="M16.46 11.78L18.42 10.4" />
        <path d="M14.78 10.6L15.4 8.28" />
        <path d="M11.4 12L9.32 10.8" />
        <path d="M11.4 15L9.32 16.2" />
        <path d="M12.88 16.28L11.98 18.51" />
      </g>
      <g data-part="fl">
        <path d="M2.5 13H11" />
      </g>
      <g data-part="fr">
        <path d="M17 13h4.5" />
      </g>
      <g data-part="spear">
        <path d="M2.5 4.5l5 5L11 6l4.7 10.96" />
        <path data-fill="solid" d="M13.32 17.98 17 20l1.07-4.06z" />
      </g>
    </AnimatedIcon>
  );
}
