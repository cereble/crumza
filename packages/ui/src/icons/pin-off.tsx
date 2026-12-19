import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Pin off. */
export function PinOffIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pin-off">
      <g data-part="release">
        <g data-part="tack">
          <path
            stroke="none"
            data-fill="always"
            d="M6.336 16.292L3.529 19.594C2.942 20.266 3.734 21.058 4.406 20.471L7.708 17.664Z"
          />
          <path
            data-fill="solid"
            d="M12.41 7.743L12.665 7.489C13.669 6.485 12.467 4.971 13.761 3.677C15.239 2.2 16.236 3.14 18.548 5.452C20.86 7.764 21.8 8.761 20.323 10.239C19.029 11.533 17.515 10.331 16.511 11.335L16.257 11.59"
          />
          <path
            data-fill="solid"
            d="M7.743 12.41L7.658 12.495C6.683 13.471 5.297 11.038 4.08 12.255C3.034 13.301 3.889 14.157 6.866 17.134C9.843 20.111 10.699 20.966 11.745 19.92C12.962 18.703 10.529 17.317 11.505 16.342L11.59 16.257"
          />
          <path
            stroke="none"
            data-fill="solid"
            d="M12.99 7.163L11.809 8.344L15.656 12.191L16.837 11.01ZM7.163 12.99L8.344 11.809L12.191 15.656L11.01 16.837Z"
          />
          <g data-part="neck" opacity="0">
            <path data-fill="solid" stroke="none" d="M12.919 7.234L7.234 12.919L11.081 16.766L16.766 11.081Z" />
            <path d="M12.431 7.722L7.722 12.431M16.278 11.569L11.569 16.278" />
          </g>
        </g>
        <path data-part="slash" data-fill="ink" d="M4.15 4.15L19.85 19.85" />
      </g>
    </AnimatedIcon>
  );
}
