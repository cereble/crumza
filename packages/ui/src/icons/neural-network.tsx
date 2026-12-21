import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Neural network. */
export function NeuralNetworkIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="neural-network">
      <g data-part="cortex">
        <path
          data-fill="solid"
          d="M12 6.4C12 2.12 6.17 1.81 5.43 6.79C2.18 7.43 1.57 11.94 4.09 13.88C2.88 16.3 4.67 19.16 7.27 18.83C8.29 21.97 12 21.41 12 18.08V6.4Z"
        />
        <path d="M5.43 6.79Q5.54 7.877 5.78 8.42M4.09 13.88Q4.84 14.52 5.63 14.43" />
        <path data-fill="cutout" d="M5.78 8.42Q6.35 9.71 8.09 9.77M5.63 14.43Q7.21 14.25 8.18 15.67" />
      </g>
      <g data-part="upper">
        <path d="M12 7.75H13.73Q14.71 7.75 15.4 7.06L16.43 6.03" />
        <circle data-fill="solid" cx="17.88" cy="4.58" r="2.05" />
      </g>
      <g data-part="middle">
        <path d="M12 12H17.67" />
        <circle data-fill="solid" cx="19.72" cy="12" r="2.05" />
      </g>
      <g data-part="lower">
        <path d="M12 16.25H13.73Q14.71 16.25 15.4 16.94L16.43 17.97" />
        <circle data-fill="solid" cx="17.88" cy="19.42" r="2.05" />
      </g>
    </AnimatedIcon>
  );
}
