import React from "react";

const AuthBox = (props) => {
  return (
    <div style={{
      width: "100%", height: "100vh",
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "var(--primary)",
    }}>
      <div style={{
        width: 700, maxWidth: "95vw",
        backgroundColor: "var(--bg-fg)",
        borderRadius: 8,
        boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
        display: "flex", flexDirection: "column",
        padding: "32px",
        gap: 16,
      }}>
        {props.children}
      </div>
    </div>
  );
};

export default AuthBox;
