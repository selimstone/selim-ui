
import type { InputHTMLAttributes } from "react";

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  error?: string;
  hint?: string;
  inputSize?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

export default function Input({
  label,
  error,
  hint,
  inputSize = "md",
  fullWidth = false,
  className = "",
  id,
  ...props
}: InputProps) {
  const inputId =
    id ?? `selim-input-${Math.random().toString(36).slice(2, 9)}`;

  return (
    <div
      className={`selim-input-wrapper ${fullWidth ? "selim-input-full" : ""}`}
    >
      {label && (
        <label className="selim-input-label" htmlFor={inputId}>
          {label}
        </label>
      )}

      <input
        {...props}
        id={inputId}
        className={[
          "selim-input",
          `selim-input-${inputSize}`,
          error ? "selim-input-error" : "",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        aria-invalid={error ? true : undefined}
        aria-describedby={
          error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
        }
      />

      {error && (
        <span id={`${inputId}-error`} className="selim-input-message selim-input-error-text">
          {error}
        </span>
      )}

      {!error && hint && (
        <span id={`${inputId}-hint`} className="selim-input-message">
          {hint}
        </span>
      )}
    </div>
  );
}
