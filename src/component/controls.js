import React from "react";
import { FaPlay, FaPause, FaForward, FaBackward } from "react-icons/fa";
import "./Controls.css"; // optional if you want to style separately

function Controls({ isPlaying, onPlayPause, onNext, onPrev }) {
  return (
    <div className="controls">
      <button onClick={onPrev} title="Previous">
        <FaBackward />
      </button>
      <button onClick={onPlayPause} title="Play/Pause">
        {isPlaying ? <FaPause /> : <FaPlay />}
      </button>
      <button onClick={onNext} title="Next">
        <FaForward />
      </button>
    </div>
  );
}

export default Controls;
