import React from "react";
import "../styles/global.css"; // Base styles
import "../styles/button.css"; // Dedicated button styles

export default function Button({
  variant = "primary",
  children,
  onClick,
  style,
  type = "button",
  className = "",
  disabled = false,
}) {
  const baseClass =
    variant === "outline"
      ? "btn-outline"
      : variant === "secondary"
      ? "btn-secondary"
      : "btn";

  const combinedClass = `${baseClass} ${className}`.trim();

  return (
    <button
      className={combinedClass}
      style={style}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
