import React from 'react';

const Feedback = ({ setShow }) => {
  const [feedbackLevel, setFeedbackLevel] = React.useState(0);

  return (
    <div
      style={{
        padding: '1rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        backgroundColor: 'var(--vscode-editor-background)',
        borderRadius: '5px',
        boxShadow: '0 0 10px var(--vscode-button-background)',
        position: 'absolute',
        bottom: '1rem',
        width: "90%"
      }}
    >
      <div style={{ fontSize: "12px", textAlign: "center" }}>
        Provide your feedback to help us improve CodeMate
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {
          Array(5)
            .fill(0)
            .map((_, i) => (
              <span
                key={i}
                onClick={() => setFeedbackLevel(i + 1)}
                style={{
                  cursor: 'pointer',
                  fontSize: '2rem',
                  color: i < feedbackLevel ? 'var(--vscode-textLink-foreground)' : 'var(--vscode-descriptionForeground)'
                }}
              >
                ★
              </span>
            ))
        }
      </div>
      <button
        style={{
          padding: '0.3rem 1rem',
          borderRadius: '5px',
          backgroundColor: 'var(--vscode-button-background)',
          color: 'var(--vscode-button-foreground)',
          border: 'none',
          width: "fit-content",
          cursor: feedbackLevel === 0 ? 'not-allowed' : 'pointer',
          fontSize: "12px"
        }}
        onClick={() => {
          if (feedbackLevel < 4) {
            // show feedback form
            tsvscode.postMessage({ type: "feedback_form" });
            setShow(false);
          } else {
            tsvscode.postMessage({ type: "feedback_info" });
            setShow(false);
          }
        }}
        disabled={feedbackLevel === 0}
      >
        Submit
      </button>
    </div>
  );
};

export default Feedback;