import { useEffect, useRef, useState } from 'react';
import { Alert, type AlertTone } from '../crumza/components/alert';
import { Avatar, AvatarGroup } from '../crumza/components/avatar';
import { Badge, type BadgeTone } from '../crumza/components/badge';
import { Button } from '../crumza/components/button';
import { Card } from '../crumza/components/card';
import { Chat, ChatComposer, ChatMessage, ChatTyping } from '../crumza/components/chat';
import { Count } from '../crumza/components/count';
import { Empty } from '../crumza/components/empty';
import { Kbd } from '../crumza/components/kbd';
import { Progress } from '../crumza/components/progress';
import { Skeleton } from '../crumza/components/skeleton';
import { Spinner } from '../crumza/components/spinner';
import { Stat } from '../crumza/components/stat';
import { Table } from '../crumza/components/table';
import type { Demo } from './index.tsx';

const STATUSES: readonly (readonly [BadgeTone, string])[] = [
  ['primary', 'New'],
  ['neutral', 'Draft'],
  ['success', 'Paid'],
  ['warning', 'Due soon'],
  ['danger', 'Overdue'],
  ['info', 'Synced'],
];

function BadgeDemo() {
  return (
    <>
      <div className="row">
        {STATUSES.map(([tone, words]) => (
          <Badge key={tone} tone={tone}>
            {words}
          </Badge>
        ))}
      </div>
      <div className="row">
        {STATUSES.map(([tone, words]) => (
          <Badge key={tone} variant="solid" tone={tone}>
            {words}
          </Badge>
        ))}
      </div>
    </>
  );
}

function CountDemo() {
  const [unread, setUnread] = useState(3);
  return (
    <div className="row">
      <span className="row">
        Inbox <Count id="count-inbox" value={unread} />
      </span>
      <Button id="count-add" variant="soft" tone="neutral" size="sm" onClick={() => setUnread((n) => n + 1)}>
        New message
      </Button>
      <Button id="count-read" variant="ghost" tone="neutral" size="sm" onClick={() => setUnread(0)}>
        Mark all read
      </Button>
      <output id="count-value">{unread}</output>
    </div>
  );
}

function AvatarDemo() {
  return (
    <>
      <div className="row">
        <Avatar size="xs" name="Asha Rao" />
        <Avatar size="sm" name="Asha Rao" />
        <Avatar name="Asha Rao" />
        <Avatar id="avatar-online" size="lg" name="Asha Rao" presence />
      </div>
      <div className="row" style={{ paddingTop: 24 }}>
        <AvatarGroup id="avatar-group">
          <Avatar name="Asha Rao" />
          <Avatar name="Mira Kale" data-tone="info" />
          <Avatar name="Jon Silva" data-tone="warning" />
          <Avatar name="Dev Iyer" data-tone="success" />
          <Avatar name="4 more" data-tone="neutral">
            +4
          </Avatar>
        </AvatarGroup>
      </div>
    </>
  );
}

function CardDemo() {
  const [opened, setOpened] = useState(0);
  return (
    <div className="row" style={{ alignItems: 'stretch' }}>
      <Card style={{ width: 240 }}>
        <span className="cz-card-title">Invoice 2041</span>
        <p className="cz-card-text">Sent to Asha Rao on 12 November.</p>
        <div className="cz-card-actions">
          <Button size="sm">Download</Button>
          <Button variant="ghost" tone="neutral" size="sm">
            View
          </Button>
        </div>
      </Card>
      <Card id="card-link" render="a" href="#card" style={{ width: 240 }}>
        <span className="row" style={{ justifyContent: 'space-between' }}>
          <span className="cz-card-title">Billing</span>
          <svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
        <span className="cz-card-text">Plans, invoices and payment methods.</span>
      </Card>
      <Card
        id="card-button"
        render="button"
        type="button"
        onClick={() => setOpened((n) => n + 1)}
        style={{ width: 240 }}
      >
        <span className="cz-card-title">Team</span>
        <span className="cz-card-text">Members, roles and invites.</span>
      </Card>
      <output id="card-value">{opened}</output>
    </div>
  );
}

function KbdDemo() {
  return (
    <>
      <p>
        Press <Kbd keyName="Meta">⌘</Kbd> <Kbd keyName="k">K</Kbd> to search anywhere.
      </p>
      <p>
        Save with <Kbd keyName="Meta">⌘</Kbd> <Kbd keyName="s">S</Kbd>, close with <Kbd keyName="Escape">Esc</Kbd>.
      </p>
    </>
  );
}

const INVOICES = [
  { id: '2041', customer: 'Asha Rao', tone: 'success', status: 'Paid', amount: 1240 },
  { id: '2040', customer: 'Mira Kale', tone: 'warning', status: 'Due soon', amount: 860.5 },
  { id: '2039', customer: 'Jon Silva', tone: 'danger', status: 'Overdue', amount: 3100 },
  { id: '2038', customer: 'Dev Iyer', tone: 'neutral', status: 'Draft', amount: 95 },
] as const;

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

function TableDemo() {
  return (
    <Table
      id="table-invoices"
      label="Invoices"
      columns={[
        { label: 'Invoice' },
        { label: 'Customer', sort: true },
        { label: 'Status' },
        { label: 'Amount', align: 'end', sort: true },
      ]}
    >
      {INVOICES.map((invoice) => (
        <tr key={invoice.id}>
          <td>{invoice.id}</td>
          <td>{invoice.customer}</td>
          <td>
            <Badge tone={invoice.tone}>{invoice.status}</Badge>
          </td>
          <td data-num="" data-value={invoice.amount}>
            {dollars.format(invoice.amount)}
          </td>
        </tr>
      ))}
    </Table>
  );
}

/** An amount written by a component of its own, so the cell's words come from it, not from the JSX around it. */
function Money({ value }: { readonly value: number }) {
  return <>{dollars.format(value)}</>;
}

const LINES = [
  { item: 'Hosting', amount: 1240 },
  { item: 'Refund', amount: -45 },
  { item: 'Domain', amount: 95 },
  { item: 'Support', amount: 3100 },
] as const;

function MoneyTableDemo() {
  return (
    <Table id="lines-table" label="Lines" columns={[{ label: 'Item' }, { label: 'Amount', align: 'end', sort: true }]}>
      {LINES.map((line) => (
        <tr key={line.item}>
          <td>{line.item}</td>
          <td data-num="">
            <Money value={line.amount} />
          </td>
        </tr>
      ))}
    </Table>
  );
}

const ALERTS: readonly { readonly tone: AlertTone; readonly title: string; readonly text: string }[] = [
  { tone: 'info', title: 'New sign-in', text: 'You signed in from a new browser in San Jose.' },
  { tone: 'success', title: 'Payment received', text: 'Invoice 2041 is paid. A receipt is on its way.' },
  { tone: 'warning', title: 'Storage almost full', text: '92% used. Uploads stop at 100%.' },
  { tone: 'danger', title: 'Card declined', text: 'Your bank declined the charge. Try another card.' },
];

function AlertDemo() {
  const [open, setOpen] = useState<readonly string[]>(() => ALERTS.map((alert) => alert.title));
  const [dismissed, setDismissed] = useState('');
  return (
    <>
      <div id="alert-list" style={{ display: 'grid', gap: 8, maxWidth: 600 }}>
        {ALERTS.filter((alert) => open.includes(alert.title)).map((alert) => (
          <Alert
            key={alert.title}
            tone={alert.tone}
            title={alert.title}
            labels={{ dismiss: 'Dismiss' }}
            onDismiss={() => {
              setOpen((titles) => titles.filter((title) => title !== alert.title));
              setDismissed(alert.title);
            }}
          >
            {alert.text}
          </Alert>
        ))}
      </div>
      <div className="row">
        <Button
          id="alert-back"
          variant="ghost"
          tone="neutral"
          size="sm"
          onClick={() => setOpen(ALERTS.map((alert) => alert.title))}
        >
          Bring them back
        </Button>
        <output id="alert-value">{dismissed}</output>
      </div>
    </>
  );
}

function ProgressDemo() {
  const [value, setValue] = useState(24);
  const [uploading, setUploading] = useState(false);
  // Steps of 15 every 200 ms until it is done.
  useEffect(() => {
    if (!uploading || value >= 100) return;
    const step = window.setTimeout(() => setValue((now) => Math.min(100, now + 15)), 200);
    return () => window.clearTimeout(step);
  }, [uploading, value]);
  return (
    <div style={{ display: 'grid', gap: 12, maxWidth: 360 }}>
      <Progress label="Upload" value={value} />
      <Progress label="Loading" />
      <div className="row">
        <Button
          id="progress-start"
          variant="soft"
          tone="neutral"
          size="sm"
          onClick={() => {
            setValue(0);
            setUploading(true);
          }}
        >
          Start upload
        </Button>
        <output id="progress-value">{value}</output>
      </div>
    </div>
  );
}

function SpinnerDemo() {
  return (
    <div className="row">
      <Spinner label="Loading" />
      <Spinner size="lg" label="Loading invoices" />
    </div>
  );
}

function SkeletonDemo() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!loading) return;
    const done = window.setTimeout(() => setLoading(false), 1400);
    return () => window.clearTimeout(done);
  }, [loading]);
  return (
    <>
      <div className="row" style={{ minHeight: 40 }}>
        {loading ? (
          <div className="row" aria-hidden="true" style={{ width: 280 }}>
            <Skeleton style={{ width: 32, height: 32, borderRadius: 'var(--cz-radius-md)' }} />
            <span style={{ display: 'grid', gap: 6, flex: 1 }}>
              <Skeleton style={{ height: 12, width: '50%' }} />
              <Skeleton style={{ height: 12, width: '85%' }} />
            </span>
          </div>
        ) : (
          <div className="row">
            <Avatar name="Mira Kale" />
            <span style={{ display: 'grid' }}>
              <span>Mira Kale</span>
              <span className="cz-card-text">Moved three tasks to done.</span>
            </span>
          </div>
        )}
      </div>
      <div className="row">
        <Button variant="ghost" tone="neutral" size="sm" onClick={() => setLoading(true)}>
          Load again
        </Button>
      </div>
    </>
  );
}

const STAT_LABELS = { up: 'Up', down: 'Down' };

function StatDemo() {
  return (
    <div className="row" style={{ alignItems: 'stretch' }}>
      <Stat
        id="stat-revenue"
        style={{ flex: 1 }}
        label="Revenue this month"
        value={48210}
        prefix="$"
        change={{ text: '12%', tone: 'success' }}
        labels={STAT_LABELS}
        trend={[31, 34, 33, 38, 37, 42, 41, 46, 48]}
      />
      <Stat
        style={{ flex: 1 }}
        label="Active members"
        value={1284}
        change={{ text: '4%', tone: 'success' }}
        labels={STAT_LABELS}
        trend={[1120, 1110, 1160, 1150, 1200, 1190, 1250, 1240, 1284]}
      />
      <Stat
        id="stat-failed"
        style={{ flex: 1 }}
        label="Failed payments"
        value={2.4}
        places={1}
        suffix="%"
        change={{ text: '0.3%', tone: 'success', trend: 'down' }}
        labels={STAT_LABELS}
        trend={[3.4, 3.2, 3.5, 3, 3.1, 2.6, 2.8, 2.5, 2.4]}
      />
    </div>
  );
}

function EmptyDemo() {
  // Clearing the filters shows it afresh, so its entrance plays again.
  const [round, setRound] = useState(0);
  return (
    <div style={{ maxWidth: 600 }}>
      <Empty
        key={round}
        icon={
          <svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" />
            <path d="M20 20l-4.2-4.2" />
          </svg>
        }
        title="No invoices match"
        text="Nothing was sent to Mira this month. Try another month or clear the filters."
        actions={
          <Button variant="soft" tone="neutral" size="sm" onClick={() => setRound((n) => n + 1)}>
            Clear filters
          </Button>
        }
      />
    </div>
  );
}

interface Line {
  readonly id: number;
  readonly from: 'me' | 'them';
  readonly text: string;
}

const REPLIES = [
  'Twelve fits the Team plan. It grows with you, and you only pay for seats in use.',
  'Want me to book a fifteen minute call to set it up?',
  'Done. You will get an invite in a minute.',
];

function ChatDemo() {
  const [lines, setLines] = useState<readonly Line[]>([
    { id: 1, from: 'them', text: 'Hi, I am Pebble. Looking for a plan that fits your team?' },
    { id: 2, from: 'them', text: 'Tell me how many people will use it.' },
    { id: 3, from: 'me', text: 'About twelve, maybe more by spring.' },
  ]);
  const [typing, setTyping] = useState(false);
  const [sent, setSent] = useState('');
  const replies = useRef(0);
  const timers = useRef<number[]>([]);
  useEffect(() => {
    const pending = timers.current;
    return () => {
      for (const timer of pending) window.clearTimeout(timer);
    };
  }, []);

  const add = (from: Line['from'], text: string): void =>
    setLines((all) => [...all, { id: all.length + 1, from, text }]);
  // Pebble starts typing a moment after a message lands, then answers.
  const send = (text: string): void => {
    setSent(text);
    add('me', text);
    timers.current.push(
      window.setTimeout(() => setTyping(true), 450),
      window.setTimeout(() => {
        setTyping(false);
        add('them', REPLIES[replies.current % REPLIES.length] ?? '');
        replies.current += 1;
      }, 1850),
    );
  };

  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 480 }}>
      <Chat id="chat-log" aria-label="Conversation with Pebble" style={{ maxHeight: 320 }}>
        {lines.map((line) => (
          <ChatMessage key={line.id} from={line.from}>
            <span className="cz-sr">{line.from === 'me' ? 'You: ' : 'Pebble: '}</span>
            {line.text}
          </ChatMessage>
        ))}
        {typing ? <ChatTyping label="Pebble is typing" /> : null}
      </Chat>
      <ChatComposer
        id="chat-composer"
        labels={{ message: 'Message', send: 'Send', placeholder: 'Write a message' }}
        onSend={send}
      />
      <output id="chat-value">{sent}</output>
    </div>
  );
}

export const demos: readonly Demo[] = [
  { name: 'badge', Demo: BadgeDemo },
  { name: 'count', Demo: CountDemo },
  { name: 'avatar', Demo: AvatarDemo },
  { name: 'card', Demo: CardDemo },
  { name: 'kbd', Demo: KbdDemo },
  { name: 'table', Demo: TableDemo },
  { name: 'table-lines', Demo: MoneyTableDemo },
  { name: 'alert', Demo: AlertDemo },
  { name: 'progress', Demo: ProgressDemo },
  { name: 'spinner', Demo: SpinnerDemo },
  { name: 'skeleton', Demo: SkeletonDemo },
  { name: 'stat', Demo: StatDemo },
  { name: 'empty', Demo: EmptyDemo },
  { name: 'chat', Demo: ChatDemo },
];
