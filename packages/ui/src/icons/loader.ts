// Loader, as markup for plain HTML: put a string in the page, or copy the markup from the docs.

/** Loader. */
export const loaderIcon: string = `<svg class="cz-ani cz-ani-loader" data-trigger="hover" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <g data-part="ring"><path d="M12 3a9 9 0 1 0 9 9"/></g>
  <g data-part="chaser"><circle cx="21" cy="12" r="0.6"/></g>
</svg>`;

/** Loader 3. */
export const loaderIcon3: string = `<svg class="cz-ani cz-ani-loader-3" data-trigger="hover" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path data-part="outer" pathLength="1" d="M12 3a9 9 0 1 1-9 9"/>
  <path data-part="inner" pathLength="1" d="M12 7.5a4.5 4.5 0 1 0 4.5 4.5"/>
  <g data-part="core"><circle data-fill="solid" cx="12" cy="12" r="1"/></g>
</svg>`;
