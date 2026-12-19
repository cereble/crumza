import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Heart broken. */
export function HeartBrokenIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="heart-broken">
      <path
        data-part="left"
        data-fill="solid"
        d="M9.79 5.88Q10.01 5.42 9.65 5.03C8.98 4.3 8.22 3.93 7.21 3.93C4.63 3.93 2.97 6.02 2.97 9.12C2.97 11.55 3.83 13.4 5.12 15.18Q7.13 17.95 9.65 19.69Q10.41 20.2 10.24 19.31L9.23 15.23Q9.04 14.42 9.35 13.72L9.99 12Q10.23 11.49 9.68 11.25L8.13 10.55Q7.56 10.3 7.86 9.64Z"
      />
      <path
        data-part="right"
        data-fill="solid"
        d="M14.16 5.09C14.89 4.31 15.69 3.93 16.79 3.93C19.37 3.93 21.03 6.02 21.03 9.12C21.03 11.55 20.17 13.4 18.88 15.18Q16.87 17.95 14.35 19.69Q13.85 20.02 13.72 19.43L12.79 14.99Q12.65 14.39 12.96 13.75L14.43 10.59Q14.8 9.85 14.09 9.54L12.77 8.88Q12.1 8.59 12.43 7.98L13.65 5.78Q13.87 5.39 14.16 5.09Z"
      />
    </AnimatedIcon>
  );
}
