import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Caret up. */
export function CaretUpIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="caret-up">
      <path
        data-part="wedge"
        data-fill="solid"
        d="M12 16.56C9.9 16.56 7.62 16.53 6.22 16.4C4.62 16.25 4.22 15.43 5.12 13.98C6.34 12.02 8.72 8.98 10.35 7.28C11.02 6.58 11.48 6.31 12 6.31C12.52 6.31 12.98 6.58 13.65 7.28C15.28 8.98 17.66 12.02 18.88 13.98C19.78 15.43 19.38 16.25 17.78 16.4C16.38 16.53 14.1 16.56 12 16.56Z"
      />
    </AnimatedIcon>
  );
}
