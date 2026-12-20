'use client';

import { useEffect } from 'react';
import { spotlight } from '../lib/motion/effects.ts';
import type { Disposer } from '../lib/motion/env.ts';

// One light for every card on the page, however many ask for it, wired while any of them is mounted.
let users = 0;
let stop: Disposer | null = null;

/**
 * The soft light that follows the pointer over cards that are links or buttons. It draws nothing itself: a card
 * renders it inside, so the card stays a server component and only this small part runs in the browser.
 */
export function CardLight(): null {
  useEffect(() => {
    users += 1;
    stop ??= spotlight('a.cz-card, button.cz-card');
    return () => {
      users -= 1;
      if (users > 0) return;
      stop?.();
      stop = null;
    };
  }, []);
  return null;
}
