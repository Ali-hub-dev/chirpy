import type { ReactNode } from "react";
import "./Field.css";

interface FieldProps {
  htmlFor: string;
  label: string;
  hint?: string;
  error?: string | null;
  children: ReactNode;
}

export function Field({ htmlFor, label, hint, error, children }: FieldProps) {
  return (
    <div className="field">
      <label className="field__label" htmlFor={htmlFor}>{label}</label>
      {children}
      {hint && <p id={`${htmlFor}-hint`} className="field__hint">{hint}</p>}
      {error && (
        <p id={`${htmlFor}-error`} className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
