import React, { useState, useEffect } from "react";
import Frog from "./Frog";
import CodeEditor from "./CodeEditor";
import "../App.css";

const CONTAINER_PROPS = [
  "justify-content",
  "align-items",
  "flex-direction",
  "flex-wrap",
  "align-content",
];

const GameBoard = ({ level, code, setCode, onLevelComplete, resetLevel }) => {
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    setIsCorrect(false);
    setShowHint(false);
    setShowSuccess(false);
  }, [level]);

  const checkSolution = () => {
    const userContainerStyles = {};
    const userChildStyles = {};
    const allUserStyles = parseAllStyles(code);

    for (const [prop, val] of Object.entries(allUserStyles)) {
      if (CONTAINER_PROPS.includes(prop)) {
        userContainerStyles[prop] = val;
      } else {
        userChildStyles[prop] = val;
      }
    }

    const solutionContainerStyles = {};
    const solutionChildStyles = {};
    const allSolutionStyles = parseAllStyles(level.solution);

    for (const [prop, val] of Object.entries(allSolutionStyles)) {
      if (CONTAINER_PROPS.includes(prop)) {
        solutionContainerStyles[prop] = val;
      } else {
        solutionChildStyles[prop] = val;
      }
    }

    let containerMatch = true;
    for (const [prop, val] of Object.entries(solutionContainerStyles)) {
      if (userContainerStyles[prop] !== val) {
        containerMatch = false;
        break;
      }
    }

    let childMatch = true;
    for (const [prop, val] of Object.entries(solutionChildStyles)) {
      if (userChildStyles[prop] !== val) {
        childMatch = false;
        break;
      }
    }

    const isCorrectSolution = containerMatch && childMatch;

    if (isCorrectSolution) {
      setIsCorrect(true);
      setShowSuccess(true);
      setTimeout(() => {
        onLevelComplete();
      }, 1500);
    } else {
      const errorMsg = document.createElement("div");
      errorMsg.className = "error-message";
      errorMsg.textContent = "Not quite right! Try again.";
      const hintArea = document.querySelector(".hint-area");
      if (hintArea) hintArea.parentNode.insertBefore(errorMsg, hintArea);
      setTimeout(() => errorMsg.remove(), 2000);
    }
  };

  const renderFrogs = () => {
    const frogs = [];
    const items = level.boardConfig.items;
    for (let i = 0; i < items; i++) {
      const isTarget = level.boardConfig.targetPositions
        ? level.boardConfig.targetPositions.some(
            (pos) =>
              pos.row === Math.floor(i / 3) + 1 && pos.column === (i % 3) + 1,
          )
        : level.boardConfig.targetPosition && i === 0;

      const frogPosition = level.boardConfig.frogPosition;
      const applyStyles =
        frogPosition !== undefined ? i === frogPosition : i === 0;

      frogs.push(
        <Frog
          key={i}
          isTarget={isTarget}
          isCorrect={isCorrect}
          style={applyStyles ? parseChildStyles(code) : {}}
        />,
      );
    }
    return frogs;
  };

  const renderLilypads = () => {
    const lilypads = [];
    const items = level.boardConfig.items;
    for (let i = 0; i < items; i++) {
      let gridRow, gridColumn;
      if (level.boardConfig.targetPositions) {
        const target = level.boardConfig.targetPositions[i];
        if (target) {
          gridRow = target.row;
          gridColumn = target.column;
        }
      } else if (level.boardConfig.targetPosition) {
        gridRow = level.boardConfig.targetPosition.row;
        gridColumn = level.boardConfig.targetPosition.column;
      }

      if (gridRow && gridColumn) {
        lilypads.push(
          <div
            key={i}
            className={`lilypad ${isCorrect ? "correct" : ""}`}
            style={{ gridRow, gridColumn }}
          />,
        );
      }
    }
    return lilypads;
  };

  return (
    <div className="game-board">
      <div className="level-info">
        <h2>{level.title}</h2>
        <p>{level.description}</p>
        <div className="level-progress">Level {level.id} of 22</div>
      </div>

      <div className="board-container">
        <div
          className="pond"
          style={{
            display: "flex",
            ...parseContainerStyles(code),
          }}
        >
          {renderFrogs()}
          <div className="lilypads">{renderLilypads()}</div>
        </div>
      </div>

      <CodeEditor
        code={code}
        setCode={setCode}
        checkSolution={checkSolution}
        resetLevel={resetLevel}
      />

      <div className="hint-area">
        <button onClick={() => setShowHint(!showHint)} className="hint-button">
          {showHint ? "Hide Hint" : "Show Hint"} 💡
        </button>
        {showHint && (
          <div className="hint">
            <strong>Hint:</strong>{" "}
            {level.hint || "Try different flexbox properties!"}
          </div>
        )}
      </div>

      {showSuccess && (
        <div className="success-message">
          🎉 Success! Moving to next level... 🎉
        </div>
      )}
    </div>
  );
};

const parseAllStyles = (css) => {
  const styles = {};
  if (!css) return styles;
  let cleaned = css.replace(/\/\*.*?\*\//g, "").replace(/\/\/.*$/gm, "");
  const declarations = cleaned.split(";").filter((dec) => dec.trim());
  declarations.forEach((decl) => {
    const [prop, val] = decl.split(":").map((s) => s.trim());
    if (prop && val && !prop.startsWith("//")) {
      const camel = prop.replace(/-([a-z])/g, (_, g) => g.toUpperCase());
      styles[camel] = val;
    }
  });
  return styles;
};

const parseContainerStyles = (css) => {
  const styles = {};
  const allStyles = parseAllStyles(css);
  for (const [prop, val] of Object.entries(allStyles)) {
    if (CONTAINER_PROPS.includes(prop)) {
      styles[prop] = val;
    }
  }
  return styles;
};

const parseChildStyles = (css) => {
  const styles = {};
  const allStyles = parseAllStyles(css);
  for (const [prop, val] of Object.entries(allStyles)) {
    if (!CONTAINER_PROPS.includes(prop)) {
      styles[prop] = val;
    }
  }
  return styles;
};

export default GameBoard;
