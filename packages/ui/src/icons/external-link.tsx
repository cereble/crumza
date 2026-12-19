import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** External link. */
export function ExternalLinkIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="external-link">
      <path
        data-part="frame"
        data-fill="ink"
        d="M8.15 4.72C4.64 4.9 3.21 6.48 3.21 10.75V14.7C3.21 19.22 4.78 20.79 9.3 20.79H13.25C17.52 20.79 19.1 19.36 19.28 15.85"
      />
      <path
        data-part="pointer"
        data-fill="ink"
        d="M10.71 13.29L19.86 4.14M15.32 3.54H18.19C19.9 3.54 20.46 4.1 20.46 5.81V8.68"
      />
    </AnimatedIcon>
  );
}

/** Open in window. */
export function ExternalLinkIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="external-link-2">
      <path
        data-part="source"
        data-fill="solid"
        d="M6.78 9.12H10.6C13.91 9.12 15.1 10.33 15.1 13.64V17.08C15.1 20.49 13.83 21.76 10.42 21.76H6.78C3.39 21.76 2.24 20.54 2.24 17.28V13.64C2.24 10.33 3.39 9.12 6.78 9.12Z"
      />
      <g data-part="window">
        <path
          data-fill="paper"
          stroke="none"
          d="M13.31 .21H16.56Q17.94 .21 17.94 1.59V16.61Q17.94 17.99 16.56 17.99H13.31C8.13 17.99 6.31 16.11 6.31 10.97V7.23C6.31 2.09 8.13 .21 13.31 .21Z"
        />
        <path
          data-fill="solid"
          d="M13.31 3H17.19C20.31 3 21.35 4.04 21.35 7.16V11.04C21.35 14.16 20.31 15.2 17.19 15.2H13.31C10.19 15.2 9.15 14.16 9.15 11.04V7.16C9.15 4.04 10.19 3 13.31 3Z"
        />
      </g>
      <g data-part="arrow">
        <path data-fill="cutout" d="M13.1 11.25L17.05 7.3" />
        <path data-fill="cutout" d="M13.42 6.78H15.76C17.12 6.78 17.57 7.23 17.57 8.59V10.93" />
      </g>
    </AnimatedIcon>
  );
}

/** Launch browser. */
export function ExternalLinkIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="external-link-3">
      <g data-part="browser">
        <path
          data-fill="solid"
          stroke="none"
          d="M2.62 10.43V9.17C2.62 5.55 4.15 4.38 7.94 4.38H10.06L10.8754 4.6199L9.0954 10.6699L8.28 10.43Z"
        />
        <path d="M10.06 4.38H7.94C4.15 4.38 2.62 5.55 2.62 9.17V15.2C2.62 19.18 4.2 20.79 8.3 20.79H14.73C18.91 20.79 20.44 19.21 20.44 15.2V14.79" />
        <path d="M2.62 10.43H8.28" />
        <path data-fill="cutout" d="M5.9 7.42H7.33" />
      </g>
      <path data-part="title" opacity="0" d="M6.72 13.91H8.81" />
      <path data-part="copy" opacity="0" d="M6.72 17.24H15.77" />
      <g data-part="arrow">
        <path data-fill="ink" d="M10.35 13.65L19.15 4.85" />
        <path data-fill="ink" d="M14.47 4.25H17.64C19.2 4.25 19.75 4.8 19.75 6.36V9.53" />
      </g>
    </AnimatedIcon>
  );
}
