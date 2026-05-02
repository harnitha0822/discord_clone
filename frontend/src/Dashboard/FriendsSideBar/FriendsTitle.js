import React from "react";

const FriendsTitle = ({ title }) => {
  return (
    <div style={{
      padding: "16px 8px 4px",
      color: "var(--text-muted)",
      fontSize: 11,
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "0.06em",
    }}>
      {title}
    </div>
  );
};

export default FriendsTitle;
