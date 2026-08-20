import React, { useEffect } from "react";
import WebContent from "./WebContent";
import Notification from "../../components/Notification";
import TeamContent from "./TeamContent";
import mixpanel from "mixpanel-browser";
import Feedback from "../../components/Feedback";

const Sidebar = () => {
  const [plan, setPlan] = React.useState("Loading...");
  const [show, setShow] = React.useState(false);
  const [teamShow, setTeamShow] = React.useState(false);
  const [dialogShow, setDialogShow] = React.useState(false);
  const [threads, setThreads] = React.useState(null);
  const [notifShow, setNotifShow] = React.useState(false);
  const [feedback, setFeedback] = React.useState(false); 
  const defaultDate = new Date(1706766291557).toLocaleString("en-GB", {
    timeStyle: "short",
    dateStyle: "short",
  });

  function localizeDate(date) {
    return new Date(date).toLocaleString("en-GB", {
      timeStyle: "short",
      dateStyle: "short",
    });
  }

  const handleMessage = (event) => {
    const message = event.data;

    switch (message.type) {
      case "api_result":
        try {
          message.value = JSON.parse(message.value);
        } catch (err) {
          testInputVal = "";

          return;
        }
        testInputVal = message.value.unit_tests;
        descVal = message.value.description;
        mainMenu = false;
        break;

      case "plan":
        if (message.value === "pro" || message.value === "Pro plan" || message.value === "pro_trial") {
          setPlan("Pro plan");
        } else if (
          message.value === "Premium plan" ||
          message.value === "premium"
        ) {
          setPlan("Premium plan");
          setNotifShow(true);
        } else if (message.value === "teams") {
          setPlan("Teams plan");
        } else {
          setPlan("Free plan");
          setNotifShow(true);
        }

        setNotifShow(!message.redeemed);

        setFeedback(message.feedback);
        break;
    }
  };

  async function getAllThreads() {
    const email = accessToken;
    const response = await fetch(`https://bot.codemate.ai/chats/history`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
      }),
    });
    const data = await response.json();
    // console.log("threads:", data);
    setThreads(data.reverse().slice(0, 3));
  }

  function handleUpgrade() {
    tsvscode.postMessage({ type: "upgrade" });
  }

  useEffect(() => {
    tsvscode.postMessage({ type: "get_plan" });

    mixpanel.init("a4aba04d500c3aa049d015ddf9a9772e", {
      track_pageview: true,
      persistence: "localStorage",
    });

    mixpanel.identify(accessToken);

    mixpanel.track("VSCode: Extension Sidebar Opened", { user: accessToken });

    window.addEventListener("message", handleMessage);
    getAllThreads();

    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, [plan]);

  useEffect(() => {
    tsvscode.postMessage({ type: "check_version" });
  }, []);

  return (
    <>
      {accessToken && (
        <div className="box">
          {!show && !teamShow ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                flexGrow: 1,
              }}
            >
              {/* {notifShow && (
                <Notification
                  func={handleUpgrade}
                  handleClose={() => setNotifShow(false)}
                />
              )} */}
              <div
                id="top-half"
                style={{
                  padding: "0.5rem",
                  overflow: "scroll",
                  maxHeight: "50vh",
                }}
              >
                <img
                  src="https://drive.codemate.ai/cmdark.png"
                  alt="logo"
                />
                {threads &&
                  (threads.length === 0 ? (
                    <div
                      style={{
                        marginBottom: "1rem",
                      }}
                    >
                      Welcome to{" "}
                      <span
                        style={{
                          color: "var(--vscode-textLink-foreground)",
                          fontWeight: "bold",
                        }}
                      >
                        CodeMate
                      </span>
                      !
                      <span
                        style={{
                          display: "block",
                          marginTop: ".5rem",
                          marginBottom: "1rem",
                        }}
                      >
                        Get started with using CodeMate to help you with your
                        coding by clicking on{" "}
                        <span
                          style={{
                            color: "var(--vscode-textLink-foreground)",
                            fontWeight: "bold",
                          }}
                        >
                          CodeMate Chat
                        </span>
                        !
                      </span>
                      With CodeMate, you get context-aware responses as per your
                      proprietary Knowledge Base comprising of multiple{" "}
                      <span
                        style={{
                          color: "var(--vscode-textLink-foreground)",
                          fontWeight: "bold",
                        }}
                      >
                        Codebases
                      </span>
                      ,{" "}
                      <span
                        style={{
                          color: "var(--vscode-textLink-foreground)",
                          fontWeight: "bold",
                        }}
                      >
                        GitHub repositories
                      </span>{" "}
                      and{" "}
                      <span
                        style={{
                          color: "var(--vscode-textLink-foreground)",
                          fontWeight: "bold",
                        }}
                      >
                        Documentations (Website contents)
                      </span>
                      .
                    </div>
                  ) : (
                    <div>
                      <div
                        style={{
                          marginBottom: ".5rem",
                        }}
                      >
                        Recent Conversations
                      </div>
                      {threads.map((thread, idx) => (
                        <button
                          className="thread-btn"
                          key={idx}
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-start",
                            borderRadius: "5px",
                            backgroundColor: "var(--vscode-editor-background)",
                            color: "var(--vscode-sideBar-foreground)",
                            maxHeight: "5rem",
                            overflow: "hidden",
                          }}
                          onClick={(e) => {
                            e.preventDefault();
                            tsvscode.postMessage({
                              type: "open_chat_thread",
                              value: thread.id,
                            });
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "center",
                              gap: 4,
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                gap: 4,
                                color: "var(--vscode-textLink-foreground)",
                                fontWeight: "bold",
                              }}
                            >
                              <i
                                className="codicon codicon-clock"
                                style={{
                                  fontSize: "1rem",
                                  width: "fit-content",
                                  display: "inline-block",
                                  transform: "translateY(-1px)",
                                }}
                              />
                              {thread.date
                                ? localizeDate(thread.date)
                                : defaultDate}
                            </div>
                            <div
                              style={{
                                textAlign: "left",
                                textOverflow: "ellipsis",
                                overflow: "hidden",
                              }}
                            >
                              {thread.title.length > 40
                                ? thread.title.slice(0, 40) + "..."
                                : thread.title}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  ))}
              </div>
              <div
                id="bottom-half"
                className="bottom-half"
                style={{
                  padding: "1rem",
                  position: "fixed",
                  bottom: "0",
                  left: "0",
                }}
              >
                {dialogShow && (
                  <p style={{ textAlign: "center" }}>
                    This feature is not available for your plan
                  </p>
                )}
                <button
                  onMouseEnter={() => {
                    plan === "Free plan" && setDialogShow(true);
                  }}
                  onMouseLeave={() => {
                    setDialogShow(false);
                  }}
                  style={{
                    display: "flex",
                    justifyItems: "center",
                    alignItems: "center",
                    cursor: plan === "Free plan" ? "not-allowed" : "pointer",
                  }}
                  onClick={() => {
                    plan !== "Free plan" && setShow(true);
                  }}
                >
                  <div
                    style={{
                      width: "25px",
                      height: "25px",
                      padding: "0",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <i
                      style={{
                        fontSize: "1.5rem",
                      }}
                      className="codicon codicon-globe"
                    ></i>
                  </div>
                  <div>
                    <p>Manage Knowledge Base</p>
                  </div>
                </button>
                {plan === "Teams plan" && (
                  <button
                    style={{
                      display: "flex",
                      justifyItems: "center",
                      alignItems: "center",
                    }}
                    onClick={() => {
                      setTeamShow(true);
                    }}
                  >
                    <div
                      style={{
                        width: "25px",
                        height: "25px",
                        padding: "0",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <i
                        style={{
                          fontSize: "1.5rem",
                        }}
                        className="codicon codicon-organization"
                      ></i>
                    </div>
                    <div>
                      <p>Team Details</p>
                    </div>
                  </button>
                )}
                <div
                  className="chatBox"
                  onClick={() => {
                    tsvscode.postMessage({
                      type: "open_chat",
                      value: "Open Chat",
                    });
                  }}
                >
                  <div style={{ width: "fit-content" }}>
                    <i
                      title="CodeMate Chat"
                      style={{
                        fontSize: "2rem",
                      }}
                      className="codicon codicon-comment-discussion"
                    ></i>
                  </div>
                  <div
                    style={{
                      textAlign: "center",
                      flexGrow: 1,
                    }}
                  >
                    <p
                      className="head"
                      style={{
                        fontWeight: "bold",
                        marginBottom: ".5rem",
                      }}
                    >
                      CodeMate Chat
                    </p>
                    <p>Your personal AI assistant!</p>
                  </div>
                </div>

                <button
                  onClick={() =>
                    tsvscode.postMessage({ type: "open_dashboard" })
                  }
                  className="plan-box"
                >
                  Plan Type: {plan}
                </button>
                {/* {feedback && <Feedback setShow={setFeedback} />} */}
              </div>
            </div>
          ) : show ? (
            <WebContent setShow={setShow} plan={plan} />
          ) : (
            <TeamContent setTeamShow={setTeamShow} />
          )}
        </div>
      )}

      {!accessToken && (
        <div
          className="box"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "start",
            alignItems: "center",
            padding: "1rem",
          }}
        >
          <img
            src="https://drive.codemate.ai/cmdark.png"
            alt="logo"
            style={{ marginBottom: ".5rem" }}
          />
          <button
            onClick={() => {
              tsvscode.postMessage({
                type: "auth",
                value: "This is value",
              });
            }}
          >
            Sign in
          </button>
        </div>
      )}
    </>
  );
};

export default Sidebar;
