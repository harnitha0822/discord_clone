import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { getActions } from "../../store/actions/alertActions";

const AlertNotification = ({ showAlertMessage, closeAlertMessage, alertMessageContent }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (showAlertMessage) {
      setVisible(true);
      const t = setTimeout(() => {
        setVisible(false);
        setTimeout(closeAlertMessage, 300);
      }, 5700);
      return () => clearTimeout(t);
    }
  }, [showAlertMessage]);

  return (
    <div style={{
      position: "fixed", bottom: 24, left: "50%",
      transform: `translateX(-50%) translateY(${visible ? 0 : 20}px)`,
      opacity: visible ? 1 : 0,
      transition: "opacity 0.3s, transform 0.3s",
      background: "#2a2d36",
      border: "1px solid rgba(88,101,242,0.4)",
      color: "#dcddde",
      padding: "12px 20px",
      borderRadius: 8,
      boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
      fontSize: 14,
      zIndex: 9999,
      display: "flex", alignItems: "center", gap: 10,
      pointerEvents: visible ? "auto" : "none",
    }}>
      <span style={{ color: "#5865f2", fontSize: 18 }}>ℹ</span>
      {alertMessageContent}
    </div>
  );
};

const mapStoreStateToProps = ({ alert }) => ({ ...alert });
const mapActionsToProps = (dispatch) => ({ ...getActions(dispatch) });

export default connect(mapStoreStateToProps, mapActionsToProps)(AlertNotification);
