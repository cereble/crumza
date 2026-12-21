import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Portfolio. */
export function PortfolioIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="portfolio">
      <g data-part="case">
        <g data-part="lid">
          <g transform="rotate(-16 3.5 13.78)">
            <path d="M8.67 8.52C8.67 5.8 9.25 5.18 12 5.18S15.33 5.8 15.33 8.52" />
            <path
              data-fill="solid"
              fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
              d="M3.5 13.78V12.79C3.5 9.65 4.66 8.52 7.79 8.52H16.21C19.34 8.52 20.5 9.65 20.5 12.79V13C20.5 13.55 20.26 13.78 19.68 13.78Z"
            />
          </g>
        </g>
        <g data-part="sheet" opacity="0">
          <path
            data-fill="paper"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M11.73 14.4V10.89C11.73 8.93 12.42 8.24 14.38 8.24H17.51C19.47 8.24 20.16 8.93 20.16 10.89V14.4"
          />
          <path d="M14.54 10.96h1.99" />
        </g>
        <path
          data-fill="paper"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          stroke="none"
          d="M3.5 13.78H19.68C20.26 13.78 20.5 14.01 20.5 14.56V16.45C20.5 19.78 19.32 20.93 15.98 20.93H8.02C4.68 20.93 3.5 19.78 3.5 16.45Z"
        />
        <g data-fill="solid">
          <path d="M3.5 13.78H19.68C20.26 13.78 20.5 14.01 20.5 14.56V16.45C20.5 19.78 19.32 20.93 15.98 20.93H8.02C4.68 20.93 3.5 19.78 3.5 16.45Z" />
          <path data-fill="cutout" d="M10.56 17.34h2.88" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
