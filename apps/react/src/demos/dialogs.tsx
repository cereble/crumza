import { type ReactNode, useState } from 'react';
import { Button } from '../crumza/components/button';
import { Command, type CommandGroup } from '../crumza/components/command';
import { Dialog, DialogActions } from '../crumza/components/dialog';
import { Sheet } from '../crumza/components/sheet';
import { ToastProvider, useToast } from '../crumza/components/toast';
import type { Demo } from './index.tsx';

/** A line icon, drawn as the docs draw theirs. */
function Icon({ children }: { readonly children: ReactNode }) {
  return (
    <svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">
      {children}
    </svg>
  );
}

/** The attributes of an invoker button, which React passes on but does not type yet. */
const invoke = (target: string, command: 'show-modal' | 'close') => ({ commandfor: target, command });

function DialogDemo() {
  const [open, setOpen] = useState(false);
  const [answer, setAnswer] = useState('');
  const [terms, setTerms] = useState(false);
  return (
    <>
      <div className="row">
        <Button id="dialog-open" variant="soft" tone="danger" onClick={() => setOpen(true)}>
          Delete project
        </Button>
        <Button id="dialog-terms-open" variant="ghost" tone="neutral" onClick={() => setTerms(true)}>
          Review the new terms
        </Button>
      </div>
      <Dialog
        id="dialog-delete"
        open={open}
        onOpenChange={setOpen}
        title="Delete this project?"
        description="Its 24 files and all comments go too. You can't undo this."
        onClose={(event) => setAnswer(event.currentTarget.returnValue)}
      >
        <DialogActions>
          <Button type="submit" variant="ghost" tone="neutral" value="cancel">
            Cancel
          </Button>
          <Button type="submit" tone="danger" value="delete">
            Delete project
          </Button>
        </DialogActions>
      </Dialog>
      <output id="dialog-value">{open ? 'open' : 'closed'}</output>
      <output id="dialog-answer">{answer}</output>
      <Dialog
        id="dialog-terms"
        open={terms}
        onOpenChange={setTerms}
        dismissable={false}
        title="Our terms have changed"
        description="Accept them to keep using the workspace."
      >
        <DialogActions>
          <Button type="submit" value="accept">
            Accept
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

function SheetDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="row">
        <Button id="sheet-open" variant="soft" tone="neutral" onClick={() => setOpen(true)}>
          Open from the bottom
        </Button>
        <Button id="sheet-side-open" variant="soft" tone="neutral" {...invoke('sheet-side', 'show-modal')}>
          Open from the side
        </Button>
      </div>
      <Sheet id="sheet-bottom" open={open} onOpenChange={setOpen} aria-labelledby="sheet-bottom-title">
        <h3 id="sheet-bottom-title">Share invoice 2041</h3>
        <p>Send a link that opens the invoice, ready to pay.</p>
        <div className="cz-field">
          <label className="cz-field-label" htmlFor="share-email">
            Email
          </label>
          <input className="cz-input" id="share-email" type="email" placeholder="asha@example.com" />
        </div>
        <div className="cz-dialog-actions">
          <Button variant="ghost" tone="neutral" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={() => setOpen(false)}>Send link</Button>
        </div>
      </Sheet>
      <output id="sheet-value">{open ? 'open' : 'closed'}</output>
      {/* No state here: invoker buttons open and close it, as on a plain page. */}
      <Sheet id="sheet-side" side="end" aria-labelledby="sheet-side-title">
        <h3 id="sheet-side-title">Filters</h3>
        <p>Narrow the invoices down to the unpaid ones sent this month.</p>
        <div className="cz-dialog-actions">
          <Button {...invoke('sheet-side', 'close')}>Show 12 invoices</Button>
        </div>
      </Sheet>
    </>
  );
}

const COMMANDS: readonly CommandGroup[] = [
  {
    heading: 'Pages',
    items: [
      {
        value: 'invoices',
        label: 'Invoices',
        keywords: 'billing payments',
        hint: 'G I',
        icon: (
          <Icon>
            <path d="M7 3.5h7l4.5 4.5v12.5H7z" />
            <path d="M14 3.5V8h4.5" />
          </Icon>
        ),
      },
      {
        value: 'projects',
        label: 'Projects',
        keywords: 'boards work',
        hint: 'G P',
        icon: (
          <Icon>
            <path d="M3.5 7.5A2 2 0 0 1 5.5 5.5h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" />
          </Icon>
        ),
      },
      {
        value: 'members',
        label: 'Members',
        keywords: 'people team',
        hint: 'G M',
        icon: (
          <Icon>
            <circle cx="12" cy="8.5" r="3.5" />
            <path d="M5 20a7 7 0 0 1 14 0" />
          </Icon>
        ),
      },
    ],
  },
  {
    heading: 'Actions',
    items: [
      {
        value: 'new-project',
        label: 'New project',
        keywords: 'create add',
        hint: '⌘N',
        icon: (
          <Icon>
            <path d="M12 5v14M5 12h14" />
          </Icon>
        ),
      },
      {
        value: 'invite',
        label: 'Invite a member',
        keywords: 'add member people',
        icon: (
          <Icon>
            <path d="M12 15V4M7.5 8.5L12 4l4.5 4.5M5 13v5.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V13" />
          </Icon>
        ),
      },
      {
        value: 'theme',
        label: 'Switch light and dark',
        keywords: 'dark light mode',
        icon: (
          <Icon>
            <path d="M4 20h4L19 9l-4-4L4 16z" />
          </Icon>
        ),
      },
    ],
  },
  {
    heading: 'People',
    items: [
      {
        value: 'asha',
        label: 'Asha Rao',
        keywords: 'design',
        icon: (
          <span className="cz-avatar" data-size="xs" aria-hidden="true">
            A
          </span>
        ),
      },
      {
        value: 'mira',
        label: 'Mira Kale',
        keywords: 'finance',
        icon: (
          <span className="cz-avatar" data-size="xs" data-tone="info" aria-hidden="true">
            M
          </span>
        ),
      },
      {
        value: 'jon',
        label: 'Jon Silva',
        keywords: 'sales',
        icon: (
          <span className="cz-avatar" data-size="xs" data-tone="warning" aria-hidden="true">
            J
          </span>
        ),
      },
    ],
  },
];

function CommandDemo() {
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState('');
  return (
    <>
      <div className="row">
        <Button id="command-open" variant="soft" tone="neutral" onClick={() => setOpen(true)}>
          <Icon>
            <circle cx="11" cy="11" r="6.5" />
            <path d="M20 20l-4.2-4.2" />
          </Icon>
          Search
          <kbd className="cz-kbd">⌘</kbd>
          <kbd className="cz-kbd">K</kbd>
        </Button>
      </div>
      <Command
        id="command-palette"
        items={COMMANDS}
        labels={{
          title: 'Command palette',
          search: 'Search',
          placeholder: 'Search pages, people and actions',
          results: 'Results',
          empty: 'Nothing matches. Try another word.',
          escape: 'Esc',
          move: 'to move',
          open: 'to open',
          close: 'to close',
        }}
        open={open}
        onOpenChange={setOpen}
        onSelect={(item) => setChosen(item.value ?? item.label)}
      />
      <output id="command-value">{chosen}</output>
    </>
  );
}

const wait = (ms: number): Promise<void> => new Promise((resolve) => window.setTimeout(resolve, ms));

function ToastButtons() {
  const toast = useToast();
  const stackThree = async (): Promise<void> => {
    for (const message of ['Upload finished', 'Asha joined the board', 'Invoice 2042 sent']) {
      toast(message);
      await wait(160);
    }
  };
  return (
    <div className="row">
      <Button id="toast-show" variant="soft" tone="neutral" onClick={() => toast('Changes saved')}>
        Show a toast
      </Button>
      <Button
        id="toast-action"
        variant="soft"
        tone="neutral"
        onClick={() => toast('Message archived', { action: 'Undo', onAction: () => toast('Restored') })}
      >
        With an action
      </Button>
      <Button id="toast-three" variant="soft" tone="neutral" onClick={() => void stackThree()}>
        Stack three
      </Button>
      <Button
        id="toast-urgent"
        variant="soft"
        tone="neutral"
        onClick={() => toast('Upload failed', { urgent: true, action: 'Retry' })}
      >
        Urgent
      </Button>
    </div>
  );
}

function ToastDemo() {
  return (
    <ToastProvider label="Notifications">
      <ToastButtons />
    </ToastProvider>
  );
}

export const demos: readonly Demo[] = [
  { name: 'dialog', Demo: DialogDemo },
  { name: 'sheet', Demo: SheetDemo },
  { name: 'command', Demo: CommandDemo },
  { name: 'toast', Demo: ToastDemo },
];
