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

// Values in any script, and one option that cannot be chosen.
const STATIONS = [
  { value: '東京', label: 'Tokyo' },
  { value: '大阪', label: 'Osaka' },
  { value: '京都', label: 'Kyoto', disabled: true },
  { value: '名古屋', label: 'Nagoya' },
];

// Its own values, so no other combobox on the page holds an option of the same value.
const OFFICES = [
  { value: 'harbour', label: 'Harbour' },
  { value: 'hill', label: 'Hill' },
  { value: 'old-town', label: 'Old town' },
];

function ComboboxDemo() {
  const [city, setCity] = useState('');
  const [station, setStation] = useState('');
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
            labels={{ toggle: 'Show cities' }}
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
            labels={{ toggle: 'Show fruit' }}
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
      <form
        id="combobox-station-form"
        className="row"
        onSubmit={(event) => {
          event.preventDefault();
          setStation(new FormData(event.currentTarget).getAll('station').join(' '));
        }}
      >
        <div className="cz-field" style={{ width: 240 }}>
          <label className="cz-field-label" id="combobox-station-label" htmlFor="combobox-station">
            Station
          </label>
          <Combobox
            id="combobox-station"
            aria-labelledby="combobox-station-label"
            name="station"
            required
            options={STATIONS}
            labels={{ toggle: 'Show stations' }}
          />
        </div>
        <Button type="submit">Send</Button>
        <output id="combobox-station-sent">{station}</output>
      </form>
      <div className="row">
        <Field label="Office" style={{ width: 240 }}>
          <Combobox placeholder="Search offices" options={OFFICES} labels={{ toggle: 'Show offices' }} />
        </Field>
      </div>
    </>
  );
}

// Matching left to the page, as when a server searches: every option it has shows, whatever is typed.
function ServerComboboxDemo() {
  const [found, setFound] = useState<typeof CITIES>(CITIES.slice(0, 3));
  return (
    <div className="row">
      <Field label="Airport" style={{ width: 240 }}>
        <Combobox
          id="airport"
          options={found}
          filter={false}
          onInput={(event) =>
            setFound(event.currentTarget.value === 'capital' ? [{ value: 'lima', label: 'Lima' }] : CITIES.slice(0, 3))
          }
          labels={{ toggle: 'Show airports' }}
        />
      </Field>
    </div>
  );
}

// A saved choice whose options come later, as from a fetch: the field shows the choice once they come.
function LateComboboxDemo() {
  const [city, setCity] = useState('lisbon');
  const [options, setOptions] = useState<typeof CITIES>([]);
  const [asked, setAsked] = useState<string[]>([]);
  return (
    <div className="row">
      <div className="cz-field" style={{ width: 240 }}>
        <label className="cz-field-label" id="home-city-label" htmlFor="home-city">
          Home city
        </label>
        <Combobox
          id="home-city"
          aria-labelledby="home-city-label"
          name="home"
          options={options}
          value={city}
          onValueChange={(next) => {
            setAsked((all) => [...all, next || '(none)']);
            setCity(next);
          }}
          labels={{ toggle: 'Show home cities' }}
        />
      </div>
      <Button id="combobox-late-load" onClick={() => setOptions(CITIES)}>
        Load cities
      </Button>
      <output id="combobox-late-asked">{asked.join(' ')}</output>
    </div>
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
            removeLabel={(value) => `Remove ${value}`}
            invalidLabel={(value) => `Remove ${value}, not valid`}
            addedLabel={(value) => `${value} added`}
            removedLabel={(value) => `${value} removed`}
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
          <ChipInput
            id="chip-input-tags"
            name="tags"
            separators={[',', 'Enter']}
            defaultValue={['New York', 'Pune']}
            removeLabel={(value) => `Remove ${value}`}
          />
        </div>
        <div className="cz-field" style={{ width: 200 }}>
          <label className="cz-field-label" htmlFor="chip-input-locked">
            Set by your workspace
          </label>
          <ChipInput
            id="chip-input-locked"
            name="locked"
            disabled
            defaultValue={['Lisbon']}
            removeLabel={(value) => `Remove ${value}`}
          />
        </div>
        <Button type="submit">Save</Button>
        <Button type="reset" variant="soft" tone="neutral">
          Reset
        </Button>
        <output id="chip-input-sent">{sent}</output>
      </form>
      <div className="cz-field" style={{ width: 360 }}>
        <label className="cz-field-label" htmlFor="chip-input-read">
          Teams, read only
        </label>
        <ChipInput
          id="chip-input-read"
          readOnly
          defaultValue={['Design', 'Research']}
          removeLabel={(value) => `Remove team ${value}`}
        />
      </div>
      {/* Outside the form, it names the form it goes with. */}
      <div className="cz-field" style={{ width: 360 }}>
        <label className="cz-field-label" htmlFor="chip-input-more">
          Other cities
        </label>
        <ChipInput
          id="chip-input-more"
          name="more"
          form="chip-input-form"
          defaultValue={['Zurich']}
          removeLabel={(value) => `Remove ${value}`}
        />
      </div>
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
          <NumberField
            id="number-field-seats"
            min={1}
            max={20}
            value={seats}
            onValueChange={setSeats}
            labels={{ decrease: 'Fewer seats', increase: 'More seats' }}
          />
        </div>
        <output id="number-field-value">{seats}</output>
        <div className="cz-field">
          <label className="cz-field-label" htmlFor="number-field-locked">
            Rooms
          </label>
          <NumberField
            id="number-field-locked"
            min={1}
            max={9}
            defaultValue={4}
            readOnly
            labels={{ decrease: 'Fewer rooms', increase: 'More rooms' }}
          />
        </div>
      </div>
      <form id="number-field-form" className="row">
        <div className="cz-field">
          <label className="cz-field-label" htmlFor="number-field-hours">
            Hours
          </label>
          <NumberField
            id="number-field-hours"
            min={0}
            max={40}
            step={0.5}
            defaultValue={7.5}
            labels={{ decrease: 'Fewer hours', increase: 'More hours' }}
          />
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
          labels={{ error: 'That code is not right. Try again.' }}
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
  { name: 'combobox-late', Demo: LateComboboxDemo },
  { name: 'combobox-server', Demo: ServerComboboxDemo },
  { name: 'chip-input', Demo: ChipInputDemo },
  { name: 'number-field', Demo: NumberFieldDemo },
  { name: 'code-input', Demo: CodeInputDemo },
];
