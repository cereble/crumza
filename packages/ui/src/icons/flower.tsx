import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Flower. */
export function FlowerIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="flower">
      <path
        data-part="left"
        data-fill="solid"
        d="M12 20.99C7.89 21.06 5.56 19.81 4.63 16Q4.41 15.1 5.38 15.21C9.49 15.69 11.37 17.21 12 20.99Z"
      />
      <path
        data-part="right"
        data-fill="solid"
        d="M12 20.99C16.11 21.06 18.44 19.81 19.37 16Q19.59 15.1 18.62 15.21C14.51 15.69 12.63 17.21 12 20.99Z"
      />
      <g data-part="stem">
        <path d="M12 20.99V11.45" />
        <path
          data-part="west"
          data-fill="solid"
          d="M12 11.45C6.97 11.45 5.27 9.87 4.82 5.65Q4.69 4.5 5.94 4.69C9.92 5.3 11.95 6.95 12 11.45Z"
        />
        <path
          data-part="east"
          data-fill="solid"
          d="M12 11.45C17.03 11.45 18.73 9.87 19.18 5.65Q19.31 4.5 18.06 4.69C14.08 5.3 12.05 6.95 12 11.45Z"
        />
        <g data-part="petal">
          <path
            data-fill="surface"
            d="M12 11.45C8.35 9.48 8.68 6.36 11.23 3.34Q12 2.42 12.77 3.34C15.32 6.36 15.65 9.48 12 11.45Z"
          />
          <path
            data-fill="hole"
            stroke="none"
            d="M12 10.44C10.06 9.57 9.84 7.48 11.64 5.4Q12 4.96 12.36 5.4C14.16 7.48 13.94 9.57 12 10.44Z"
          />
        </g>
      </g>
      <circle data-part="pollen-l" data-fill="always" stroke="none" opacity="0" cx="7" cy="6" r="1.1" />
      <circle data-part="pollen-r" data-fill="always" stroke="none" opacity="0" cx="17" cy="6" r=".98" />
    </AnimatedIcon>
  );
}
