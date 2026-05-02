import React from "react";

const CustomPrimaryButton = ({ label, additionalStyles, disabled, onClick }) => {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      style={{
        background: disabled ? "#4e5058" : "var(--primary)",
        color: disabled ? "#949ba4" : "white",
        border: "none",
        borderRadius: 4,
        padding: "8px 16px",
        fontSize: 15,
        fontWeight: 500,
        width: "100%",
        height: 40,
        cursor: disabled ? "not-allowed" : "pointer",
        transition: "background 0.15s",
        ...additionalStyles,
      }}
      onMouseEnter={e => { if (!disabled) e.currentTarget.style.background = "var(--primary-hover)"; }}
      onMouseLeave={e => { if (!disabled) e.currentTarget.style.background = "var(--primary)"; }}
    >
      {label}
    </button>
  );
};

export default CustomPrimaryButton;
