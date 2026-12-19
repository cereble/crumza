import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Book. */
export function BookIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="book">
      <g data-part="binding">
        <path d="M4.05 18.46C4.05 20.18 5.24 21.22 7.42 21.22H19.95M18.25 15.87C17.3 17.33 17.3 19.66 18.25 21.17" />
        <path
          data-fill="solid"
          d="M4.05 18.46V7.73C4.05 4.06 5.39 2.78 9.11 2.78H16.46C19.05 2.78 19.95 3.74 19.95 6.32V14.6C19.95 15.44 19.72 15.68 18.9 15.68H7.42C5.24 15.68 4.05 16.73 4.05 18.46Z"
        />
        <path data-part="title" data-fill="cutout" pathLength="1" d="M8.42 6.96H15.58" />
        <path data-part="author" data-fill="cutout" pathLength="1" d="M10.41 10.17H13.59" />
        <g data-part="leaf" opacity="0">
          <path data-fill="paper" stroke="none" d="M6.81 3.63H16.46C18.52 3.63 19.1 4.24 19.1 6.32V14.83H6.81Z" />
          <path
            data-part="ribbon"
            data-fill="solid"
            pathLength="1"
            d="M12.21 3.11V11.47C12.21 12.23 12.27 12.29 12.84 11.84L14.23 10.86L15.62 11.84C16.19 12.29 16.25 12.23 16.25 11.47V3.11"
          />
        </g>
        <path data-part="edge" opacity="0" d="M8.64 3.81V15.53" />
      </g>
    </AnimatedIcon>
  );
}

/** Stack of books. */
export function BookIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="book-2">
      <g data-part="shelf">
        <g data-part="top">
          <path
            data-fill="solid"
            d="M16.73 3.29H6.7C5.47 3.29 4.8 3.98 4.8 5.07S5.47 6.85 6.7 6.85H16.73C17.3 6.85 17.49 6.66 17.01 6.23C16.16 5.45 16.16 4.69 17.01 3.91C17.49 3.48 17.3 3.29 16.73 3.29Z"
          />
          <path data-fill="cutout" d="M8.92 4.33V5.8" />
        </g>
        <g data-part="middle">
          <path
            data-fill="solid"
            d="M5.92 10.05H19.16C20.53 10.05 21.27 10.82 21.27 12S20.53 13.95 19.16 13.95H5.92C5.33 13.95 5.14 13.76 5.63 13.31C6.6 12.42 6.6 11.58 5.63 10.69C5.14 10.24 5.33 10.05 5.92 10.05Z"
          />
          <path data-fill="cutout" d="M16.84 11.19V12.81" />
        </g>
        <g data-part="bottom">
          <path
            data-fill="solid"
            d="M15.79 17.15H5.67C4.44 17.15 3.77 17.84 3.77 18.93S4.44 20.71 5.67 20.71H15.79C16.35 20.71 16.54 20.52 16.07 20.09C15.22 19.31 15.22 18.55 16.07 17.77C16.54 17.34 16.35 17.15 15.79 17.15Z"
          />
          <path data-fill="cutout" d="M7.89 18.19V19.66" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Storybook. */
export function BookIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="book-3">
      <g data-part="scene">
        <path
          data-part="star"
          pathLength="1"
          data-fill="solid"
          d="M11.44 2.77Q12 1.49 12.56 2.77C13.22 4.28 13.68 4.72 15.27 5.39Q16.49 5.91 15.27 6.43C13.68 7.1 13.22 7.54 12.56 9.05Q12 10.33 11.44 9.05C10.78 7.54 10.32 7.1 8.73 6.43Q7.51 5.91 8.73 5.39C10.32 4.72 10.78 4.28 11.44 2.77Z"
        />
        <path
          data-part="castle"
          pathLength="1"
          data-fill="solid"
          opacity="0"
          d="M3.49 7.24Q3.49 7.84 4.07 7.84C6.26 7.84 8.37 8.3 10.1 9.17V8.39C10.1 5.87 13.9 5.87 13.9 8.39V9.17C15.63 8.3 17.74 7.84 19.93 7.84Q20.51 7.84 20.51 7.24V4.68Q20.51 3.56 19.39 3.56H18.34Q17.8 3.56 17.8 4.1V5.3H14.82V3.22Q14.82 2.33 13.93 2.33H10.07Q9.18 2.33 9.18 3.22V5.3H6.2V4.1Q6.2 3.56 5.66 3.56H4.61Q3.49 3.56 3.49 4.68Z"
        />
      </g>
      <g data-part="pages">
        <path data-part="turn" opacity="0" d="M12 13.71C10.36 12.15 7.62 11.22 4.82 11.16" />
        <path
          data-fill="surface"
          d="M12 13.71C10.04 11.9 7.74 11.07 4.46 11.02C2.97 11 2.5 11.51 2.5 13.03V17.32C2.5 18.74 2.96 19.22 4.42 19.29C7.32 19.43 9 19.97 10.77 21C11.63 21.5 12.37 21.5 13.23 21C15 19.97 16.68 19.43 19.58 19.29C21.04 19.22 21.5 18.74 21.5 17.32V13.03C21.5 11.51 21.03 11 19.54 11.02C16.26 11.07 13.96 11.9 12 13.71Z"
        />
        <path data-fill="cutout" d="M12 14.54V20.4" />
      </g>
    </AnimatedIcon>
  );
}
