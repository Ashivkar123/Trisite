import React from "react";
import "../styles/global.css"; // for base utilities
import "../styles/card.css"; // dedicated card styles

export default function Card({
  children,
  style,
  className = "",
  variant = "default", // default | outlined | elevated
  onClick,
}) {
  const baseClass =
    variant === "outlined"
      ? "card-outlined"
      : variant === "elevated"
      ? "card-elevated"
      : "card";

  const combinedClass = `${baseClass} ${className}`.trim();

  return (
    <div className={combinedClass} style={style} onClick={onClick}>
      {children}
    </div>
  );
}
