import { useRef, useState } from 'react';
import { Field } from '../../shared/field';
import { Icon } from '../../shared/icons/icon';
import { PageTitle } from '../../shared/layout';
import { QrMaker } from './qr-maker';
import { wifiText } from './wifi';

export function QrPage() {
  const [kind, setKind] = useState<'text' | 'wifi'>('text');
  const [text, setText] = useState('');
  const [wifi, setWifi] = useState({ name: '', password: '' });
  const [missing, setMissing] = useState(false);
  const first = useRef<HTMLInputElement>(null);

  const content = kind === 'text' ? text.trim() : wifi.name && wifiText(wifi.name, wifi.password);

  return (
    <>
      <PageTitle title="Make a QR code.">For a link, a note or your Wi-Fi. It’s made on your device and never sent to us.</PageTitle>

      <fieldset className="mb-6 flex gap-8">
        <legend className="sr-only">What the code is for</legend>
        {([['text', 'Link or Text', 'link'], ['wifi', 'Wi-Fi', 'wifi']] as const).map(([value, label, icon]) => (
          <label key={value} className="flex min-h-11 cursor-pointer items-center gap-3 font-semibold">
            <input
              type="radio"
              name="kind"
              checked={kind === value}
              onChange={() => {
                setKind(value);
                setMissing(false);
              }}
              className="size-5 accent-brand"
            />
            <Icon name={icon} />
            {label}
          </label>
        ))}
      </fieldset>

      {kind === 'text' ? (
        <Field
          key="text"
          id="qr-text"
          ref={first}
          label="Link or text"
          icon="note"
          placeholder="https://example.com"
          autoCapitalize="none"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setMissing(false);
          }}
          error={missing ? 'Type a link or some text first.' : undefined}
        />
      ) : (
        <div className="space-y-6">
          <Field
            key="wifi"
            id="wifi-name"
            ref={first}
            label="Network name"
            icon="wifi"
            autoCapitalize="none"
            autoComplete="off"
            value={wifi.name}
            onChange={(e) => {
              setWifi({ ...wifi, name: e.target.value });
              setMissing(false);
            }}
            error={missing ? 'Type the network name first.' : undefined}
          />
          <Field
            id="wifi-password"
            label="Password"
            icon="key"
            optional
            autoCapitalize="none"
            autoComplete="off"
            value={wifi.password}
            onChange={(e) => setWifi({ ...wifi, password: e.target.value })}
            hint="Leave it empty for an open network. Anyone who scans the code can join."
          />
        </div>
      )}

      <div className="mt-10 border-t border-line pt-10">
        <QrMaker
          text={content}
          name={kind === 'wifi' ? 'wifi-qr' : 'qr-code'}
          alt={kind === 'wifi' ? `QR code to join ${wifi.name}` : 'QR code for your text'}
          onMissing={() => {
            setMissing(true);
            first.current?.focus();
          }}
        />
      </div>
    </>
  );
}
