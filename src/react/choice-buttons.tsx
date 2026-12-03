import { useId, type ReactNode } from "react";

export function ChoiceButtons<T extends string>({ label, options, value, onChange, disabled, help }: {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  disabled?: boolean;
  help?: ReactNode;
}) {
  const id = useId();
  return <div className="dme-choices">
    <div className="dme-choices-title"><span id={id}>{label}</span>{help}</div>
    <div className="dme-choices-list" role="radiogroup" aria-labelledby={id}>
      {options.map(option => <label key={option.value} className="dme-choice">
        <input type="radio" name={id} value={option.value} checked={value === option.value}
          disabled={disabled} onChange={() => onChange(option.value)} />
        <span>{option.label}</span>
      </label>)}
    </div>
  </div>;
}
