import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Tag. */
export function TagIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="tag">
      <path
        data-part="stock"
        data-fill="solid"
        d="M3.12 7.78C3.12 4 4 3.12 7.78 3.12H9.15C11.86 3.12 12.33 3.53 14.33 5.53L19.27 10.47C21.62 12.82 21.62 13.84 19.27 16.19L16.19 19.27C13.84 21.62 12.82 21.62 10.47 19.27L5.53 14.33C3.53 12.33 3.12 11.86 3.12 9.15Z"
      />
      <circle data-fill="hole" fill="currentColor" stroke="none" cx="8.04" cy="8.04" r="1.78" />
      <path data-part="name" data-fill="cutout" opacity="0" d="M10.37 13.73L13.73 10.37" />
      <path data-part="price" data-fill="cutout" opacity="0" d="M13.05 16.41L15.03 14.43" />
    </AnimatedIcon>
  );
}
