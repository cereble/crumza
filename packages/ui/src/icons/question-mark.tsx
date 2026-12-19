import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Question mark. */
export function QuestionMarkIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="question-mark">
      <path
        data-part="shell"
        data-fill="solid"
        d="M12 2.55C18.55 2.55 21.45 5.45 21.45 12S18.55 21.45 12 21.45 2.55 18.55 2.55 12 5.45 2.55 12 2.55Z"
      />
      <path
        data-part="curve"
        data-fill="cutout"
        d="M9.02 9.25C9.18 7.82 10.23 6.9 12.05 6.9C13.94 6.9 15 7.84 15 9.35C15 11.51 12 11.17 12 12.92"
      />
      <circle data-part="dot" data-fill="hole" cx="12" cy="17.14" r="1.25" fill="currentColor" stroke="none" />
    </AnimatedIcon>
  );
}
