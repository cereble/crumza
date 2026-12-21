import { type FormEvent, useState } from 'react';
import { Button } from '../crumza/components/button';
import { Field } from '../crumza/components/field';
import { MultiSelect } from '../crumza/components/multi-select';
import { NativeSelect, type NativeSelectOption } from '../crumza/components/native-select';
import { Select, type SelectItem, type SelectOption } from '../crumza/components/select';
import type { Demo } from './index.tsx';

const COUNTRIES: readonly SelectOption[] = [
  { value: 'au', label: 'Australia' },
  { value: 'br', label: 'Brazil' },
  { value: 'ca', label: 'Canada' },
  { value: 'de', label: 'Germany' },
  { value: 'in', label: 'India' },
  { value: 'jp', label: 'Japan' },
  { value: 'ke', label: 'Kenya' },
  { value: 'mx', label: 'Mexico' },
  { value: 'gb', label: 'United Kingdom' },
  { value: 'us', label: 'United States' },
];

const ZONES: readonly SelectItem[] = [
  {
    label: 'Americas',
    options: [
      { value: 'america-new-york', label: 'New York' },
      { value: 'america-chicago', label: 'Chicago' },
      { value: 'america-sao-paulo', label: 'São Paulo' },
    ],
  },
  {
    label: 'Europe',
    options: [
      { value: 'europe-london', label: 'London' },
      { value: 'europe-lisbon', label: 'Lisbon' },
      { value: 'europe-zurich', label: 'Zurich' },
    ],
  },
  {
    label: 'Asia',
    options: [
      { value: 'asia-kolkata', label: 'Kolkata' },
      { value: 'asia-singapore', label: 'Singapore' },
      { value: 'asia-tokyo', label: 'Tokyo', disabled: true },
    ],
  },
];

const PLANS: readonly SelectOption[] = [
  { value: 'free', label: 'Free' },
  { value: 'team', label: 'Team' },
  { value: 'enterprise', label: 'Enterprise', disabled: true },
];

const LABELS: readonly SelectOption[] = [
  { value: 'bug', label: 'Bug' },
  { value: 'design', label: 'Design' },
  { value: 'docs', label: 'Docs' },
  { value: 'feature', label: 'Feature' },
  { value: 'research', label: 'Research' },
  { value: 'security', label: 'Security' },
];

const PEOPLE: readonly SelectOption[] = [
  { value: 'asha', label: 'Asha Rao' },
  { value: 'dev', label: 'Dev Iyer' },
  { value: 'lena', label: 'Lena Ortiz' },
  { value: 'mira', label: 'Mira Kale' },
];

const LANGUAGES: readonly NativeSelectOption[] = [
  { value: 'en', label: 'English' },
  { value: 'hi', label: 'Hindi' },
  { value: 'ja', label: 'Japanese' },
  { value: 'de', label: 'German' },
];

const CURRENCIES: readonly NativeSelectOption[] = [
  { value: 'usd', label: 'US dollar' },
  { value: 'eur', label: 'Euro' },
  { value: 'inr', label: 'Indian rupee' },
];

/** What a form would send, as one line: name=value pairs in order. */
const sent = (event: FormEvent<HTMLFormElement>): string => {
  event.preventDefault();
  return [...new FormData(event.currentTarget)].map(([name, value]) => `${name}=${String(value)}`).join(' ');
};

function SelectDemo() {
  const [country, setCountry] = useState('in');
  const [form, setForm] = useState('');
  return (
    <>
      <Field label="Country" style={{ width: 260 }}>
        <Select options={COUNTRIES} value={country} onValueChange={setCountry} />
      </Field>
      <output id="select-value">{country}</output>
      {/* Kept by the selects themselves: a form reset brings back their first choices. */}
      <form id="select-form" className="row" style={{ alignItems: 'end' }} onSubmit={(event) => setForm(sent(event))}>
        <Field label="Time zone" style={{ width: 260 }}>
          <Select
            name="zone"
            options={ZONES}
            placeholder="Choose a time zone"
            search
            searchLabel="Search time zones"
            emptyLabel="No time zone by that name"
          />
        </Field>
        <Field label="Plan" style={{ width: 200 }}>
          <Select name="plan" options={PLANS} defaultValue="team" required />
        </Field>
        <Button type="submit">Save</Button>
        <Button type="reset" variant="soft" tone="neutral">
          Reset
        </Button>
        <output id="select-sent">{form}</output>
      </form>
    </>
  );
}

// A select that keeps its own choice, with no placeholder, whose options come after it mounts, as from a fetch.
function LateSelectDemo() {
  const [plans, setPlans] = useState<readonly SelectOption[]>([]);
  const [asked, setAsked] = useState<string[]>([]);
  const [form, setForm] = useState('');
  return (
    <form
      id="select-late-form"
      className="row"
      style={{ alignItems: 'end' }}
      onSubmit={(event) => setForm(sent(event))}
    >
      <Field label="Late plan" style={{ width: 200 }}>
        <Select name="late" options={plans} onValueChange={(next) => setAsked((all) => [...all, next])} />
      </Field>
      <Button id="select-late-load" type="button" onClick={() => setPlans(PLANS)}>
        Load plans
      </Button>
      <Button type="submit">Send plan</Button>
      <output id="select-late-sent">{form}</output>
      <output id="select-late-asked">{asked.join(' ')}</output>
    </form>
  );
}

function MultiSelectDemo() {
  const [labels, setLabels] = useState<string[]>(['design', 'research']);
  const [form, setForm] = useState('');
  return (
    <>
      <Field label="Labels" style={{ width: 360 }}>
        <MultiSelect
          options={LABELS}
          value={labels}
          onValueChange={setLabels}
          placeholder="Add labels"
          search
          searchLabel="Search"
          emptyLabel="No matches"
          actions
          selectAllLabel="Select all"
          clearLabel="Clear"
          removeLabel={(label) => `Remove ${label}`}
          countLabel={(count) => `${count} chosen`}
        />
      </Field>
      <output id="multi-select-value">{labels.join(' ')}</output>
      <form
        id="multi-select-form"
        className="row"
        style={{ alignItems: 'end' }}
        onSubmit={(event) => setForm(sent(event))}
      >
        <Field label="Reviewers" style={{ width: 360 }}>
          <MultiSelect
            name="reviewers"
            options={PEOPLE}
            defaultValue={['asha']}
            placeholder="Add reviewers"
            removeLabel={(label) => `Remove ${label}`}
            countLabel={(count) => `${count} chosen`}
          />
        </Field>
        <Button type="submit">Save</Button>
        <Button type="reset" variant="soft" tone="neutral">
          Reset
        </Button>
        <output id="multi-select-sent">{form}</output>
      </form>
    </>
  );
}

function NativeSelectDemo() {
  const [language, setLanguage] = useState('en');
  return (
    <>
      <Field label="Language">
        <NativeSelect options={LANGUAGES} value={language} onValueChange={setLanguage} />
      </Field>
      <output id="native-select-value">{language}</output>
      {/* Kept by the select itself, with a default that is not the first option: a form reset brings it back. */}
      <form className="row" style={{ alignItems: 'end' }}>
        <Field label="Currency">
          <NativeSelect options={CURRENCIES} defaultValue="eur" />
        </Field>
        <Button type="reset" variant="soft">
          Reset currency
        </Button>
      </form>
    </>
  );
}

export const demos: readonly Demo[] = [
  { name: 'select', Demo: SelectDemo },
  { name: 'select-late', Demo: LateSelectDemo },
  { name: 'multi-select', Demo: MultiSelectDemo },
  { name: 'native-select', Demo: NativeSelectDemo },
];
