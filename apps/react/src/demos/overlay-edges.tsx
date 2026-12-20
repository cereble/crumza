import { useState } from 'react';
import { Button } from '../crumza/components/button';
import { Dialog, DialogActions } from '../crumza/components/dialog';
import { Popover, PopoverContent, PopoverTrigger } from '../crumza/components/popover';
import { Tab, Tabs, TabsList, TabsPanel } from '../crumza/components/tabs';
import type { Demo } from './index.tsx';

// Overlays and tabs at their edges: a dialog opened from a dialog, a dialog opened again while it closes, a popover
// whose parent keeps it shut, a popover above its trigger lined up with its end, and tabs with no choice given.

function NestedDialogDemo() {
  const [outer, setOuter] = useState(false);
  const [inner, setInner] = useState(false);
  const [answers, setAnswers] = useState<string[]>([]);
  return (
    <>
      <Button id="nested-open" variant="soft" tone="neutral" onClick={() => setOuter(true)}>
        Rename project
      </Button>
      <Dialog
        id="nested-outer"
        open={outer}
        onOpenChange={setOuter}
        title="Rename project"
        onClose={(event) => {
          const value = event.currentTarget.returnValue;
          setAnswers((all) => [...all, `outer ${value}`]);
        }}
      >
        <input className="cz-input" id="nested-name" aria-label="Name" required />
        <Button id="nested-inner-open" variant="ghost" tone="neutral" onClick={() => setInner(true)}>
          Pick a colour
        </Button>
        <DialogActions>
          <Button id="nested-cancel" type="submit" variant="ghost" tone="neutral" value="cancel">
            Cancel
          </Button>
          <Button type="submit" value="save">
            Save
          </Button>
        </DialogActions>
      </Dialog>
      {/* A dialog's body is a form, and a form cannot hold another: the second dialog goes beside the first. */}
      <Dialog
        id="nested-inner"
        open={inner}
        onOpenChange={setInner}
        title="Pick a colour"
        onClose={(event) => {
          const value = event.currentTarget.returnValue;
          setAnswers((all) => [...all, `inner ${value}`]);
        }}
      >
        <DialogActions>
          <Button id="nested-inner-done" type="submit" value="done">
            Done
          </Button>
        </DialogActions>
      </Dialog>
      <output id="nested-state">
        {outer ? 'outer open' : 'outer closed'}, {inner ? 'inner open' : 'inner closed'}
      </output>
      <output id="nested-answers">{answers.join(', ')}</output>
    </>
  );
}

function ReopenDialogDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button id="reopen-open" variant="soft" tone="neutral" onClick={() => setOpen(true)}>
        Open
      </Button>
      <Dialog id="reopen-dialog" open={open} onOpenChange={setOpen} title="Still here">
        <DialogActions>
          <Button
            id="reopen-again"
            onClick={() => {
              // Closes, then asks for it again while it is still shrinking away.
              setOpen(false);
              window.setTimeout(() => setOpen(true), 40);
            }}
          >
            Close and open again
          </Button>
        </DialogActions>
      </Dialog>
      <output id="reopen-state">{open ? 'open' : 'closed'}</output>
    </>
  );
}

function ShutPopoverDemo() {
  const [asked, setAsked] = useState(0);
  return (
    <>
      <Popover open={false} onOpenChange={(open) => open && setAsked((count) => count + 1)}>
        <PopoverTrigger id="shut-trigger" variant="soft" tone="neutral">
          Details
        </PopoverTrigger>
        <PopoverContent data-demo="shut-panel">
          <p>Never shown: the parent keeps it shut.</p>
        </PopoverContent>
      </Popover>
      <output id="shut-asked">{asked}</output>
    </>
  );
}

function PopoverSideDemo() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '240px 0 40px' }}>
      <Popover>
        <PopoverTrigger id="side-trigger" variant="soft" tone="neutral">
          Share
        </PopoverTrigger>
        <PopoverContent data-demo="side-panel" side="above" align="end" style={{ inlineSize: 260 }}>
          <p>Anyone with the link can view.</p>
        </PopoverContent>
      </Popover>
    </div>
  );
}

function TabsFallbackDemo() {
  const [chosen, setChosen] = useState('');
  return (
    <>
      <Tabs id="tabs-fallback" onValueChange={setChosen}>
        <TabsList aria-label="Invoice">
          <Tab value="draft" aria-disabled="true">
            Draft
          </Tab>
          <Tab value="details">Details</Tab>
          <Tab value="activity">Activity</Tab>
        </TabsList>
        <TabsPanel value="draft">Drafts are off.</TabsPanel>
        <TabsPanel value="details">Sent on 2 March.</TabsPanel>
        <TabsPanel value="activity">Paid on 9 March.</TabsPanel>
      </Tabs>
      <output id="tabs-fallback-value">{chosen}</output>
    </>
  );
}

export const demos: readonly Demo[] = [
  { name: 'dialog-nested', Demo: NestedDialogDemo },
  { name: 'dialog-reopen', Demo: ReopenDialogDemo },
  { name: 'popover-shut', Demo: ShutPopoverDemo },
  { name: 'popover-side', Demo: PopoverSideDemo },
  { name: 'tabs-fallback', Demo: TabsFallbackDemo },
];
