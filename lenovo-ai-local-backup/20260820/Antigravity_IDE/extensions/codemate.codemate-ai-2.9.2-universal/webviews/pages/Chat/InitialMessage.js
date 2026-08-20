import React from "react";

const InitialMessage = () => {
  return (
    <div
      style={{
        padding: "1rem",
        backgroundColor: "var(--vscode-sideBar-background)",
        marginBottom: "10px",
        borderRadius: "5px",
      }}
    >
      Welcome to{" "}
      <span
				style={{
					color: "var(--vscode-textLink-foreground)",
          fontWeight: "bold",
        }}
      >
        CodeMate Chat
      </span>
      ! <br />
      <br />
      Please select a thread from the{" "}
      <span>
        <i
          className="codicon codicon-history"
          style={{
            fontSize: "1rem",
            width: "fit-content",
            display: "inline-block",
            transform: "translateY(4px)",
            paddingRight: "0.2rem",
          }}
        />
      </span>
      icon to continue the conversation. <br />
      You can also start a new chat by clicking the{" "}
      <span>
        <i
          className="codicon codicon-add"
          style={{
            fontSize: "1rem",
            width: "fit-content",
            display: "inline-block",
            transform: "translateY(4px)",
            paddingRight: "0.2rem",
          }}
        />
      </span>{" "}
      icon. <br />
      <br />
      To run{" "}
      <span
				style={{
					color: "var(--vscode-textLink-foreground)",
          fontWeight: "bold",
        }}
      >
        CodeMate commands
      </span>
      , type{" "}
      <span
        style={{
          color: "var(--vscode-textLink-foreground)",
          fontWeight: "bold",
        }}
      >
        /
      </span>{" "}
      and select the command from the dropdown. <br />
      Also refer to any of your knowledge base projects by typing{" "}
      <span
        style={{
          color: "var(--vscode-textLink-foreground)",
          fontWeight: "bold",
        }}
      >
        @
      </span>{" "}
      and selecting the project from the dropdown.
    </div>
  );
};

export default InitialMessage;
