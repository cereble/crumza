import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Call in circle. */
export function CallInCircleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="call-in-circle">
      <circle data-part="dial" data-fill="solid" cx="12" cy="12" r="9.82" />
      <path
        data-part="call"
        data-fill="hole"
        stroke="none"
        fill="currentColor"
        d="M9.879 14.121C7.731 11.974 6.589 9.417 7.634 7.776C8.021 7.173 8.571 6.718 9.24 6.469Q10.272 6.086 10.716 7.025L11.371 8.415Q11.788 9.299 11.084 9.84Q10.339 10.409 10.87 11.125C11.428 11.881 12.119 12.572 12.875 13.13Q13.591 13.661 14.16 12.916Q14.701 12.212 15.585 12.629L16.975 13.284Q17.914 13.728 17.531 14.76C17.282 15.429 16.827 15.979 16.224 16.366C14.583 17.411 12.026 16.269 9.879 14.121Z"
      />
      <path data-part="voice" data-fill="cutout" opacity="0" d="M12.771 9.631Q14.128 9.872 14.369 11.229" />
      <path data-part="reply" data-fill="cutout" opacity="0" d="M13.655 6.216Q17.07 6.93 17.784 10.345" />
    </AnimatedIcon>
  );
}
