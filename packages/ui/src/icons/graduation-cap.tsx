import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Graduation cap. */
export function GraduationCapIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="graduation-cap">
      <g data-part="tassel">
        <path d="M20.57 9.9V16.25" />
        <path
          data-fill="always"
          stroke="none"
          d="M19.61 15.02C19.88 13.85 21.26 13.85 21.53 15.02L21.94 16.83C22.12 17.63 21.91 17.85 20.57 17.85C19.23 17.85 19.02 17.63 19.2 16.83Z"
        />
      </g>
      <g data-part="hat">
        <path data-fill="solid" d="M6.52 10.25V16.74C6.52 20.8 16.68 20.8 16.68 16.74V10.25Z" />
        <path
          data-fill="hole"
          stroke="none"
          d="M5.48 10.25H17.72V15.69L17.53 15.57Q17.53 14.43 16.47 14.92L13.06 16.49Q11.6 17.16 10.14 16.49L6.73 14.92Q5.67 14.43 5.67 15.57L5.48 15.69Z"
        />
        <path
          data-fill="surface"
          d="M3.45 8.84L10.1 5.79Q11.6 5.1 13.1 5.79L19.75 8.84C21.36 9.58 21.36 10.22 19.75 10.96L13.1 14.01Q11.6 14.7 10.1 14.01L3.45 10.96C1.84 10.22 1.84 9.58 3.45 8.84Z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Graduate. */
export function GraduationCapIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="graduation-cap-2">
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

/** Cap toss. */
export function GraduationCapIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="graduation-cap-3">
      <g data-part="mortarboard">
        <path
          data-fill="solid"
          d="M6.52 12.77L7.61 17.14C8.14 19.25 10.18 19.84 13.17 19.09C16.16 18.35 17.69 16.87 17.16 14.76L16.07 10.39Z"
        />
        <path
          data-fill="hole"
          stroke="none"
          d="M4.69 11.77L17.21 8.64L18.32 13.08L14.25 16.45Q12.81 17.64 10.97 17.27L5.8 16.2Z"
        />
        <g data-part="tassel">
          <path d="M19.52 8.9L20.43 14.86" />
          <path
            data-fill="always"
            stroke="none"
            d="M19.26 15.36C18.82 12.55 21.28 12.18 21.71 14.98Q21.84 15.9 20.62 16.09Q19.39 16.27 19.26 15.36Z"
          />
        </g>
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M3.37 11.81L8.88 7.23Q9.98 6.31 11.38 6.6L18.39 8.06Q20.85 8.57 18.92 10.18L13.42 14.75Q12.31 15.67 10.91 15.38L3.9 13.92Q1.45 13.41 3.37 11.81Z"
        />
      </g>
      <path
        data-part="spark"
        data-fill="always"
        stroke="none"
        d="M4.2 2.49Q4.53 1.43 4.86 2.49C5.39 3.88 5.39 3.88 6.78 4.41Q7.84 4.74 6.78 5.07C5.39 5.6 5.39 5.6 4.86 6.99Q4.53 8.05 4.2 6.99C3.67 5.6 3.67 5.6 2.28 5.07Q1.22 4.74 2.28 4.41C3.67 3.88 3.67 3.88 4.2 2.49Z"
      />
      <path
        data-part="glint"
        data-fill="always"
        stroke="none"
        d="M3.56 18.35Q3.79 17.63 4.02 18.35C4.38 19.31 4.38 19.31 5.34 19.67Q6.06 19.9 5.34 20.13C4.38 20.49 4.38 20.49 4.02 21.45Q3.79 22.17 3.56 21.45C3.2 20.49 3.2 20.49 2.24 20.13Q1.52 19.9 2.24 19.67C3.2 19.31 3.2 19.31 3.56 18.35Z"
      />
      <path data-part="twist" opacity="0" d="M8.52 21.33Q7.72 20.23 8.77 19.09" />
      <path data-part="sprinkle" opacity="0" d="M14.21 19.55L14.7 20.26" />
      <path data-part="curl" opacity="0" d="M19.3 20.08Q20.82 19.82 20.97 18.52" />
    </AnimatedIcon>
  );
}
