import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chart pie. */
export function ChartPieIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chart-pie">
      <path
        data-part="whole"
        data-fill="solid"
        d="M10.24 5.14Q10.24 4 9.13 4.29A8.54 8.54 0 1 0 19.71 14.87Q20 13.76 18.86 13.76H12.36C10.72 13.76 10.24 13.28 10.24 11.64Z"
      />
      <path
        data-part="slice"
        data-fill="solid"
        d="M13.7 4.03Q13.7 2.76 14.95 2.98A7.72 7.72 0 0 1 21.02 9.05Q21.24 10.3 19.97 10.3H15.6C14.14 10.3 13.7 9.86 13.7 8.4Z"
      />
    </AnimatedIcon>
  );
}

/** Pie segments. */
export function ChartPieIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chart-pie-2">
      <g data-part="quarter">
        <path
          data-fill="solid"
          d="M10.47 3.59Q10.47 2.55 9.43 2.73A8.33 8.33 0 0 0 2.73 9.43Q2.55 10.47 3.59 10.47H9.25Q10.47 10.47 10.47 9.25Z"
        />
      </g>
      <g data-part="body">
        <path
          data-fill="solid"
          d="M13.7 4.39Q13.7 3.54 14.55 3.65A8.99 8.99 0 1 1 3.65 14.55Q3.54 13.7 4.39 13.7H12.4Q13.7 13.7 13.7 12.4Z"
        />
        <g data-part="split">
          <path data-fill="cutout" d="M13.36 13.36L18.37 18.37" />
          <path
            stroke="none"
            data-fill="hole"
            d="M12.6 11.4L20.08 18.88L18.88 20.08L11.4 12.6A.85 .85 0 0 1 12.6 11.4Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Donut. */
export function ChartPieIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chart-pie-3">
      <g data-part="rim">
        <path
          data-fill="solid"
          d="M19.792 16.7A9.1 9.1 0 1 1 9.938 3.137Q10.506 3.023 10.496 3.614L10.449 6.297Q10.439 6.904 9.894 7.104A5.33 5.33 0 1 0 16.006 15.516Q16.364 15.06 16.945 15.237L19.511 16.022Q20.076 16.194 19.792 16.7Z"
        />
      </g>
      <g data-part="slice">
        <path
          data-fill="solid"
          d="M14.37 3.214A9.1 9.1 0 0 1 21.088 12.461Q21.041 13.039 20.476 12.866L17.909 12.081Q17.329 11.904 17.287 11.326A5.33 5.33 0 0 0 14.275 7.18Q13.738 6.961 13.749 6.355L13.796 3.671Q13.806 3.081 14.37 3.214Z"
        />
      </g>
      <g data-part="low" opacity="0">
        <path data-fill="solid" d="M8.47 13.5V12.31" />
      </g>
      <g data-part="mid" opacity="0">
        <path data-fill="solid" d="M11.4 13.5V10.92" />
      </g>
      <g data-part="high" opacity="0">
        <path data-fill="solid" d="M14.37 13.5V9.54" />
      </g>
    </AnimatedIcon>
  );
}
