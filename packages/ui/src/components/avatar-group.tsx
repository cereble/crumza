'use client';

import { type ComponentProps, type ReactElement, useEffect, useRef } from 'react';
import { tooltips } from '../lib/motion/tooltips.ts';
import { cx, useMergedRef } from '../lib/react.ts';

export interface AvatarGroupProps extends ComponentProps<'div'> {}

/**
 * Avatars side by side. Under the pointer they spread apart and the face in hand lifts; one tooltip names each, from
 * its name. The tip repeats the name a screen reader already reads, so it is never read a second time.
 */
export function AvatarGroup({ className, children, ref, ...props }: AvatarGroupProps): ReactElement {
  const own = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(own, ref);

  useEffect(() => {
    const group = own.current;
    if (!group) return;
    const tips = tooltips(group, {
      selector: '.cz-avatar',
      describe: false,
      text: (item) => item.dataset.tip ?? item.getAttribute('aria-label') ?? '',
    });
    return () => tips.destroy();
  }, []);

  return (
    <div {...props} ref={merged} className={cx('cz-avatar-group', className)} data-tips="">
      {children}
    </div>
  );
}
