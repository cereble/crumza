/** Small pieces the blocks share: icons from the page's sprite, the Harbor mark, people and money. */

export const icon = (name: string, extra = ''): string =>
  `<svg class="cz-icon${extra ? ` ${extra}` : ''}" aria-hidden="true"><use href="#${name}"/></svg>`;

const MARK_PATH = 'M9 4h12a7 7 0 0 0 7 7v12a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5Z';

/** Harbor's mark: the sample product every block belongs to. It takes the brand's tone. */
export const mark = (extra = ''): string =>
  `<svg class="blk-mark${extra ? ` ${extra}` : ''}" viewBox="0 0 32 32" aria-hidden="true"><path d="${MARK_PATH}"/></svg>`;

/** The people in Harbor, with the tone their avatar wears. */
export const PEOPLE = {
  asha: ['Asha Rao', 'AR', 'neutral'],
  mira: ['Mira Kale', 'MK', 'info'],
  jon: ['Jon Silva', 'JS', 'warning'],
  dev: ['Dev Iyer', 'DI', 'success'],
  lena: ['Lena Ortiz', 'LO', 'danger'],
  kai: ['Kai Moreno', 'KM', 'info'],
  noor: ['Noor Haddad', 'NH', 'warning'],
} as const;
export type Person = keyof typeof PEOPLE;

export const avatar = (who: Person, size: 'xs' | 'sm' | 'md' | 'lg' = 'sm'): string => {
  const [name, initials, tone] = PEOPLE[who];
  return `<span class="cz-avatar"${size === 'md' ? '' : ` data-size="${size}"`} data-tone="${tone}" role="img" aria-label="${name}">${initials}</span>`;
};

export const nameOf = (who: Person): string => PEOPLE[who][0];

export const money = (value: number, places = 2): string =>
  `$${value.toLocaleString('en-US', { minimumFractionDigits: places, maximumFractionDigits: places })}`;
