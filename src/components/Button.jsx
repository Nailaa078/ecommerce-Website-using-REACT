import React from "react";
import "./Button.css";

function Button({ text, variant = "primary", children }) {
  // variant = "primary" by default
  return (
    <button className={`btn ${variant}`}>
      {text}
      {children}
    </button>
  );
}

export default Button;
