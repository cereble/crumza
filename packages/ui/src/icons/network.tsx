import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Network. */
export function NetworkIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="network">
      <g data-part="node">
        <path data-fill="ink" d="M12 12.25V8.8" />
        <path
          data-fill="solid"
          d="M12 2.58c2.14 0 3.07.93 3.07 3.07s-.93 3.07-3.07 3.07-3.07-.93-3.07-3.07.93-3.07 3.07-3.07Z"
        />
        <g data-part="relay" opacity="0">
          <circle data-fill="hole" fill="currentColor" stroke="none" cx="12" cy="5.65" r="1.18" />
        </g>
      </g>
      <g data-part="left">
        <path data-fill="ink" d="M12 12.25c-.79 1.46-2.39 1.77-3.51 2.91" />
        <path
          data-fill="solid"
          d="M6.25 14.55c2.01 0 2.85.84 2.85 2.85s-.84 2.85-2.85 2.85-2.85-.84-2.85-2.85 .84-2.85 2.85-2.85Z"
        />
        <g data-part="source" opacity="0">
          <circle data-fill="hole" fill="currentColor" stroke="none" cx="6.25" cy="17.4" r="1.11" />
        </g>
      </g>
      <g data-part="right">
        <path data-fill="ink" d="M12 12.25c.79 1.46 2.39 1.77 3.51 2.91" />
        <path
          data-fill="solid"
          d="M17.75 14.55c2.01 0 2.85.84 2.85 2.85s-.84 2.85-2.85 2.85-2.85-.84-2.85-2.85 .84-2.85 2.85-2.85Z"
        />
        <g data-part="target" opacity="0">
          <circle data-fill="hole" fill="currentColor" stroke="none" cx="17.75" cy="17.4" r="1.11" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Hierarchy. */
export function NetworkIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="network-2">
      <g data-part="branch">
        <path
          data-fill="ink"
          d="M12 9.22V12M6.55 15V14.48C6.55 12.66 7.21 12 9.03 12H14.97C16.79 12 17.45 12.66 17.45 14.48V15"
        />
        <g data-part="root">
          <path
            data-fill="solid"
            d="M12 2.34C14.95 2.34 15.7 3.11 15.7 5.34S14.95 8.34 12 8.34S8.3 7.57 8.3 5.34S9.05 2.34 12 2.34Z"
          />
          <path data-fill="cutout" d="M11.35 5.34H12.65" />
        </g>
        <g data-part="left">
          <path
            data-fill="solid"
            d="M6.55 15.36c2.02 0 2.8.78 2.8 2.8s-.78 2.8-2.8 2.8-2.8-.78-2.8-2.8.78-2.8 2.8-2.8Z"
          />
        </g>
        <g data-part="right">
          <path
            data-fill="solid"
            d="M17.45 15.36c2.02 0 2.8.78 2.8 2.8s-.78 2.8-2.8 2.8-2.8-.78-2.8-2.8.78-2.8 2.8-2.8Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Mesh. */
export function NetworkIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="network-3">
      <g data-part="rim">
        <path d="M16.589 17.565L9.123 18.615M6.435 16.589L5.385 9.123M7.411 6.435L14.877 5.385M17.565 7.411L18.615 14.877" />
        <circle data-fill="solid" cx="18.946" cy="17.234" r="2.38" />
        <circle data-fill="solid" cx="6.766" cy="18.946" r="2.38" />
        <circle data-fill="solid" cx="5.054" cy="6.766" r="2.38" />
        <circle data-fill="solid" cx="17.234" cy="5.054" r="2.38" />
        <circle data-fill="always" stroke="none" cx="12" cy="12" r="1.82" />
      </g>
      <path data-part="east" d="M13.549 13.168L17.045 15.802" />
      <path data-part="west" d="M10.451 10.832L6.955 8.198" />
    </AnimatedIcon>
  );
}
