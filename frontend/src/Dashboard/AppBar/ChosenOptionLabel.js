import React from "react";
import { connect } from "react-redux";
import Avatar from "../../shared/components/Avatar";

const ChosenOptionLabel = ({ name }) => {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      {name && <Avatar username={name} size={24} />}
      <span style={{
        fontSize: 16, color: "white", fontWeight: 700,
      }}>
        {name ? `@${name}` : ""}
      </span>
    </div>
  );
};

const mapStoreStateToProps = state => ({ name: state.chat.chosenChatDetails?.name });
export default connect(mapStoreStateToProps)(ChosenOptionLabel);
