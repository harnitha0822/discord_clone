import React from "react";

const InputWithLabel = ({ value, setValue, label, type, placeholder }) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", width: "100%", gap: 4 }}>
      <label style={{
        color: "#b5bac1",
        textTransform: "uppercase",
        fontWeight: 700,
        fontSize: 12,
        letterSpacing: "0.04em",
      }}>
        {label}
      </label>
      <input
        value={value}
        onChange={e => setValue(e.target.value)}
        type={type}
        placeholder={placeholder}
        style={{
          height: 40,
          border: "1px solid rgba(0,0,0,0.3)",
          borderRadius: 4,
          color: "#dcddde",
          background: "var(--bg)",
          fontSize: 16,
          padding: "0 12px",
          width: "100%",
        }}
      />
    </div>
  );
};

export default InputWithLabel;
