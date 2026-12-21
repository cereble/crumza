import { type ComponentProps, type ReactNode, useState } from 'react';
import { Button, type ButtonState } from '../crumza/components/button';
import { Chip } from '../crumza/components/chip';
import { CopyButton } from '../crumza/components/copy';
import { Link } from '../crumza/components/link';
import { ThemeToggle } from '../crumza/components/theme-toggle';
import { Toolbar } from '../crumza/components/toolbar';
import { TooltipGroup } from '../crumza/components/tooltip';
import type { Demo } from './index.tsx';

function ButtonDemo() {
  const [state, setState] = useState<ButtonState>('idle');
  const save = (): void => {
    setState('busy');
    window.setTimeout(() => setState('done'), 600);
    window.setTimeout(() => setState('idle'), 1800);
  };
  return (
    <div className="row">
      <Button>Solid</Button>
      <Button variant="soft">Soft</Button>
      <Button variant="ghost">Ghost</Button>
      <Button tone="danger" size="sm">
        Delete
      </Button>
      <Button id="save" state={state} onClick={save}>
        {state === 'done' ? 'Saved' : 'Save changes'}
      </Button>
    </div>
  );
}

// Stands in for a router's link component; it marks the anchor it draws, so the checks can tell it was used.
function RouterLink(props: ComponentProps<'a'>) {
  return <a {...props} data-router="" />;
}

function LinkDemo() {
  return (
    <p>
      Read the <Link href="#pricing">pricing guide</Link> before you change plans, or{' '}
      <Link href="#contact" render={RouterLink}>
        talk to us
      </Link>
      .
    </p>
  );
}

const FILTERS = ['Open', 'Assigned to me', 'Overdue'];

function ChipDemo() {
  // None chosen means all; All clears the rest.
  const [chosen, setChosen] = useState<readonly string[]>([]);
  const choose = (filter: string, on: boolean): void =>
    setChosen((list) => (on ? [...list, filter] : list.filter((other) => other !== filter)));
  return (
    <>
      <div className="row" id="chip-filters">
        <Chip pressed={chosen.length === 0} onPressedChange={() => setChosen([])}>
          All
        </Chip>
        {FILTERS.map((filter) => (
          <Chip key={filter} pressed={chosen.includes(filter)} onPressedChange={(on) => choose(filter, on)}>
            {filter}
          </Chip>
        ))}
      </div>
      <output id="chip-value">{chosen.length === 0 ? 'all' : chosen.join(', ')}</output>
      <div className="row">
        <Chip id="chip-own" defaultPressed>
          Unread
        </Chip>
      </div>
    </>
  );
}

function Icon({ children }: { readonly children: ReactNode }) {
  return (
    <svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">
      {children}
    </svg>
  );
}

function ToolbarDemo() {
  return (
    <div style={{ paddingTop: 28 }}>
      <Toolbar id="toolbar-demo">
        <Button variant="ghost" tone="neutral" icon motion="tilt" aria-label="Search" data-tip="Search">
          <Icon>
            <circle cx="11" cy="11" r="6.5" />
            <path d="M20 20l-4.2-4.2" />
          </Icon>
        </Button>
        <Button variant="ghost" tone="neutral" icon motion="turn" aria-label="New file" data-tip="New file">
          <Icon>
            <path d="M12 5v14M5 12h14" />
          </Icon>
        </Button>
        <Button variant="ghost" tone="neutral" icon aria-label="More" data-tip="More actions">
          <Icon>
            <circle cx="6" cy="12" r="1" />
            <circle cx="12" cy="12" r="1" />
            <circle cx="18" cy="12" r="1" />
          </Icon>
        </Button>
      </Toolbar>
    </div>
  );
}

function ThemeToggleDemo() {
  // The parent keeps this toggle's state, and the page's mode follows it.
  const [dark, setDark] = useState(false);
  return (
    <div className="row">
      <ThemeToggle id="theme-toggle-own" aria-label="Dark mode" />
      <ThemeToggle
        id="theme-toggle-kept"
        aria-label="Dark mode"
        pressed={dark}
        onPressedChange={setDark}
        reveal={false}
      />
      <output id="theme-toggle-value">{dark ? 'dark' : 'light'}</output>
    </div>
  );
}

const COPY_LABELS = { copy: 'Copy {value}', copied: 'Copied', failed: 'Could not copy. The text is selected.' };

function CopyDemo() {
  const [copied, setCopied] = useState('');
  const [failed, setFailed] = useState('');
  return (
    <>
      <p>
        Name the connector <CopyButton labels={COPY_LABELS}>Acme</CopyButton>, paste{' '}
        <CopyButton id="copy-url" labels={COPY_LABELS} onCopy={setCopied} onCopyFailed={setFailed}>
          https://example.com/mcp
        </CopyButton>{' '}
        as its address, then choose Connect.
      </p>
      <p>
        Add it to a project with{' '}
        <CopyButton
          id="copy-command"
          value="npx crumza add copy"
          labels={{ ...COPY_LABELS, copied: 'Command copied' }}
          onCopy={setCopied}
        >
          crumza add copy
        </CopyButton>
        .
      </p>
      <p>
        Prices start with{' '}
        <CopyButton id="copy-dollar" labels={COPY_LABELS}>
          $&amp;
        </CopyButton>
        .
      </p>
      <output id="copy-value">{copied}</output>
      <output id="copy-failed">{failed}</output>
    </>
  );
}

function TooltipDemo() {
  return (
    <TooltipGroup id="tooltip-group" className="row" delay={200} style={{ paddingTop: 28 }}>
      <Button variant="soft" tone="neutral" icon aria-label="Like" data-tip="Like">
        <Icon>
          <path d="M12 19.5s-7.5-4.6-7.5-9.6a4.2 4.2 0 0 1 7.5-2.6 4.2 4.2 0 0 1 7.5 2.6c0 5-7.5 9.6-7.5 9.6z" />
        </Icon>
      </Button>
      <Button variant="soft" tone="neutral" icon aria-label="Share" data-tip="Share with a link">
        <Icon>
          <path d="M12 15V4M7.5 8.5L12 4l4.5 4.5M5 13v5.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V13" />
        </Icon>
      </Button>
    </TooltipGroup>
  );
}

export const demos: readonly Demo[] = [
  { name: 'button', Demo: ButtonDemo },
  { name: 'link', Demo: LinkDemo },
  { name: 'chip', Demo: ChipDemo },
  { name: 'toolbar', Demo: ToolbarDemo },
  { name: 'theme-toggle', Demo: ThemeToggleDemo },
  { name: 'copy', Demo: CopyDemo },
  { name: 'tooltip', Demo: TooltipDemo },
];
