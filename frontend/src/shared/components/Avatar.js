import React from "react";

const COLORS = [
  "#5865F2","#57F287","#FEE75C","#EB459E","#ED4245",
  "#3BA55D","#FAA61A","#00AFF4","#7289DA","#99AAB5"
];

const getColor = (username = "") => {
  let hash = 0;
  for (let i = 0; i < username.length; i++) hash += username.charCodeAt(i);
  return COLORS[hash % COLORS.length];
};

const Avatar = ({ username = "", large, size }) => {
  const dim = large ? 80 : (size || 32);
  const fontSize = large ? 28 : (size ? Math.floor(size * 0.45) : 14);
  return (
    <div style={{
      width: dim, height: dim, minWidth: dim,
      backgroundColor: getColor(username),
      borderRadius: "50%",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize, fontWeight: 700, color: "white",
      textTransform: "uppercase", userSelect: "none",
      flexShrink: 0,
    }}>
      {username.substring(0, 2)}
    </div>
  );
};

export default Avatar;
