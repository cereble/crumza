import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Star. */
export function StarIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="star">
      <path
        data-part="star"
        data-fill="solid"
        d="M12 1.81C13.94 1.81 14.401 6.225 15.809 7.248C17.217 8.27 21.558 7.345 22.157 9.19C22.757 11.035 18.701 12.838 18.163 14.492C17.625 16.147 19.847 19.99 18.278 21.13C16.708 22.271 13.74 18.97 12 18.97C10.26 18.97 7.292 22.271 5.722 21.13C4.153 19.99 6.375 16.147 5.837 14.492C5.299 12.838 1.243 11.035 1.843 9.19C2.442 7.345 6.783 8.27 8.191 7.248C9.599 6.225 10.06 1.81 12 1.81Z"
      />
      <path data-part="glint" data-fill="cutout" opacity="0" d="M10.71 13.72L13.29 10.28" />
      <path data-part="reflection" data-fill="cutout" opacity="0" d="M11.4 12.8L12.6 11.2" />
    </AnimatedIcon>
  );
}

/** Twinkle. */
export function StarIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="star-2">
      <g data-part="core">
        <path
          data-fill="solid"
          d="M10.35 5.45C11.56 10.55 12.54 11.61 17.1 12.95Q17.65 13.1 17.1 13.25C12.54 14.59 11.56 15.65 10.35 20.75Q10.2 21.38 10.05 20.75C8.84 15.65 7.86 14.59 3.3 13.25Q2.75 13.1 3.3 12.95C7.86 11.61 8.84 10.55 10.05 5.45Q10.2 4.82 10.35 5.45Z"
        />
        <path
          data-part="glint"
          opacity="0"
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M10.32 11.32Q10.77 12.48 11.88 12.98Q12.15 13.1 11.88 13.22Q10.77 13.72 10.32 14.88Q10.2 15.19 10.08 14.88Q9.63 13.72 8.52 13.22Q8.25 13.1 8.52 12.98Q9.63 12.48 10.08 11.32Q10.2 11.01 10.32 11.32Z"
        />
      </g>
      <path
        data-part="leader"
        data-fill="solid"
        d="M18 3Q18.8 5.15 21 6Q18.8 6.85 18 9Q17.2 6.85 15 6Q17.2 5.15 18 3Z"
      />
      <path
        data-part="follower"
        data-fill="always"
        d="M19 17.1Q19.52 18.68 21.1 19.2Q19.52 19.72 19 21.3Q18.48 19.72 16.9 19.2Q18.48 18.68 19 17.1Z"
      />
    </AnimatedIcon>
  );
}

/** Shooting star. */
export function StarIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="star-3">
      <path
        data-part="comet"
        data-fill="solid"
        d="M12.937 4.448C13.846 3.985 15.109 5.819 16.018 5.963C16.926 6.107 18.694 4.753 19.416 5.474C20.137 6.196 18.783 7.964 18.927 8.872C19.071 9.781 20.905 11.044 20.442 11.953C19.979 12.862 17.879 12.121 17.059 12.539C16.239 12.956 15.605 15.091 14.597 14.931C13.59 14.772 13.646 12.545 12.995 11.895C12.345 11.244 10.118 11.3 9.959 10.293C9.799 9.285 11.934 8.651 12.351 7.831C12.769 7.011 12.028 4.911 12.937 4.448Z"
      />
      <path data-part="upper-trail" d="M1.78 14.06Q3.05 11.85 5.53 10.62" />
      <path data-part="long-trail" d="M3.98 20.93Q5.57 17.88 9.04 15.93" />
      <path data-part="lower-trail" d="M10.58 21.76Q11.6 19.98 13.49 18.94" />
    </AnimatedIcon>
  );
}
