import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Snowflake. */
export function SnowflakeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="snowflake">
      <path
        data-part="flake"
        data-fill="ink"
        d="M11.19 9.39Q12 8.88 12.81 9.39L13.86 9.99Q14.7 10.44 14.67 11.4L14.67 12.6Q14.7 13.56 13.86 14.01L12.81 14.61Q12 15.12 11.19 14.61L10.14 14.01Q9.3 13.56 9.33 12.6L9.33 11.4Q9.3 10.44 10.14 9.99ZM12 9.1L12 3.2M14.51 10.55L19.62 7.6M14.51 13.45L19.62 16.4M12 14.9L12 20.8M9.49 13.45L4.38 16.4M9.49 10.55L4.38 7.6M9.72 4.6L12 6.4L14.28 4.6M17.27 6.33L16.85 9.2L19.55 10.27M19.55 13.73L16.85 14.8L17.27 17.67M14.28 19.4L12 17.6L9.72 19.4M6.73 17.67L7.15 14.8L4.45 13.73M4.45 10.27L7.15 9.2L6.73 6.33"
      />
    </AnimatedIcon>
  );
}
