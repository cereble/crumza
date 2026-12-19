import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Star half. */
export function StarHalfIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="star-half">
      <g data-part="rating">
        <path
          data-fill="solid"
          stroke="none"
          opacity="0.28"
          d="M12 1.81C13.94 1.81 14.401 6.225 15.809 7.248C17.217 8.27 21.558 7.345 22.157 9.19C22.757 11.035 18.701 12.838 18.163 14.492C17.625 16.147 19.847 19.99 18.278 21.13C16.708 22.271 13.74 18.97 12 18.97Z"
        />
        <path d="M12 1.81C13.94 1.81 14.401 6.225 15.809 7.248C17.217 8.27 21.558 7.345 22.157 9.19C22.757 11.035 18.701 12.838 18.163 14.492C17.625 16.147 19.847 19.99 18.278 21.13C16.708 22.271 13.74 18.97 12 18.97C10.26 18.97 7.292 22.271 5.722 21.13C4.153 19.99 6.375 16.147 5.837 14.492C5.299 12.838 1.243 11.035 1.843 9.19C2.442 7.345 6.783 8.27 8.191 7.248C9.599 6.225 10.06 1.81 12 1.81Z" />
        <path
          data-fill="always"
          stroke="none"
          d="M12 18.97C10.26 18.97 7.292 22.271 5.722 21.13C4.153 19.99 6.375 16.147 5.837 14.492C5.299 12.838 1.243 11.035 1.843 9.19C2.442 7.345 6.783 8.27 8.191 7.248C9.599 6.225 10.06 1.81 12 1.81Z"
        />
      </g>
      <path data-part="flash" opacity="0" d="M14.05 13.55L15.55 11.25" />
      <path
        data-part="glint"
        opacity="0"
        stroke="var(--cz-ani-cutout, var(--cz-page, Canvas))"
        d="M8.49 13.31L9.91 11.49"
      />
    </AnimatedIcon>
  );
}
