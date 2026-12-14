import { useState } from 'react';
import { Button } from '../crumza/components/button';
import { ChipInput, isEmail } from '../crumza/components/chip-input';
import { CodeInput, type CodeState } from '../crumza/components/code-input';
import { Combobox, ComboboxEmpty, ComboboxOption } from '../crumza/components/combobox';
import { Field } from '../crumza/components/field';
import { NumberField } from '../crumza/components/number-field';
import { Segmented } from '../crumza/components/segmented';
import type { Demo } from './index.tsx';

const PERIODS = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
  { value: 'year', label: 'Year' },
];

const LAYOUTS = [
  { value: 'list', label: 'List' },
  { value: 'board', label: 'Board' },
  { value: 'calendar', label: 'Calendar view' },
];

function SegmentedDemo() {
  const [period, setPeriod] = useState('week');
  const [layout, setLayout] = useState('list');
  return (
    <>
      <div className="row">
        <Segmented
          id="segmented-controlled"
          aria-label="Period"
          options={PERIODS}
          value={period}
          onValueChange={setPeriod}
        />
        <output id="segmented-value">{period}</output>
      </div>
      <form id="segmented-form" className="row">
        <Segmented aria-label="Layout" options={LAYOUTS} defaultValue="list" onValueChange={setLayout} />
        <output id="segmented-layout">{layout}</output>
        <Button type="reset" variant="soft" tone="neutral">
          Reset
        </Button>
      </form>
    </>
  );
}

const CITIES = [
  { value: 'bengaluru', label: 'Bengaluru' },
  { value: 'dubai', label: 'Dubai' },
  { value: 'lisbon', label: 'Lisbon' },
  { value: 'mumbai', label: 'Mumbai' },
  { value: 'new-york', label: 'New York' },
  { value: 'pune', label: 'Pune' },
  { value: 'san-francisco', label: 'San Francisco' },
  { value: 'singapore', label: 'Singapore' },
  { value: 'tokyo', label: 'Tokyo' },
  { value: 'zurich', label: 'Zurich' },
];

function ComboboxDemo() {
  const [city, setCity] = useState('');
  return (
    <>
      <div className="row">
        <div className="cz-field" style={{ width: 240 }}>
          <label className="cz-field-label" id="combobox-city-label" htmlFor="combobox-city">
            City
          </label>
          <Combobox
            id="combobox-city"
            aria-labelledby="combobox-city-label"
            placeholder="Search cities"
            options={CITIES}
            value={city}
            onValueChange={setCity}
          >
            <ComboboxEmpty>No matching city</ComboboxEmpty>
          </Combobox>
        </div>
        <output id="combobox-value">{city}</output>
      </div>
      <form id="combobox-form" className="row">
        <div className="cz-field" style={{ width: 240 }}>
          <label className="cz-field-label" id="combobox-fruit-label" htmlFor="combobox-fruit">
            Fruit
          </label>
          <Combobox
            id="combobox-fruit"
            aria-labelledby="combobox-fruit-label"
            placeholder="Search fruit"
            defaultValue="mango"
          >
            <ComboboxOption value="apple">Apple</ComboboxOption>
            <ComboboxOption value="banana">Banana</ComboboxOption>
            <ComboboxOption value="kiwi">Kiwi</ComboboxOption>
            <ComboboxOption value="mango">Mango</ComboboxOption>
            <ComboboxOption value="orange">Orange</ComboboxOption>
          </Combobox>
        </div>
        <Button type="reset" variant="soft" tone="neutral">
          Reset
        </Button>
      </form>
    </>
  );
}

function ChipInputDemo() {
  const [emails, setEmails] = useState<string[]>(['ada@example.com']);
  const [sent, setSent] = useState('');
  return (
    <>
      <div className="row">
        <Field
          style={{ width: 360 }}
          label="Invite people"
          error={emails.some((email) => !isEmail(email)) && 'Remove the ones that are not email addresses.'}
        >
          <ChipInput
            id="chip-input-emails"
            placeholder="Type or paste emails"
            validate="email"
            value={emails}
            onValueChange={setEmails}
          />
        </Field>
        <output id="chip-input-value">{emails.join(' ')}</output>
      </div>
      <form
        id="chip-input-form"
        className="row"
        onSubmit={(event) => {
          event.preventDefault();
          setSent(new FormData(event.currentTarget).getAll('tags').join(' | '));
        }}
      >
        <div className="cz-field" style={{ width: 360 }}>
          <label className="cz-field-label" htmlFor="chip-input-tags">
            Places
          </label>
          <ChipInput id="chip-input-tags" name="tags" separators={[',', 'Enter']} defaultValue={['New York', 'Pune']} />
        </div>
        <Button type="submit">Save</Button>
        <Button type="reset" variant="soft" tone="neutral">
          Reset
        </Button>
        <output id="chip-input-sent">{sent}</output>
      </form>
    </>
  );
}

function NumberFieldDemo() {
  const [seats, setSeats] = useState(3);
  return (
    <>
      <div className="row">
        <div className="cz-field">
          <label className="cz-field-label" htmlFor="number-field-seats">
            Seats
          </label>
          <NumberField id="number-field-seats" min={1} max={20} value={seats} onValueChange={setSeats} />
        </div>
        <output id="number-field-value">{seats}</output>
      </div>
      <form id="number-field-form" className="row">
        <div className="cz-field">
          <label className="cz-field-label" htmlFor="number-field-hours">
            Hours
          </label>
          <NumberField id="number-field-hours" min={0} max={40} step={0.5} defaultValue={7.5} />
        </div>
        <Button type="reset" variant="soft" tone="neutral">
          Reset
        </Button>
      </form>
    </>
  );
}

function CodeInputDemo() {
  const [state, setState] = useState<CodeState | null>(null);
  const [codes, setCodes] = useState<readonly string[]>([]);
  const report = (code: string): void => setCodes((all) => [...all, code]);
  return (
    <>
      <div className="row">
        <CodeInput
          id="code-input-otp"
          aria-label="Verification code"
          state={state}
          onComplete={(code) => {
            report(code);
            setState(code === '246810' ? 'done' : 'error');
          }}
        />
        <output id="code-input-value">{codes.join(' ')}</output>
      </div>
      <form id="code-input-form" className="row">
        <CodeInput id="code-input-saved" aria-label="Saved code" defaultValue="135790" onComplete={report} />
        <Button type="reset" variant="soft" tone="neutral">
          Reset
        </Button>
      </form>
    </>
  );
}

export const demos: readonly Demo[] = [
  { name: 'segmented', Demo: SegmentedDemo },
  { name: 'combobox', Demo: ComboboxDemo },
  { name: 'chip-input', Demo: ChipInputDemo },
  { name: 'number-field', Demo: NumberFieldDemo },
  { name: 'code-input', Demo: CodeInputDemo },
];
