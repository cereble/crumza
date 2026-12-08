import { type ReactNode, useState } from 'react';
import { Button } from '../crumza/components/button';
import { ContextMenu } from '../crumza/components/context-menu';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '../crumza/components/hover-card';
import { Menu, type MenuOption } from '../crumza/components/menu';
import { Popover, PopoverContent, PopoverTrigger } from '../crumza/components/popover';
import type { Demo } from './index.tsx';

function Icon({ chevron = false, children }: { readonly chevron?: boolean; readonly children: ReactNode }) {
  return (
    <svg className={chevron ? 'cz-icon cz-chevron' : 'cz-icon'} viewBox="0 0 24 24" aria-hidden="true">
      {children}
    </svg>
  );
}

const COPY = (
  <Icon>
    <rect x="8" y="8" width="12" height="12" rx="2.5" />
    <path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" />
  </Icon>
);
const TRASH = (
  <Icon>
    <path d="M5 7h14M10 7V5h4v2M7 7l1 12.5h8L17 7" />
  </Icon>
);

function PopoverDemo() {
  // The parent keeps the open state; the copy button closes the popover through it.
  const [open, setOpen] = useState(false);
  return (
    <div className="row">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger variant="soft" tone="neutral">
          Share
        </PopoverTrigger>
        <PopoverContent style={{ width: 300 }}>
          <strong style={{ display: 'block', fontWeight: 500 }}>Share this board</strong>
          <span className="cz-card-text" style={{ display: 'block', marginBottom: 10 }}>
            Anyone with the link can view.
          </span>
          <div style={{ display: 'flex', gap: 6 }}>
            <input className="cz-input" value="crumza.com/b/42" aria-label="Link" readOnly />
            <Button tone="neutral" icon aria-label="Copy link" onClick={() => setOpen(false)}>
              {COPY}
            </Button>
          </div>
        </PopoverContent>
      </Popover>
      <output id="popover-value">{open ? 'open' : 'closed'}</output>
    </div>
  );
}

const ACTIONS: readonly (MenuOption | 'gap')[] = [
  {
    label: 'Rename',
    value: 'rename',
    shortcut: '⌘R',
    icon: (
      <Icon>
        <path d="M4 20h4L19 9l-4-4L4 16z" />
      </Icon>
    ),
  },
  { label: 'Duplicate', value: 'duplicate', shortcut: '⌘D', icon: COPY },
  {
    label: 'Share',
    value: 'share',
    icon: (
      <Icon>
        <path d="M12 15V4M7.5 8.5L12 4l4.5 4.5M5 13v5.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V13" />
      </Icon>
    ),
  },
  'gap',
  { label: 'Delete', value: 'delete', tone: 'danger', icon: TRASH },
];

function MenuDemo() {
  const [chosen, setChosen] = useState('');
  return (
    <div className="row">
      <Popover>
        <PopoverTrigger variant="soft" tone="neutral">
          Actions
          <Icon chevron>
            <path d="M6 9l6 6 6-6" />
          </Icon>
        </PopoverTrigger>
        <Menu items={ACTIONS} onSelect={(detail) => setChosen(detail.value)} />
      </Popover>
      <output id="menu-value">{chosen}</output>
    </div>
  );
}

const BOARD: readonly (MenuOption | 'gap')[] = [
  { label: 'Copy', value: 'copy', shortcut: '⌘C', icon: COPY },
  {
    label: 'Paste',
    value: 'paste',
    shortcut: '⌘V',
    icon: (
      <Icon>
        <path d="M7 3.5h7l4.5 4.5v12.5H7z" />
        <path d="M14 3.5V8h4.5" />
      </Icon>
    ),
  },
  {
    label: 'New card',
    value: 'new-card',
    icon: (
      <Icon>
        <path d="M12 5v14M5 12h14" />
      </Icon>
    ),
  },
  'gap',
  { label: 'Clear board', value: 'clear', tone: 'danger', icon: TRASH },
];

function ContextMenuDemo() {
  const [chosen, setChosen] = useState('');
  return (
    <>
      <ContextMenu
        id="context-board"
        aria-label="Board, with a context menu"
        items={BOARD}
        onSelect={(detail) => setChosen(detail.value)}
      >
        Right-click or long-press anywhere here
      </ContextMenu>
      <output id="context-menu-value">{chosen}</output>
    </>
  );
}

function HoverCardDemo() {
  return (
    <HoverCard>
      <p>
        Assigned to <HoverCardTrigger href="#hover-card">Asha Rao</HoverCardTrigger> on Tuesday.
      </p>
      <HoverCardContent>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="cz-avatar" data-size="lg" role="img" aria-label="Asha Rao">
            AR
          </span>
          <span style={{ display: 'grid' }}>
            <strong style={{ fontWeight: 500 }}>Asha Rao</strong>
            <span className="cz-card-text">Design lead, Pune</span>
          </span>
        </div>
        <p className="cz-card-text">Owns billing and the invoice flow. Usually replies within an hour.</p>
        <div style={{ display: 'flex', gap: 6 }}>
          <Button size="sm">Message</Button>
          <Button variant="ghost" tone="neutral" size="sm">
            Profile
          </Button>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}

export const demos: readonly Demo[] = [
  { name: 'popover', Demo: PopoverDemo },
  { name: 'menu', Demo: MenuDemo },
  { name: 'context-menu', Demo: ContextMenuDemo },
  { name: 'hover-card', Demo: HoverCardDemo },
];
