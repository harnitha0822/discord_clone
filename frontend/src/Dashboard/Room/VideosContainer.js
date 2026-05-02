import React from "react";
import { connect } from "react-redux";
import Video from "./Video";

const VideosContainer = ({ localStream, remoteStreams, screenSharingStream }) => (
  <div style={{
    flex: 1, display: "flex", flexWrap: "wrap",
    gap: 8, padding: 8, overflow: "auto",
    alignItems: "center", justifyContent: "center",
  }}>
    <Video stream={screenSharingStream || localStream} isLocalStream />
    {remoteStreams.map(stream => (
      <Video stream={stream} key={stream.id} />
    ))}
  </div>
);

const mapStoreStateToProps = ({ room }) => ({ ...room });
export default connect(mapStoreStateToProps)(VideosContainer);
