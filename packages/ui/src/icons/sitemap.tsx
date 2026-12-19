import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Sitemap. */
export function SitemapIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sitemap">
      <g data-part="root">
        <path d="M12 7.8V10.49" />
        <g data-part="page">
          <path
            data-fill="solid"
            d="M10.57 3.06H13.43C14.904 3.06 15.56 3.716 15.56 5.19V5.45C15.56 6.924 14.904 7.58 13.43 7.58H10.57C9.096 7.58 8.44 6.924 8.44 5.45V5.19C8.44 3.716 9.096 3.06 10.57 3.06Z"
          />
        </g>
      </g>
      <g data-part="links">
        <path d="M12 9.31V15.32M4.39 15.32V13.7C4.39 12.439 5.039 11.79 6.3 11.79H17.7C18.961 11.79 19.61 12.439 19.61 13.7V15.32" />
        <g data-part="left">
          <path d="M4.39 14.82V16.3" />
          <path
            data-fill="solid"
            d="M4.15 16.44H4.63C5.966 16.44 6.56 17.034 6.56 18.37V18.89C6.56 20.226 5.966 20.82 4.63 20.82H4.15C2.814 20.82 2.22 20.226 2.22 18.89V18.37C2.22 17.034 2.814 16.44 4.15 16.44Z"
          />
        </g>
        <g data-part="center">
          <path d="M12 14.82V16.3" />
          <path
            data-fill="solid"
            d="M11.76 16.44H12.24C13.576 16.44 14.17 17.034 14.17 18.37V18.89C14.17 20.226 13.576 20.82 12.24 20.82H11.76C10.424 20.82 9.83 20.226 9.83 18.89V18.37C9.83 17.034 10.424 16.44 11.76 16.44Z"
          />
        </g>
        <g data-part="right">
          <path d="M19.61 14.82V16.3" />
          <path
            data-fill="solid"
            d="M19.37 16.44H19.85C21.186 16.44 21.78 17.034 21.78 18.37V18.89C21.78 20.226 21.186 20.82 19.85 20.82H19.37C18.034 20.82 17.44 20.226 17.44 18.89V18.37C17.44 17.034 18.034 16.44 19.37 16.44Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
