import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Discount, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function DiscountIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="discount">
      <g data-part="slash">
        <path d="M6.256 17.772 L17.768 6.261" />
      </g>
      <g data-part="circles">
        <path
          data-fill="solid"
          d="M16.387 15.029 C17.143 15.029 17.757 15.643 17.757 16.399 C17.757 17.155 17.143 17.769 16.387 17.769 C15.63 17.769 15.016 17.155 15.016 16.399 C15.016 15.643 15.63 15.029 16.387 15.029z M7.614 6.249 C8.37 6.249 8.984 6.863 8.984 7.62 C8.984 8.376 8.37 8.99 7.614 8.99 C6.857 8.99 6.243 8.376 6.243 7.62 C6.243 6.863 6.857 6.249 7.614 6.249z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Discount 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function DiscountIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="discount-2">
      <g data-part="twinkle">
        <path d="M20.5 2.2v2.6M19.2 3.5h2.6" />
        <path d="M3.5 19v2M2.5 20h2" />
      </g>
      <g data-part="jump">
        <g data-part="coin">
          <circle data-fill="solid" cx="12" cy="12" r="9" />
          <g data-part="pct">
            <path data-fill="cutout" d="M9 15l6-6" />
            <g data-part="d1">
              <circle data-fill="hole" cx="9" cy="9" r="0.9" />
            </g>
            <g data-part="d2">
              <circle data-fill="hole" cx="15" cy="15" r="0.9" />
            </g>
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Discount 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function DiscountIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="discount-3">
      <g data-part="coins">
        <circle cx="19.5" cy="3.5" r="1.1" />
        <circle cx="22" cy="7.5" r="0.7" />
        <path d="M3.5 19.3v2.4M2.3 20.5h2.4" />
      </g>
      <g data-part="sway">
        <g data-part="tag">
          <path
            data-fill="solid"
            d="M3 4.5A1.5 1.5 0 0 1 4.5 3h6.9a2 2 0 0 1 1.4.6l7.6 7.6a2 2 0 0 1 0 2.8l-6.4 6.4a2 2 0 0 1-2.8 0L3.6 12.8a2 2 0 0 1-.6-1.4z"
          />
          <circle data-fill="hole" cx="7.5" cy="7.5" r="1.3" />
          <path data-fill="cutout" data-part="slash" pathLength="1" d="M10.5 15.5l5-5" />
          <g data-part="p1">
            <circle data-fill="hole" cx="10.8" cy="11.2" r="0.7" />
          </g>
          <g data-part="p2">
            <circle data-fill="hole" cx="15.2" cy="14.8" r="0.7" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
