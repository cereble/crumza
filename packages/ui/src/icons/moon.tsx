import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Moon. */
export function MoonIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="moon">
      <path
        data-part="crescent"
        data-fill="solid"
        d="M3.2 12C3.2 7.62 5.11 4.69 8.25 3.78C9.82 3.325 10.59 4.14 10.185 5.625C10.005 6.285 9.94 6.76 9.94 7.54C9.94 11.52 12.48 14.06 16.46 14.06C17.24 14.06 17.715 13.995 18.375 13.815C19.86 13.41 20.675 14.18 20.22 15.75C19.31 18.89 16.38 20.8 12 20.8C6.87 20.8 3.2 17.13 3.2 12Z"
      />
      <path
        data-part="glint"
        data-fill="solid"
        d="M17.5 3.28C18.5 5.341 18.659 5.5 20.72 6.5C18.659 7.5 18.5 7.659 17.5 9.72C16.5 7.659 16.341 7.5 14.28 6.5C16.341 5.5 16.5 5.341 17.5 3.28Z"
      />
      <path
        data-part="west"
        data-fill="always"
        stroke="none"
        opacity="0"
        d="M3.82 1.96c.13-.39.53-.39.66 0 .26.78.59 1.11 1.37 1.37 .39.13.39.53 0 .66-.78.26-1.11.59-1.37 1.37-.13.39-.53.39-.66 0-.26-.78-.59-1.11-1.37-1.37-.39-.13-.39-.53 0-.66.78-.26 1.11-.59 1.37-1.37Z"
      />
      <path
        data-part="east"
        data-fill="always"
        stroke="none"
        opacity="0"
        d="M19.54 2.32c.13-.39.53-.39.66 0 .26.78.59 1.11 1.37 1.37 .39.13.39.53 0 .66-.78.26-1.11.59-1.37 1.37-.13.39-.53.39-.66 0-.26-.78-.59-1.11-1.37-1.37-.39-.13-.39-.53 0-.66.78-.26 1.11-.59 1.37-1.37Z"
      />
    </AnimatedIcon>
  );
}
