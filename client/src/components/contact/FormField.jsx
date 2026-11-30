import { useId } from 'react';

/**
 * Label + input/select/textarea with an inline error message.
 * `as` picks the control; extra props go straight to it.
 */
export default function FormField({ label, error, as = 'input', options, children, ...props }) {
  const id = useId();
  const errId = `${id}-err`;
  const Control = as;
  const a11y = { id, 'aria-invalid': error ? true : undefined, 'aria-describedby': error ? errId : undefined };

  return (
    <label htmlFor={id}>
      {label}
      {as === 'select' ? (
        <select {...a11y} {...props}>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : (
        <Control {...a11y} {...props}>
          {children}
        </Control>
      )}
      {error && (
        <span className="ferr" id={errId}>
          {error}
        </span>
      )}
    </label>
  );
}
