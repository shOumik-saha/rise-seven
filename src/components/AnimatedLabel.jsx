import React from "react";

export default function AnimatedLabel({ label }) {
  return (
    <span className="button-text">
      <span>{label}</span>
      <span>{label}</span>
    </span>
  );
}
