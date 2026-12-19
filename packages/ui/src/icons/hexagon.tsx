import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Hexagon. */
export function HexagonIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="hexagon">
      <path
        data-part="rim"
        data-fill="solid"
        d="M10.155 3.175C11.194 2.575 12.806 2.575 13.845 3.175L18.72 5.99C19.759 6.59 20.565 7.986 20.565 9.185L20.565 14.815C20.565 16.014 19.759 17.41 18.72 18.01L13.845 20.825C12.806 21.425 11.194 21.425 10.155 20.825L5.28 18.01C4.241 17.41 3.435 16.014 3.435 14.815L3.435 9.185C3.435 7.986 4.241 6.59 5.28 5.99Z"
      />
      <path data-part="west" opacity="0" data-fill="cutout" d="M11.831 11.903L3.968 7.363" />
      <path data-part="east" opacity="0" data-fill="cutout" d="M12.169 11.903L20.032 7.363" />
      <path data-part="stem" opacity="0" data-fill="cutout" d="M12 12.195L12 21.275" />
    </AnimatedIcon>
  );
}
