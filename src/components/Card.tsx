
import type { HTMLAttributes } from "react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: "none" | "sm" | "md" | "lg";
  bordered?: boolean;
  hoverable?: boolean;
}

export default function Card({
  children,
  padding = "md",
  bordered = true,
  hoverable = false,
  className = "",
  ...props
}: CardProps) {
  return (
    <div
      className={`selim-card selim-card--${padding} ${
        bordered ? "selim-card--bordered" : ""
      } ${hoverable ? "selim-card--hoverable" : ""} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
