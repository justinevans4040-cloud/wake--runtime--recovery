import React from "react";

const Notification = ({ func, handleClose }) => {
  return (
    <div style={{
      backgroundColor: 'var(--vscode-editor-background)',
      borderRadius: '5px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      border: '1px solid var(--vscode-button-background)',
      boxShadow: '0 0 10px var(--vscode-button-background)',
      position: 'absolute',
      top: '0',
      right: '0',
      margin: '0.5rem',
      padding: '1rem 0.7rem',
      width: '85%',
      zIndex: 99999
    }}>
      <button
        style={{
          position: 'absolute',
          top: '4px',
          right: '4px',
          borderRadius: '5px',
          border: 'none',
          backgroundColor: 'transparent',
          color: 'var(--vscode-button-foreground)',
          cursor: 'pointer',
          width: "fit-content",
          padding: 0,
          display: "flex",
        }}
        onClick={handleClose}
      >
        <i
          style={{
            fontSize: '1.5rem'
          }}
          className="codicon codicon-close"
        />
      </button>
      <h1 style={{ fontSize: "1.5rem", margin: ".5rem 0", fontWeight: 500 }}>
        Upgrade to Pro for Free
      </h1>
      <p style={{ color: "var(--vscode-debugTokenExpression-value)", margin: "0" }}>
        Get access to unlimited messages, enhanced Knowledge Base Access, CodeMate Assistant and more...
      </p>
      <button
        onClick={func}
        style={{
          marginTop: "1rem",
          width: "fit-content",
          borderRadius: "5px",
          backgroundColor: "transparent",
          padding: 0
        }}
      >
        Upgrade Now
      </button>
    </div>
  );
};

export default Notification;
