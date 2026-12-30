import { CircleAlert } from 'lucide-react';
import { useId } from 'react';

/**
 * Label + input (or textarea) + error message, connected with aria attributes
 * so screen readers announce errors correctly.
 */
export default function Field({
  label,
  name,
  type = 'text',
  value,
  error = '',
  hint,
  required = false,
  multiline = false,
  rows = 4,
  maxLength,
  autoComplete,
  placeholder,
  inputMode,
  onChange,
  onBlur,
  className = '',
}) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const InputTag = multiline ? 'textarea' : 'input';

  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-semibold text-ink">
        {label}
        {required && (
          <span className="text-accent-500" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>

      <InputTag
        id={id}
        name={name}
        type={multiline ? undefined : type}
        value={value}
        rows={multiline ? rows : undefined}
        maxLength={maxLength}
        autoComplete={autoComplete}
        placeholder={placeholder}
        inputMode={inputMode}
        onChange={onChange}
        onBlur={onBlur}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        className={`field-input mt-2 ${error ? 'field-input--error' : ''}`}
      />

      {error ? (
        <p id={errorId} role="alert" className="mt-2 flex items-center gap-1.5 text-sm font-medium text-red-600 dark:text-red-400">
          <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-2 text-xs text-ink-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
