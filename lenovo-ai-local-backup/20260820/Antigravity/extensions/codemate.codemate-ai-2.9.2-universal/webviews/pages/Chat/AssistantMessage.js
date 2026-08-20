import React from "react";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";

const AssistantMessage = ({ message, type, handleFeedback }) => {
  const handleInsertCode = (value) => {
    tsvscode.postMessage({ type: "insert_code", value });
  };

  const handlecopy = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(message);

    tsvscode.postMessage({
      type: "showinfo",
      value: "Assistant Reply copied to clipboard!",
    });
  };

  return (
    <div
      className={type === "user" || type === "task" ? "codemate-message" : type === "error" ? "codemate-message-error" : ""}
      style={{
        display: "flex",
        flexDirection: "row",
        gap: "3px",
        justifyContent: type === "assistant" ? "space-between" : "flex-start",
        alignItems: type === "assistant" ? "start" : "center",
        borderRadius: type === "user" || type === "task" ? "5px" : "0px",
        wordBreak: "break-word",
        marginTop: type === "user" || type === "task" ? ".5rem" : "0px",
      }}
    >
      {type === "user" ? (
        <div
          style={{
            width: "21px",
            height: "21px",
            borderRadius: "50%",
            margin: "10px 5px",
            aspectRatio: "1",
            padding: "5px 0",
          }}
        >
          <i
            className="codicon codicon-account"
            style={{ fontSize: "20px" }}
          ></i>
        </div>
      ) : type === "assistant" ? (
        <div
          style={{
            width: "21px",
            height: "21px",
            borderRadius: "50%",
            margin: "10px 5px",
            aspectRatio: "1",
          }}
        >
          <img src="https://drive.codemate.ai/c%20icon.png" />
        </div>
      ) : (
        <div
          style={{
            width: "21px",
            height: "21px",
            borderRadius: "50%",
            margin: "10px 5px",
            aspectRatio: "1",
            padding: "5px 0",
          }}
        >
          <i
            className="codicon codicon-tasklist"
            style={{ fontSize: "20px" }}
          ></i>
        </div>
      )}

      <div
        style={{
          width: "auto",
          flex: "1",
          display: type === "user" && "flex",
          alignItems: type === "user" && "center",
        }}
      >
        {type === "user" || type === "task" ? (
          <div
            style={{
              flexGrow: 1,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              margin: "2px 0px",
              padding: "5px 5px 5px 0px",
            }}
          >
            <div>
              <ReactMarkdown className="md-code">
                {message}
              </ReactMarkdown>
            </div>
          </div>
        ) : type === "assistant" ? (
          <div>
            {message.split("```").map((item, index) => {
              const lang = item.split("\n")[0].trim();
              const code = item.split("\n").slice(1).join("\n");

              return index % 2 === 0 ? (
                <div
                  key={index}
                  style={{
                    marginTop: ".5rem",
                    paddingBottom: "0.2rem",
                  }}
                  className="mt-2"
                >
                  <ReactMarkdown className="md-code">{item}</ReactMarkdown>
                </div>
              ) : (
                <div key={index}>
                  <SyntaxHighlighter
                    className="md-code-block"
                    customStyle={{
                      margin: "0",
                      backgroundColor: "var(--vscode-sideBar-background)",
                    }}
                    language={lang}
                    style={atomDark}
                    showLineNumbers={true}
                    wrapLines={true}
                  >
                    {code}
                  </SyntaxHighlighter>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-start",
                      alignItems: "center",
                      gap: "5px",
                      margin: ".5rem 0",
                      alignItems: "center",
                      fontSize: "1rem",
                      width: "100%",
                    }}
                  >
                    <button
                      className="chat-code"
                      onClick={() => {
                        handleInsertCode(code);
                      }}
                    >
                      <i
                        className="codicon codicon-insert"
                        style={{
                          fontSize: "1.2rem",
                        }}
                        title="Insert in Editor"
                      ></i>
                    </button>
                    <button
                      className="chat-code"
                      onClick={() => {
                        navigator.clipboard.writeText(code);
                        tsvscode.postMessage({
                          type: "showinfo",
                          value: "Code copied to clipboard!",
                        });
                      }}
                    >
                      <i
                        className="codicon codicon-copy"
                        style={{
                          fontSize: "1.2rem",
                        }}
                        title="Copy Snippet"
                      ></i>
                    </button>
                    <button
                      className="chat-code"
                      onClick={() => {
                        tsvscode.postMessage({
                          type: "create_file",
                          value: code,
                        });
                      }}
                    >
                      <i
                        className="codicon codicon-new-file"
                        style={{
                          fontSize: "1.2rem",
                        }}
                        title="Create new file"
                      ></i>
                    </button>
                  </div>
                </div>
              );
            })}
            <div
              style={{
                display: "flex",
                justifyContent: "flex-start",
                alignItems: "center",
                gap: "5px",
                marginBottom: "10px",
                alignItems: "center",
                fontSize: "1rem",
                width: "100%",
              }}
            >
              <button
                onClick={(e) => handleFeedback(e, true)}
                className="codemate-chat-icon"
              >
                <i
                  className="codicon codicon-thumbsup"
                  style={{
                    fontSize: "1.2rem",
                  }}
                  title="Like"
                ></i>
              </button>
              <button
                onClick={(e) => handleFeedback(e, false)}
                className="codemate-chat-icon"
              >
                <i
                  className="codicon codicon-thumbsdown"
                  style={{
                    fontSize: "1.2rem",
                  }}
                  title="Dislike"
                ></i>
              </button>
              <button
                onClick={(e) => handlecopy(e)}
                className="codemate-chat-icon"
              >
                <i
                  className="codicon codicon-copy"
                  style={{
                    fontSize: "1.2rem",
                  }}
                  title="Copy"
                ></i>
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default AssistantMessage;
