import React, { useEffect, useRef } from "react";
import { fetchVideoBlob } from "./RoomButtons/RoomButtons";

const Video = ({ stream, isLocalStream }) => {
  const videoRef = useRef();

  useEffect(() => {
    const video = videoRef.current;
    if (video && stream) {
      video.srcObject = stream;
      video.onloadedmetadata = () => video.play();
    }
  }, [stream]);

  return (
    <div style={{
      flex: "1 1 45%", minWidth: 200, minHeight: 150,
      background: "#111214", borderRadius: 8,
      overflow: "hidden", position: "relative",
    }}>
      <video
        ref={videoRef}
        autoPlay
        muted={isLocalStream}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
        src={fetchVideoBlob() ? window.URL.createObjectURL(fetchVideoBlob()) : ""}
      />
      {isLocalStream && (
        <div style={{
          position: "absolute", bottom: 8, left: 8,
          background: "rgba(0,0,0,0.6)",
          color: "white", fontSize: 11, fontWeight: 600,
          padding: "2px 6px", borderRadius: 3,
        }}>
          You
        </div>
      )}
    </div>
  );
};

export default Video;
