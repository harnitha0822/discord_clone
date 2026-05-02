import React, { useState } from "react";
import RecordRTC, { RecordRTCPromisesHandler } from "recordrtc";
import { saveAs } from "file-saver";
import CameraButton from "./CameraButton";
import MicButton from "./MicButton";
import CloseRoomButton from "./CloseRoomButton";
import ScreenShareButton from "./ScreenShareButton";
import { connect } from "react-redux";
import { getActions } from "../../../store/actions/roomActions";
import store from "../../../store/store";

let VIDEO_BLOB = "";

const RoomButtons = (props) => {
  const [isRecording, setIsRecording] = useState(false);
  const [recorder, setRecorder] = useState(null);
  const [stream, setStream] = useState(null);
  const [videoBlob, setVideoBlob] = useState(null);
  const [isDownloadable, setIsDownloadable] = useState(false);
  const { localStream, isUserJoinedWithOnlyAudio } = props;

  const handleRecord = async () => {
    setIsRecording(true);
    setIsDownloadable(false);
    const s = store.getState().room.localStream;
    const rec = new RecordRTCPromisesHandler(s, { type: "video" });
    await rec.startRecording();
    setRecorder(rec);
    setStream(s);
    setVideoBlob(null);
  };

  const handleStopRecord = async () => {
    setIsRecording(false);
    if (recorder) {
      await recorder.stopRecording();
      const blob = await recorder.getBlob();
      stream.stop();
      setVideoBlob(blob);
      VIDEO_BLOB = blob;
      setStream(null);
      setRecorder(null);
      setIsDownloadable(true);
    }
  };

  const downloadVideo = () => {
    if (videoBlob) {
      const mp4File = new File([videoBlob], "demo.mp4", { type: "video/mp4" });
      saveAs(mp4File, `Video-${Date.now()}.mp4`);
    }
  };

  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "center",
      gap: 12, padding: "12px 16px",
      background: "rgba(0,0,0,0.5)",
      backdropFilter: "blur(8px)",
      borderRadius: "0 0 8px 8px",
      flexShrink: 0,
    }}>
      {!isUserJoinedWithOnlyAudio && <ScreenShareButton {...props} />}
      <MicButton localStream={localStream} />
      <CloseRoomButton />
      {!isUserJoinedWithOnlyAudio && <CameraButton localStream={localStream} />}

      <button
        onClick={isRecording ? handleStopRecord : handleRecord}
        style={{
          padding: "8px 12px", borderRadius: 4,
          background: isRecording ? "#ed4245" : "rgba(255,255,255,0.15)",
          color: "white", border: "none", cursor: "pointer",
          fontSize: 12, fontWeight: 600,
        }}
      >
        {isRecording ? "⏹ Stop" : "⏺ Record"}
      </button>

      {isDownloadable && (
        <button
          onClick={downloadVideo}
          style={{
            padding: "8px 12px", borderRadius: 4,
            background: "var(--green)",
            color: "white", border: "none", cursor: "pointer",
            fontSize: 12, fontWeight: 600,
          }}
        >
          ⬇ Download
        </button>
      )}
    </div>
  );
};

export function fetchVideoBlob() { return VIDEO_BLOB; }

const mapStoreStateToProps = ({ room }) => ({ ...room });
const mapActionsToProps = dispatch => ({ ...getActions(dispatch) });
export default connect(mapStoreStateToProps, mapActionsToProps)(RoomButtons);
