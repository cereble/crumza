import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Luggage. */
export function LuggageIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="luggage">
      <g data-part="roll">
        <g data-part="settle">
          <g data-part="grip">
            <path d="M9.33 8.35V5.32C9.33 3.71 9.87 3.14 11.36 3.14H12.64C14.13 3.14 14.67 3.71 14.67 5.32V8.35" />
          </g>
          <path d="M7.98 18.25V21.36M16.02 18.25V21.36" />
          <circle data-fill="always" cx="7.98" cy="21.36" r=".51" />
          <circle data-fill="always" cx="16.02" cy="21.36" r=".51" />
          <path
            data-fill="surface"
            d="M9.66 6.91H14.34C17.53 6.91 18.66 8.01 18.66 11.04V15.15C18.66 18.16 17.53 19.28 14.34 19.28H9.66C6.47 19.28 5.34 18.16 5.34 15.15V11.04C5.34 8.01 6.47 6.91 9.66 6.91Z"
          />
          <path data-fill="cutout" d="M8.32 10.99V15.2M12 10.31V15.88M15.68 10.99V15.2" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Suitcase. */
export function LuggageIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="luggage-2">
      <g data-part="trunk">
        <path
          data-fill="solid"
          d="M20.97 13.56V16.35C20.97 19.65 19.73 20.84 16.37 20.84H7.63C4.27 20.84 3.03 19.65 3.03 16.35V13.56"
        />
        <g data-part="lid">
          <path d="M8.99 8.74V6.83C8.99 4.88 9.56 4.12 11.41 4.12H12.59C14.44 4.12 15.01 4.88 15.01 6.83V8.74" />
          <path
            data-fill="surface"
            d="M3.03 13.15V11.94C3.03 8.81 4.23 7.65 7.63 7.65H16.37C19.77 7.65 20.97 8.81 20.97 11.94V13.15Z"
          />
        </g>
        <path data-fill="cutout" d="M3.03 13.15H20.97" />
        <path
          stroke="none"
          data-fill="hole"
          d="M1.53 12.3H22.28V14.85H21.82Q21.82 14 20.97 14H3.03Q2.18 14 2.18 14.85H1.53Z"
        />
        <g data-part="left">
          <path data-fill="cutout" d="M7.74 11.75V14.55" />
        </g>
        <g data-part="right">
          <path data-fill="cutout" d="M16.26 11.75V14.55" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Baggage belt. */
export function LuggageIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="luggage-3">
      <path d="M5.16 15.47H18.84C20.83 15.47 21.6 16.41 21.6 18.49S20.83 21.51 18.84 21.51H5.16C3.17 21.51 2.4 20.57 2.4 18.49S3.17 15.47 5.16 15.47Z" />
      <g data-part="travel">
        <path data-fill="always" d="M7.78 18.49H7.79M12 18.49H12.01M16.21 18.49H16.22" />
        <g data-part="tip">
          <g data-part="return">
            <g data-part="handle">
              <path d="M9.59 6.88V5.04C9.59 3.67 10.06 3.14 11.48 3.14H12.52C13.94 3.14 14.41 3.67 14.41 5.04V6.88" />
            </g>
            <path
              data-fill="surface"
              d="M9.12 6.88H14.88C17.03 6.88 17.86 7.72 17.86 9.87V13.09A2.38 2.38 0 0 1 15.48 15.47H8.52A2.38 2.38 0 0 1 6.14 13.09V9.87C6.14 7.72 6.97 6.88 9.12 6.88Z"
            />
            <path data-fill="cutout" d="M6.14 10.87C9.26 11.56 14.74 11.56 17.86 10.87M12 10.44V12.22" />
            <path
              stroke="none"
              data-fill="hole"
              d="M4.82 9.24H5.29Q5.29 9.83 6.14 10.02C9.26 10.71 14.74 10.71 17.86 10.02Q18.71 9.83 18.71 9.24H19.18V12.31H18.71Q18.71 11.91 17.86 11.72C14.74 12.41 9.26 12.41 6.14 11.72Q5.29 11.91 5.29 12.31H4.82Z"
            />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
