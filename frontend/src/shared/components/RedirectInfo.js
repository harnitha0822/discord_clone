import React from "react";

const RedirectInfo = ({ text, redirectText, additionalStyles, redirectHandler }) => {
  return (
    <p style={{ color: "#949ba4", fontSize: 14, ...additionalStyles }}>
      {text}
      <span
        onClick={redirectHandler}
        style={{ color: "#00AFF4", fontWeight: 500, cursor: "pointer", marginLeft: 4 }}
        onMouseEnter={e => e.currentTarget.style.textDecoration = "underline"}
        onMouseLeave={e => e.currentTarget.style.textDecoration = "none"}
      >
        {redirectText}
      </span>
    </p>
  );
};

export default RedirectInfo;
