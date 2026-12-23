import type { ChangeEvent } from 'react';

interface TextFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  hint?: string;
  type?: 'text' | 'email' | 'password' | 'number';
  multiline?: boolean;
  autoComplete?: string;
  inputMode?: 'text' | 'numeric';
}

// A labelled text box with an optional hint and error message.
// Used in the book form and the login form.
// - <label htmlFor> links the label to the box for screen readers.
// - aria-describedby links the hint and error to the box.
// - aria-invalid tells assistive technology when the value is wrong.
function TextField({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  hint,
  type = 'text',
  multiline = false,
  autoComplete,
  inputMode,
}: TextFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => onChange(event.target.value);

  const sharedProps = {
    id,
    name: id,
    value,
    onChange: handleChange,
    onBlur,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
  };

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {hint && (
        <p id={hintId} className="field-hint">
          {hint}
        </p>
      )}
      {multiline ? (
        <textarea rows={4} {...sharedProps} />
      ) : (
        <input
          type={type}
          autoComplete={autoComplete}
          inputMode={inputMode}
          {...sharedProps}
        />
      )}
      {error && (
        <p id={errorId} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}

export default TextField;
