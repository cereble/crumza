import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Shield. */
export function ShieldIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shield">
      <path
        data-part="crest"
        data-fill="solid"
        d="M12 3C13.48 3 14.62 4.28 17.03 4.83C19.32 5.35 19.82 6.12 19.82 8.65V10.55C19.82 15.83 16.61 18.96 13.28 20.54C12.73 20.8 12.38 20.96 12 20.96C11.62 20.96 11.27 20.8 10.72 20.54C7.39 18.96 4.18 15.83 4.18 10.55V8.65C4.18 6.12 4.68 5.35 6.97 4.83C9.38 4.28 10.52 3 12 3Z"
      />
      <path data-part="shot" opacity="0" d="M1.48 2.76h1.6" />
    </AnimatedIcon>
  );
}
