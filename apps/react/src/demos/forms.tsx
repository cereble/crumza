import { useState } from 'react';
import { Button } from '../crumza/components/button';
import { Checkbox, Radio, RadioGroup } from '../crumza/components/checkbox';
import { Field } from '../crumza/components/field';
import { Input, InputClear } from '../crumza/components/input';
import { Select, type SelectOption } from '../crumza/components/select';
import { Slider } from '../crumza/components/slider';
import { Switch } from '../crumza/components/switch';
import type { Demo } from './index.tsx';

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const validEmail = (value: string): boolean => value === '' || EMAIL.test(value);

function FieldDemo() {
  const [email, setEmail] = useState('asha@');
  const [invalid, setInvalid] = useState(true);
  return (
    <>
      <Field label="Name" hint="As it appears on your card.">
        <Input placeholder="Asha Rao" />
      </Field>
      {/* The email is checked on blur and on Enter; fixing it folds the error away. */}
      <Field label="Email" error={invalid ? 'Enter a full email address.' : undefined}>
        <Input
          type="email"
          value={email}
          onChange={(event) => {
            const next = event.currentTarget.value;
            setEmail(next);
            if (invalid && validEmail(next)) setInvalid(false);
          }}
          onBlur={() => setInvalid(!validEmail(email))}
          onKeyDown={(event) => {
            if (event.key === 'Enter') setInvalid(!validEmail(email));
          }}
        />
      </Field>
    </>
  );
}

function InputDemo() {
  const [query, setQuery] = useState('');
  return (
    <>
      <Field label="Search">
        <Input
          type="text"
          placeholder="Projects, people, files"
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
          leading={
            <svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" />
              <path d="M20 20l-4.2-4.2" />
            </svg>
          }
          trailing={
            <>
              {/* biome-ignore lint/a11y/noAriaHiddenOnFocusable: a key hint takes no focus; it only shows the shortcut */}
              <kbd className="cz-kbd" aria-hidden="true">
                ⌘K
              </kbd>
              <InputClear aria-label="Clear search" />
            </>
          }
        />
      </Field>
      <output id="input-value">{query}</output>
      {/* Kept by the input itself: a form reset brings the text back, and the clear button with it. */}
      <form className="row" style={{ alignItems: 'end' }}>
        <Field label="Tag">
          <Input defaultValue="design" trailing={<InputClear aria-label="Clear tag" />} />
        </Field>
        <Button type="reset" variant="soft">
          Reset tag
        </Button>
      </form>
      <Field label="Company" hint="Set by your workspace.">
        <Input defaultValue="Cereble" disabled />
      </Field>
      <Field label="Notes">
        <Input multiline placeholder="Grows with what you write" />
      </Field>
    </>
  );
}

const COUNTRIES: readonly SelectOption[] = [
  { value: 'in', label: 'India' },
  { value: 'us', label: 'United States' },
  { value: 'ae', label: 'United Arab Emirates' },
  { value: 'jp', label: 'Japan' },
  { value: 'de', label: 'Germany' },
];

const CURRENCIES: readonly SelectOption[] = [
  { value: 'usd', label: 'US dollar' },
  { value: 'eur', label: 'Euro' },
  { value: 'inr', label: 'Indian rupee' },
];

function SelectDemo() {
  const [country, setCountry] = useState('us');
  return (
    <>
      <Field label="Country">
        <Select options={COUNTRIES} value={country} onValueChange={setCountry} />
      </Field>
      <output id="select-value">{country}</output>
      {/* Kept by the select itself, with a default that is not the first option: a form reset brings it back. */}
      <form className="row" style={{ alignItems: 'end' }}>
        <Field label="Currency">
          <Select options={CURRENCIES} defaultValue="eur" />
        </Field>
        <Button type="reset" variant="soft">
          Reset currency
        </Button>
      </form>
    </>
  );
}

const NOTICES = [
  { value: 'receipts', label: 'Email me receipts', description: 'One email per order.' },
  { value: 'shipping', label: 'Text me when an order ships' },
];

function CheckboxDemo() {
  const [notices, setNotices] = useState<readonly string[]>(['receipts']);
  const [delivery, setDelivery] = useState('standard');
  const all = notices.length === NOTICES.length;
  return (
    <>
      <Checkbox
        id="select-all"
        checked={all}
        indeterminate={notices.length > 0 && !all}
        onCheckedChange={(on) => setNotices(on ? NOTICES.map((notice) => notice.value) : [])}
      >
        Select all
      </Checkbox>
      {NOTICES.map((notice) => (
        <Checkbox
          key={notice.value}
          checked={notices.includes(notice.value)}
          description={notice.description}
          onCheckedChange={(on) =>
            setNotices((list) => (on ? [...list, notice.value] : list.filter((value) => value !== notice.value)))
          }
        >
          {notice.label}
        </Checkbox>
      ))}
      <Checkbox disabled>Weekly report (not on this plan)</Checkbox>
      <output id="checkbox-value">{notices.join(', ')}</output>

      <RadioGroup value={delivery} onValueChange={setDelivery}>
        <legend className="cz-field-label" style={{ marginBottom: 10 }}>
          Delivery
        </legend>
        <Radio value="standard" description="3 to 5 days, free">
          Standard
        </Radio>
        <Radio value="express" description="1 to 2 days">
          Express
        </Radio>
        <Radio value="pickup">Pick up in store</Radio>
      </RadioGroup>
      <output id="radio-group-value">{delivery}</output>
      <RadioGroup aria-label="Size" orientation="horizontal" defaultValue="m">
        <Radio value="s">Small</Radio>
        <Radio value="m">Medium</Radio>
        <Radio value="l">Large</Radio>
      </RadioGroup>
    </>
  );
}

function SwitchDemo() {
  const [tiles, setTiles] = useState(true);
  return (
    <>
      <Switch checked={tiles} onCheckedChange={setTiles}>
        Dark map tiles
      </Switch>
      <output id="switch-value">{tiles ? 'on' : 'off'}</output>
      <Switch>Sounds</Switch>
      <Switch disabled>Beta features</Switch>
    </>
  );
}

function SliderDemo() {
  const [volume, setVolume] = useState(60);
  return (
    <>
      <Field label="Volume">
        <Slider value={volume} onValueChange={setVolume} />
      </Field>
      <output id="slider-value">{volume}</output>
      {/* Kept by the slider itself: a form reset brings the value back, with its fill and bubble. */}
      <form className="row" style={{ alignItems: 'end' }}>
        <Field label="Guests" style={{ flex: 1 }}>
          <Slider min={1} max={12} defaultValue={4} />
        </Field>
        <Button type="reset" variant="soft">
          Reset guests
        </Button>
      </form>
    </>
  );
}

export const demos: readonly Demo[] = [
  { name: 'field', Demo: FieldDemo },
  { name: 'input', Demo: InputDemo },
  { name: 'select', Demo: SelectDemo },
  { name: 'checkbox', Demo: CheckboxDemo },
  { name: 'switch', Demo: SwitchDemo },
  { name: 'slider', Demo: SliderDemo },
];
