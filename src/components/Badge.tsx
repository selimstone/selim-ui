
import type { HTMLAttributes } from "react";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "primary" | "success" | "warning" | "danger" | "info";
  size?: "sm" | "md" | "lg";
  dot?: boolean;
}

export default function Badge({
  children,
  variant = "default",
  size = "md",
  dot = false,
  className = "",
  ...props
}: BadgeProps) {
  return (
    <span
      className={`selim-badge selim-badge--${variant} selim-badge--${size} ${
        className
      }`}
      {...props}
    >
      {dot && <span className="selim-badge__dot" />}
      {children}
    </span>
  );
}
