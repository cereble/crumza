import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Expand window. */
export function ExpandWindowIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="expand-window">
      <g>
        <path d="M2.25 11.23V17.68C2.25 20.59 3.41 21.75 6.32 21.75H12.77" />
        <path data-fill="solid" stroke="none" d="M2.25 11.23V17.68C2.25 20.59 3.41 21.75 6.32 21.75H12.77V11.23Z" />
      </g>
      <path data-part="guide" d="M11.8 2.25H17.68C20.59 2.25 21.75 3.41 21.75 6.32V12.2" />
      <g data-part="left">
        <path d="M2.25 17.27V10.82C2.25 7.91 3.41 6.75 6.32 6.75H12.77" />
        <path data-fill="solid" stroke="none" d="M2.25 17.27V10.82C2.25 7.91 3.41 6.75 6.32 6.75H12.77V17.27Z" />
      </g>
      <g data-part="right">
        <path d="M17.25 11.23V17.68C17.25 20.59 16.09 21.75 13.18 21.75H6.73" />
        <path data-fill="solid" stroke="none" d="M17.25 11.23V17.68C17.25 20.59 16.09 21.75 13.18 21.75H6.73V11.23Z" />
      </g>
      <g data-part="handle">
        <path d="M17.25 17.27V10.82C17.25 7.91 16.09 6.75 13.18 6.75H6.73" />
        <path data-fill="solid" stroke="none" d="M17.25 17.27V10.82C17.25 7.91 16.09 6.75 13.18 6.75H6.73V17.27Z" />
      </g>
      <path data-part="near" data-fill="cutout" d="M6 14.32V16.17C6 17.54 6.46 18 7.83 18H9.68" />
      <path data-part="far" data-fill="cutout" d="M9.82 10.5H11.67C13.04 10.5 13.5 10.96 13.5 12.33V14.18" />
    </AnimatedIcon>
  );
}
