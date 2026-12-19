import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Road. */
export function RoadIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="road">
      <path
        data-part="bend"
        data-fill="solid"
        d="M6.27 20.76C3.95 20.76 3.37 20.1 3.45 17.62C3.6 12.71 5.22 8.49 8.09 4.99C9.21 3.62 10.14 3.24 11.94 3.24H15.05C16.59 3.24 17.07 3.69 16.97 5.42C16.69 10.31 17.44 13.67 20.14 18.1C21.33 20.05 20.77 20.76 18.37 20.76Z"
      />
      <path data-part="crest" data-fill="cutout" d="M12.109 6.665A18 18 0 0 0 11.745 8.024" />
      <path data-part="lane" data-fill="cutout" d="M11.314 11.296A18 18 0 0 0 11.314 12.704" />
      <path data-part="exit" data-fill="cutout" d="M11.745 15.976A18 18 0 0 0 12.109 17.335" />
    </AnimatedIcon>
  );
}
