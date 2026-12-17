import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Notebook, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function NotebookIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="notebook">
      <g data-part="dust">
        <path d="M22 7.5h2M22.5 12H25M22 16.5h2" />
      </g>
      <g data-part="book">
        <g data-part="page">
          <rect data-fill="solid" x="6.5" y="3" width="13" height="18" rx="2.5" />
          <path data-fill="cutout" data-part="w1" pathLength="1" d="M10.5 8h5.5" />
          <path data-fill="cutout" data-part="w2" pathLength="1" d="M10.5 12h5.5" />
          <path data-fill="cutout" data-part="w3" pathLength="1" d="M10.5 16h3" />
        </g>
        <g data-part="cover">
          <rect data-fill="solid" x="6.5" y="3" width="13" height="18" rx="2.5" />
          <path data-fill="cutout" d="M12 9h4" />
        </g>
        <g data-part="rings">
          <path d="M4 7.5h3M4 12h3M4 16.5h3" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Notebook 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function NotebookIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="notebook-2">
      <g data-part="rip">
        <path d="M4.5 3 3 1.5M19.5 3 21 1.5" />
      </g>
      <g data-part="fresh">
        <path d="M21.5 9.8v2.4M20.3 11h2.4" />
      </g>
      <g data-part="under">
        <path
          data-fill="solid"
          d="M7.5 5h9A2.5 2.5 0 0 1 19 7.5V17l-4.5 4.5h-7A2.5 2.5 0 0 1 5 19V7.5A2.5 2.5 0 0 1 7.5 5z"
        />
        <path data-fill="cutout" d="M19 17h-2.5a2 2 0 0 0-2 2v2.5" />
      </g>
      <g data-part="sheet">
        <path
          data-fill="solid"
          d="M7.5 5h9A2.5 2.5 0 0 1 19 7.5V17l-4.5 4.5h-7A2.5 2.5 0 0 1 5 19V7.5A2.5 2.5 0 0 1 7.5 5z"
        />
        <path data-fill="cutout" d="M19 17h-2.5a2 2 0 0 0-2 2v2.5" />
        <path data-fill="cutout" data-part="s1" pathLength="1" d="M8.5 11h7" />
        <path data-fill="cutout" data-part="s2" pathLength="1" d="M8.5 15h4" />
      </g>
      <g data-part="coils">
        <path data-fill="cutout" d="M8.5 6.5v.5M12 6.5v.5M15.5 6.5v.5" />
        <path d="M8.5 3v2.5M12 3v2.5M15.5 3v2.5" />
      </g>
    </AnimatedIcon>
  );
}

/** Notebook 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function NotebookIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="notebook-3">
      <g data-part="whoosh">
        <path d="M9 2.5a4.5 4.5 0 0 1 6 0" />
      </g>
      <g data-part="spread">
        <rect data-fill="solid" x="2.5" y="5" width="19" height="14" rx="2.5" />
        <path data-fill="cutout" d="M12 5v14" />
        <path data-fill="cutout" data-part="l1" pathLength="1" d="M6 10h2.5" />
        <path data-fill="cutout" data-part="l2" pathLength="1" d="M6 14h2.5" />
        <path data-fill="cutout" data-part="r1" pathLength="1" d="M15.5 10h2.5" />
        <path data-fill="cutout" data-part="r2" pathLength="1" d="M15.5 14h2.5" />
      </g>
      <g data-part="leaf-a">
        <path data-fill="knockout" d="M12 5h7A2.5 2.5 0 0 1 21.5 7.5v9A2.5 2.5 0 0 1 19 19h-7" />
      </g>
      <g data-part="leaf-b">
        <path data-fill="knockout" d="M12 5h7A2.5 2.5 0 0 1 21.5 7.5v9A2.5 2.5 0 0 1 19 19h-7" />
      </g>
    </AnimatedIcon>
  );
}
