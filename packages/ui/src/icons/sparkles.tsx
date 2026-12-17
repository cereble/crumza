import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Sparkles, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SparklesIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sparkles">
      <g data-part="flash">
        <path d="M18.72 5.28L20.49 3.51" />
        <path d="M18.72 18.72L20.49 20.49" />
        <path d="M5.28 18.72L3.51 20.49" />
        <path d="M5.28 5.28L3.51 3.51" />
      </g>
      <g data-part="big">
        <path data-fill="solid" d="M12 4Q14.08 9.92 20 12Q14.08 14.08 12 20Q9.92 14.08 4 12Q9.92 9.92 12 4z" />
      </g>
      <g data-part="s1">
        <path
          data-fill="solid"
          d="M19.5 1.8Q20.31 3.69 22.2 4.5Q20.31 5.31 19.5 7.2Q18.69 5.31 16.8 4.5Q18.69 3.69 19.5 1.8z"
        />
      </g>
      <g data-part="s2">
        <path
          data-fill="solid"
          d="M4.5 17.4Q5.13 18.87 6.6 19.5Q5.13 20.13 4.5 21.6Q3.87 20.13 2.4 19.5Q3.87 18.87 4.5 17.4z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Sparkles 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SparklesIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sparkles-2">
      <g data-part="glint-1">
        <path d="M13.5 1.2v2M12.5 2.2h2" />
      </g>
      <g data-part="glint-2">
        <path d="M2.2 15.6v1.8M1.3 16.5h1.8" />
      </g>
      <g data-part="glint-3">
        <path d="M21.8 10.1v1.8M20.9 11h1.8" />
      </g>
      <g data-part="wheel">
        <g data-part="a">
          <path
            data-fill="solid"
            d="M8.5 2.5Q10.06 6.94 14.5 8.5Q10.06 10.06 8.5 14.5Q6.94 10.06 2.5 8.5Q6.94 6.94 8.5 2.5z"
          />
        </g>
        <g data-part="b">
          <path
            data-fill="solid"
            d="M19 2.7Q19.84 4.66 21.8 5.5Q19.84 6.34 19 8.3Q18.16 6.34 16.2 5.5Q18.16 4.66 19 2.7z"
          />
        </g>
        <g data-part="c">
          <path
            data-fill="solid"
            d="M17 12Q18.26 15.24 21.5 16.5Q18.26 17.76 17 21Q15.74 17.76 12.5 16.5Q15.74 15.24 17 12z"
          />
        </g>
        <g data-part="d">
          <path
            data-fill="solid"
            d="M6.5 16.5Q7.25 18.25 9 19Q7.25 19.75 6.5 21.5Q5.75 19.75 4 19Q5.75 18.25 6.5 16.5z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
