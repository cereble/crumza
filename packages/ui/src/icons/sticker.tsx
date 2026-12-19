import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Sticker. */
export function StickerIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sticker">
      <path
        data-fill="solid"
        d="M10.6 21.2H8C4.1 21.2 2.8 19.65 2.8 15.5V9C2.8 4.4 4.4 2.8 9 2.8H15.5C19.65 2.8 21.2 4.1 21.2 8V10.6"
      />
      <g data-part="right">
        <path data-fill="solid" stroke="none" d="M21.2 10.4V12.9Q21.2 14.2 20.3 15.1L15.5 19.9 10 10Z" />
        <path d="M21.2 10.4V12.9Q21.2 14.2 20.3 15.1L15.5 19.9" />
      </g>
      <g data-part="bottom">
        <path data-fill="solid" stroke="none" d="M10.4 21.2H12.9Q14.2 21.2 15.1 20.3L19.9 15.5 10 10Z" />
        <path d="M10.4 21.2H12.9Q14.2 21.2 15.1 20.3L19.9 15.5" />
      </g>
      <path data-part="bend" data-fill="cutout" d="M14.2 19.55V16.85Q14.2 14.2 16.85 14.2H19.55" />
      <path data-part="side" data-fill="cutout" d="M14.2 19.75V16.85" />
      <path data-part="top" data-fill="cutout" d="M19.75 14.2H16.85" />
      <path data-part="face" data-fill="cutout" d="M7.55 8.1V8.9M7.9 12.25Q9.6 14 11.3 12.25" />
      <path data-part="pupil" data-fill="cutout" d="M12 8.1V8.9" />
      <path data-part="lid" data-fill="cutout" opacity="0" d="M9.25 7.65Q10.6 6.25 11.95 7.65" />
    </AnimatedIcon>
  );
}
