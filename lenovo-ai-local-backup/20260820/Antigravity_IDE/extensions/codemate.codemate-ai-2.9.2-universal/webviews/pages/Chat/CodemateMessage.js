import React from "react";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { db } from "../../../src/config/Firebase";

const CodemateMessage = ({
  data,
  message,
  chat,
  setdata,
  idx,
  email,
  referenced,
  setInputVal,
  handleSubmit,
  loading,
  length,
}) => {
  const [editing, setEditing] = React.useState(false);
  const [editVal, setEditVal] = React.useState(message);
  var messageArr = message.split("```");

  console.log("loading value:", loading);

  var handleInsertCode = (value) => {
    tsvscode.postMessage({ type: "insert_code", value });
  };

  const setfeedback = async (e, like) => {
    e.preventDefault();
    await db.collection("votes").add({
      email: email,
      //llm_result: messageArr,
      feedback: like,
      data: message,
    });
    tsvscode.postMessage({
      type: "showinfo",
      value: "Thank you for your feedback!",
    });
  };

  var copy = "";

  const handlecopy = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(copy);
    tsvscode.postMessage({
      type: "showinfo",
      value: "Message copied in clipboard!",
    });
  };

  // const setsync = async (e, ques) => {
  //   e.preventDefault();
  //   if (data && data.length >= 0) {
  //     await db
  //       .collection("history")
  //       .doc(email)
  //       .update({
  //         messages: [...data, { question: ques, message: message }],
  //       });
  //     setdata([...data, { question: ques, message: message }]);
  //   } else {
  //     await db
  //       .collection("history")
  //       .doc(email)
  //       .update({
  //         messages: [{ question: ques, message: message }],
  //       });
  //     setdata([...data, { question: ques, message: message }]);
  //   }

  //   tsvscode.postMessage({
  //     type: "showinfo",
  //     value: "Message stored in history!",
  //   });
  // };

  const Accordion = ({ title, component }) => {
    const [active, setActive] = React.useState(false);

    return (
      <div className="files-acc">
        <div className="files-head" onClick={() => setActive(!active)}>
          <div>{title}</div>
          <div className="files-icon">
            <i
              className={`codicon codicon-chevron-${active ? "down" : "right"}`}
            ></i>
          </div>
        </div>
        {active && <div className="files-body">{component}</div>}
      </div>
    );
  };

  function refactor(path) {
    return !path.startsWith("/") ||
        (path.startsWith("http") && !path.includes("github"))
      ? path.split("\\").slice(-1)[0]
      : path;
  }

  const handleLocalSubmit = (e) => {
    handleSubmit(e);
    setEditing(false);
  };

  return (
    <div
      className={idx % 2 === 0 ? "codemate-message" : ""}
      style={{
        display: "flex",
        flexDirection: "row",
        gap: "3px",
        justifyContent: idx % 2 !== 0 ? "space-between" : "flex-start",
        alignItems: idx % 2 !== 0 ? "start" : "center",
        borderRadius: idx % 2 === 0 ? "5px" : "0px",
        wordBreak: "break-word",
      }}
    >
      {idx % 2 !== 0 ? (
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
            className="codicon codicon-account"
            style={{ fontSize: "20px" }}
          ></i>
        </div>
      )}

      <div
        style={{
          width: idx % 2 !== 0 ? "50vw" : "auto",
          flex: "1",
          display: idx % 2 === 0 && "flex",
          alignItems: idx % 2 === 0 && "center",
        }}
      >
        {idx % 2 === 0 ? (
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
            {editing ? (
              <input
                type="text"
                value={editVal}
                onChange={(e) => {
                  setEditVal(e.target.value);
                  setInputVal(e.target.value);
                }}
                style={{
                  flexGrow: 1,
                  padding: "5px",
                  border: "1px solid var(--vscode-button-background)",
                  borderRadius: "5px",
                  marginRight: "5px",
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleLocalSubmit(e);
                    setEditing(false);
                  } else if (e.key === "Escape") {
                    setEditing(false);
                  } else if (e.key === "Enter" && e.shiftKey) {
                    setEditVal(editVal + "\n");
                  }
                }}
              />
            ) : (
              <div>
                <ReactMarkdown className="md-code">{message}</ReactMarkdown>
              </div>
            )}
            <button
              onClick={() => {
                setEditing(true);
              }}
              className="chat-code"
            >
              <i
                className="codicon codicon-edit"
                style={{
                  fontSize: "1.2rem",
                }}
                title="Edit Query"
              ></i>
            </button>
          </div>
        ) : (
          <div>
            {referenced && referenced.length > 0 && (
              <Accordion
                title={"Referenced Files"}
                component={
                  <ul>
                    {referenced.map((item, index) => {
                      return (
                        <li
                          style={{
                            marginBottom: "0.2rem",
                            cursor: "pointer",
                            width: "fit-content",
                          }}
                          key={index}
                          onClick={() => {
                            tsvscode.postMessage({
                              type: "open_file",
                              path: item,
                            });
                          }}
                        >
                          <span className="files-link">{refactor(item)}</span>
                        </li>
                      );
                    })}
                  </ul>
                }
              />
            )}
            {messageArr.map((item, index) => {
              const lang = item.split("\n")[0].trim();
              const code = item.split("\n").slice(1).join("\n");
              index % 2 === 0 ? (copy += item) : (copy += "\n" + code + "\n");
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
                  {(loading === true && idx === length - 1) && (
                    <div className="snippet">
                      <div className="dot-flashing"></div>
                    </div>
                  )}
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
                onClick={(e) => setfeedback(e, true)}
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
                onClick={(e) => setfeedback(e, false)}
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
              {/* <button
                onClick={(e) => setsync(e, chat[idx - 1])}
                className="codemate-chat-icon"
              >
                <i
                  className="codicon codicon-bookmark"
                  style={{
                    fontSize: "1.2rem",
                  }}
                  title="Save in history"
                ></i>
              </button> */}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CodemateMessage;
