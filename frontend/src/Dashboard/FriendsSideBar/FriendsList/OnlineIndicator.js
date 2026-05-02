import React from "react";

const OnlineIndicator = () => (
  <div style={{
    width: 10, height: 10, backgroundColor: "var(--green)",
    borderRadius: "50%", border: "2px solid var(--bg-mid)",
    position: "absolute", bottom: 0, right: 0,
  }} />
);

export default OnlineIndicator;
