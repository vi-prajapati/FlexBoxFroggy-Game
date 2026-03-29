import React from "react";
import "../App.css";

const LevelSelector = ({
  levels,
  currentLevel,
  completedLevels,
  setCurrentLevel,
  setCode,
}) => {
  const handleLevelClick = (index) => {
    if (index === 0 || completedLevels.includes(index - 1)) {
      setCurrentLevel(index);
      setCode(levels[index].initialCode || "");
    }
  };

  return (
    <div className="level-selector">
      <h3>📚 Levels</h3>
      <div className="level-stats">
        Completed: {completedLevels.length} / {levels.length}
      </div>
      <div className="level-buttons">
        {levels.map((level, index) => {
          const isCompleted = completedLevels.includes(index);
          const isActive = currentLevel === index;
          const isLocked =
            index > 0 && !completedLevels.includes(index - 1) && !isCompleted;

          return (
            <button
              key={level.id}
              onClick={() => handleLevelClick(index)}
              className={`level-button ${isActive ? "active" : ""} ${
                isCompleted ? "completed" : ""
              } ${isLocked ? "locked" : ""}`}
              disabled={isLocked}
              title={isLocked ? "Complete previous level first" : level.title}
            >
              {level.id}
              {isCompleted && " ✓"}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default LevelSelector;
