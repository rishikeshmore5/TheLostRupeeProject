import React from "react";
import "./Thread.css"

const Thread = ({ x1, y1, x2, y2 }) => {
  // Calculate distance & angle between two points
  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.sqrt(dx * dx + dy * dy);
  const angle = Math.atan2(dy, dx) * (180 / Math.PI);

  return (
    <div
      className="thread"
      style={{
        width: `${length}px`,
        left: `${x1}px`,
        top: `${y1}px`,
        transform: `rotate(${angle}deg)`
      }}
    ></div>
  );
};

export default Thread;
