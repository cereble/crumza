import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Shape collection. */
export function ShapeCollectionIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shape-collection">
      <circle data-part="ring" data-fill="solid" cx="6.55" cy="6.55" r="3.2" />
      <path
        data-part="tile"
        data-fill="solid"
        d="M16.62 3.47L18.28 3.47C19.956 3.47 20.53 4.044 20.53 5.72L20.53 7.38C20.53 9.056 19.956 9.63 18.28 9.63L16.62 9.63C14.944 9.63 14.37 9.056 14.37 7.38L14.37 5.72C14.37 4.044 14.944 3.47 16.62 3.47Z"
      />
      <path
        data-part="gem"
        data-fill="solid"
        d="M18.596 14.395L20.505 16.304C21.358 17.158 21.358 17.742 20.505 18.596L18.596 20.505C17.742 21.358 17.158 21.358 16.304 20.505L14.395 18.596C13.542 17.742 13.542 17.158 14.395 16.304L16.304 14.395C17.158 13.542 17.742 13.542 18.596 14.395Z"
      />
      <path
        data-part="peak"
        data-fill="solid"
        d="M5.287 14.7C6.075 13.351 7.025 13.351 7.813 14.7L10.056 18.605C10.749 19.821 10.369 20.477 8.944 20.477H4.156C2.731 20.477 2.351 19.821 3.044 18.605Z"
      />
    </AnimatedIcon>
  );
}
