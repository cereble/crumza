import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Graduate. */
export function GraduateIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="graduate">
      <g data-part="gown">
        <path
          data-fill="solid"
          d="M4.57 21.09C4.97 18.86 6.41 17.72 8.63 17.33Q9.28 17.19 9.78 17.58L11.44 18.85Q12 19.27 12.56 18.85L14.22 17.58Q14.72 17.19 15.37 17.33C17.59 17.72 19.03 18.86 19.43 21.09"
        />
        <path data-fill="solid" stroke="none" d="M4.57 20.83H19.43V21.94H4.57Z" />
      </g>
      <g data-part="graduate">
        <g data-part="tassel">
          <path d="M19.75 5.99V11.37" />
          <path
            data-fill="always"
            stroke="none"
            d="M18.49 12.1C18.49 8.92 21.01 8.92 21.01 12.1Q21.01 13.13 19.75 13.13Q18.49 13.13 18.49 12.1Z"
          />
        </g>
        <path
          data-fill="paper"
          stroke="none"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M6.33 6.41V11.19C6.33 16.26 17.67 16.26 17.67 11.19V6.41Z"
        />
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M8.14 6.41V10.38C8.14 15.69 15.86 15.69 15.86 10.38V6.41Z"
        />
        <path data-fill="hole" stroke="none" d="M7.01 5.68H16.99V9.46L13.37 10.73Q12 11.2 10.63 10.73L7.01 9.46Z" />
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M4.96 5.02L10.74 2.99Q12 2.55 13.26 2.99L19.04 5.02Q21.63 5.94 19.04 6.86L13.26 8.89Q12 9.33 10.74 8.89L4.96 6.86Q2.37 5.94 4.96 5.02Z"
        />
      </g>
      <path
        data-part="spark"
        opacity="0"
        data-fill="always"
        stroke="none"
        d="M19.14 9.49Q19.47 8.59 19.80 9.49C20.25 10.72 20.42 10.89 21.65 11.34Q22.55 11.67 21.65 12.00C20.42 12.45 20.25 12.62 19.80 13.85Q19.47 14.75 19.14 13.85C18.69 12.62 18.52 12.45 17.29 12.00Q16.39 11.67 17.29 11.34C18.52 10.89 18.69 10.72 19.14 9.49Z"
      />
    </AnimatedIcon>
  );
}
