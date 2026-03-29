import React from "react";
import "../App.css";

const Frog = ({ isTarget, isCorrect, style }) => {
  return (
    <div
      className={`frog ${isTarget ? "target" : ""} ${
        isCorrect ? "correct" : ""
      }`}
      style={style}
    >
      🐸
    </div>
  );
};

export default Frog;
