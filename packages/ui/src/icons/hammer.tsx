import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Hammer. */
export function HammerIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="hammer">
      <path
        data-part="tool"
        data-fill="solid"
        d="M9.838 9.17Q10.543 8.379 9.773 7.857C8.759 7.162 7.266 7.006 5.729 7.058C4.428 7.104 4.218 6.477 5.355 5.847C9.798 3.384 13.43 3.315 15.401 5.469C16.397 6.564 16.054 7.245 16.525 8.094C17.111 9.152 17.767 8.457 18.339 9.489L18.634 10.023Q19.26 11.151 18.132 11.776L15.105 13.454Q13.977 14.079 13.352 12.951L13.041 12.391C12.809 11.971 12.87 11.629 12.871 11.342Q12.881 10.514 12.418 11.102L5.972 19.294C3.881 21.917 1.103 19.215 3.127 16.926Z"
      />
      <path data-part="nail" d="M16.17 16.75H19.69M17.93 16.75V20.42" />
    </AnimatedIcon>
  );
}
