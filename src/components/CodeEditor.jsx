import React, { useState } from "react";
import "../App.css";

const CodeEditor = ({ code, setCode, checkSolution, resetLevel }) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleKeyPress = (e) => {
    if (e.ctrlKey && e.key === 'Enter') {
      checkSolution();
    }
  };

  return (
    <div className="code-editor">
      <h3>✏️ CSS Editor</h3>
      <div className="editor-container">
        <pre className="editor-bracket">#pond {"{"}</pre>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={handleKeyPress}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          spellCheck="false"
          className={`code-textarea ${isFocused ? "focused" : ""}`}
          placeholder="Write your CSS here..."
        />
        <pre className="editor-bracket">{"}"}</pre>
      </div>
      <div className="editor-buttons">
        <button onClick={checkSolution} className="check-button">
          Check ✓
        </button>
        <button onClick={resetLevel} className="reset-button">
          Reset ↺
        </button>
      </div>
      <div className="editor-shortcut">
        <small>💡 Tip: Press Ctrl+Enter to check solution</small>
      </div>
    </div>
  );
};

export default CodeEditor;