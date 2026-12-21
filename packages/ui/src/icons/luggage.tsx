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
