import React, { useEffect, useRef, useState } from "react";
import AssistantMessage from "./AssistantMessage";
import mixpanel from "mixpanel-browser";

const AssistantBox = ({ email }) => {
  const commands = [
    "Create a tic tac toe game in python",
    "Create a documentation file for flappy_bird.py",
    "Make a new file Auth.js containing login and sign up methods using Firebase",
  ];

  const [userMessage, setUserMessage] = useState("");
  const [assistantMessages, setAssistantMessages] = useState([]);
  const [assistantAvailable, setAssistantAvailable] = useState(false);
  const [assistantGenerating, setAssistantGenerating] = useState(false);
  const [assistantFinished, setAssistantFinished] = useState(true);
  // const [assistantTasks, setAssistantTasks] = useState([]);
  // const [assistantLoading, setAssistantLoading] = useState(false);
  const [workFlow, setWorkFlow] = useState([]);
  const chatContainerRef = useRef(null);
  const controller = useRef(null);

  mixpanel.init("a4aba04d500c3aa049d015ddf9a9772e", {
    track_pageview: true,
    persistence: "localStorage",
  });
  mixpanel.identify(email);
  mixpanel.time_event("VSCode: Assistant Opened");
  mixpanel.track("VSCode: Assistant Opened", {
    user: email,
  });

  const handleMessage = async (event) => {
    const data = await event.data;
    switch (data.type) {
      case "receive_plan": {
        if (["pro", "Pro plan", "teams", "pro_trial"].includes(data.value)) {
          setAssistantAvailable(true);
        }
        break;
      }

      case "assistant_response": {
        const value = data.value;
        // console.log(JSON.stringify(data.messages));
        setWorkFlow(data.messages);

        if (data.continue) {
          setAssistantMessages((prev) => [...prev, value]);
          setAssistantGenerating(false);

          tsvscode.postMessage({
            type: "assistant_query",
            messages: data.messages,
          });

          setAssistantGenerating(true);
        } else {
          setAssistantMessages((prev) => [...prev, value]);
          setAssistantGenerating(false);
          setAssistantFinished(true);
        }
        break;
      }
    }
  };

  const handleAssistantSubmit = async (e) => {
    e.preventDefault();
    if (assistantGenerating || userMessage === "") {
      return;
    }

    setAssistantMessages((prev) => [
      ...prev,
      { content: userMessage, type: "user" },
    ]);
    setAssistantGenerating(true);
    setAssistantFinished(false);

    tsvscode.postMessage({
      type: "assistant_query",
      messages: [{ role: "user", content: userMessage }],
    });

    setUserMessage("");

    mixpanel.track("VSCode: Assistant Message Sent", {
      user: email,
    });
  };

  const handleStop = () => {
    tsvscode.postMessage({ type: "abort_request" });
    setAssistantGenerating(false);
  };

  const handleFeedback = async (e, feedback) => {
    e.preventDefault();

    await fetch("https://assistant.codemate.ai/feedback", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        feedback: feedback,
        messages: workFlow,
      }),
    });

    tsvscode.postMessage({
      type: "assistant_feedback",
      feedback,
    });

    mixpanel.track("VSCode: Assistant Feedback", {
      user: email,
      feedback,
    });
  };

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [assistantMessages]);

  useEffect(() => {
    tsvscode.postMessage({ type: "get_plan" });

    window.addEventListener("message", handleMessage);

    return () => {
      window.removeEventListener("message", handleMessage);
      if (controller.current) {
        controller.current.abort();
      }
    };
  }, []);

  return (
    <div
      style={{
        position: "relative",
        overflowY: "auto",
        flexGrow: 1,
        display: "flex",
        flexDirection: "column",
        width: "100%",
      }}
    >
      <div
        className="chat-body"
        style={{
          padding: "0 1rem",
          height: "90vh",
        }}
      >
        <div
          style={{
            overflowY: "scroll",
            position: "relative",
            width: "100%",
          }}
        >
          {assistantMessages.length === 0 && (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100%",
              }}
            >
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
                  CodeMate Assistant
                </span>
                ! <br />
                <br />
                It can interact with your file system, write documentations,
                debug code, etc. Just mention your goal and watch the Assistant
                perform the tasks for you.
                <br />
                <br />
                <span
                  style={{
                    color: "var(--vscode-textLink-foreground)",
                    fontWeight: "bold",
                  }}
                >
                  Note:{" "}
                </span>
                The assistant is available for{" "}
                <span
                  style={{
                    color: "var(--vscode-textLink-foreground)",
                    fontWeight: "bold",
                  }}
                >
                  Pro
                </span>{" "}
                and{" "}
                <span
                  style={{
                    color: "var(--vscode-textLink-foreground)",
                    fontWeight: "bold",
                  }}
                >
                  Teams
                </span>{" "}
                users only.
                <br />
                <br />
                <span
                  style={{
                    color: "var(--vscode-textLink-foreground)",
                    fontWeight: "bold",
                  }}
                >
                  Note:{" "}
                </span>
                The assistant is currently in{" "}
                <span
                  style={{
                    color: "var(--vscode-textLink-foreground)",
                    fontWeight: "bold",
                  }}
                >
                  Alpha
                </span>{" "}
                hence it might be inaccurate in its responses. We recommend that
                you give proper and detailed prompts to get the best results.
                <br />
                Your feedback would be highly appreciated. Leave a review{" "}
                <a href="mailto:contact@codemate.ai">here</a>.
              </div>
            </div>
          )}
          {assistantMessages.map((item, idx) => {
            return (
              <AssistantMessage
                message={item.content}
                type={item.type}
                key={idx}
                handleFeedback={handleFeedback}
              />
            );
          })}
          {assistantGenerating && (
            <div
              style={{
                margin: "1rem 0",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <div
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <div className="spinner"></div> Generating Workflow...
              </div>
              <div
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <div className="spinner"></div> Loading Response...
              </div>
            </div>
          )}
          <div
            ref={chatContainerRef}
            style={{ position: "relative", padding: 0 }}
          ></div>
          {assistantGenerating && (
            <div
              style={{
                // position: "absolute",
                bottom: "0",
                width: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: "1rem 0",
              }}
            >
              <button
                onClick={() => handleStop()}
                className="stop-btn"
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  width: "fit-content",
                  borderRadius: "20px",
                  padding: "0.5rem 0.7rem",
                }}
              >
                <i
                  style={{
                    fontSize: "1rem",
                    marginRight: "0.5rem",
                  }}
                  className="codicon codicon-stop-circle"
                ></i>
                Stop Generating
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="input-container">
        {!assistantGenerating && <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: ".5rem",
            marginTop: ".5rem",
            padding: "0 1rem"
          }}
        >
          {commands.map((cmd, idx) => (
            <button
              key={idx}
              className="suggested-btn"
              onClick={() => {
                setUserMessage(cmd);
              }}
            >
              {cmd}
            </button>
          ))}
        </div>}
        <div>
          {assistantAvailable ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: ".5rem",
                margin: "1rem",
                backgroundColor: "var(--vscode-editor-background)",
              }}
            >
              <textarea
                className="text-input"
                placeholder="Ask the assistant to do something..."
                style={{
                  minHeight: "2rem",
                  height: "auto",
                  maxHeight: "7rem",
                  borderRadius: "5px",
                  border: "none",
                  backgroundColor: "transparent",
                  padding: "10px 0px 10px 2rem",
                  resize: "none",
                }}
                value={userMessage}
                disabled={assistantFinished ? false : true}
                onChange={(e) => setUserMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && e.shiftKey) {
                    e.preventDefault();
                    setUserMessage(inputVal + "\n");
                  } else if (e.key === "Enter") {
                    handleAssistantSubmit(e);
                  }
                }}
              ></textarea>
              <button
                onClick={(e) => {
                  handleAssistantSubmit(e);
                  mixpanel.track("VSCode: Assistant Message Sent", {
                    user: email,
                  });
                }}
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  height: "2rem",
                  width: "2rem",
                  borderRadius: "5px",
                  marginRight: "1rem",
                }}
                disabled={
                  (assistantFinished ? false : true) && userMessage === ""
                }
              >
                <i
                  style={{
                    fontSize: "1.5rem",
                  }}
                  className="codicon codicon-send"
                ></i>
              </button>
            </div>
          ) : (
            <div
              style={{
                backgroundColor: "var(--vscode-sideBar-background)",
                gap: ".5rem",
                wordBreak: "break-word",
                padding: "2rem",
              }}
            >
              Assistant is not available for your plan, please upgrade to{" "}
              <a
                href="https://app.codemate.ai"
                style={{
                  fontWeight: "bold",
                  color: "var(--vscode-textLink-foreground)",
                  textDecoration: "none"
                }}
              >
                Pro plan
              </a>{" "}
              to use this feature.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AssistantBox;
