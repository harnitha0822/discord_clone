import React from "react";
import ChosenOptionLabel from "./ChosenOptionLabel";
import DropdownMenu from "./DropdownMenu";

const AppBar = () => {
  return (
    <div style={{
      position: "absolute", right: 0, top: 0,
      height: 48,
      backgroundColor: "var(--bg-fg)",
      width: "calc(100% - 312px)",
      display: "flex", alignItems: "center",
      justifyContent: "space-between",
      padding: "0 16px",
      borderBottom: "1px solid var(--divider)",
      boxShadow: "0 1px 0 rgba(0,0,0,0.3)",
      zIndex: 10,
    }}>
      <ChosenOptionLabel />
      <DropdownMenu />
    </div>
  );
};

export default AppBar;
