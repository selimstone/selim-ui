
import type { InputHTMLAttributes } from "react";

export interface SwitchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  label?: string;
  description?: string;
  switchSize?: "sm" | "md" | "lg";
}

export default function Switch({
  label,
  description,
  switchSize = "md",
  className = "",
  disabled,
  id,
  ...props
}: SwitchProps) {
  const switchId =
    id ?? `selim-switch-${Math.random().toString(36).slice(2, 9)}`;

  return (
    <label
      className={`selim-switch-wrapper ${disabled ? "selim-switch-disabled" : ""} ${className}`}
      htmlFor={switchId}
    >
      <input
        {...props}
        id={switchId}
        type="checkbox"
        role="switch"
        disabled={disabled}
        className="selim-switch-input"
      />

      <span className={`selim-switch-track selim-switch-${switchSize}`}>
        <span className="selim-switch-thumb" />
      </span>

      {(label || description) && (
        <span className="selim-switch-content">
          {label && <span className="selim-switch-label">{label}</span>}
          {description && (
            <span className="selim-switch-description">{description}</span>
          )}
        </span>
      )}
    </label>
  );
}
