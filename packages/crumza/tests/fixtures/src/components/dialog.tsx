import type { ReactNode } from 'react';
import { cx } from '../lib/util.ts';
import { Button } from './button.tsx';

export function Dialog({ children, close }: { children: ReactNode; close: string }) {
  return (
    <dialog className={cx('cz-dialog')}>
      {children}
      <Button>{close}</Button>
    </dialog>
  );
}
