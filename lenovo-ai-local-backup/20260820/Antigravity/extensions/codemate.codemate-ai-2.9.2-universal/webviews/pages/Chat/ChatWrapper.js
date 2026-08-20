import React, { useState, useEffect, useLayoutEffect } from "react";
import ThreadsView from "./ThreadsView";
import ChatBox from "./ChatBox";
import mixpanel from "mixpanel-browser";
import AssistantBox from "./AssistantBox";
import Notification from "../../components/Notification";

const ChatWrapper = () => {
  const [tabs, setTabs] = useState(0);
  const [email, setEmail] = useState("");
  const [threads, setThreads] = useState([]);
  const [threadId, setThreadId] = useState("");
  const [currProject, setCurrProject] = useState("");
  const [showThreads, setShowThreads] = useState(false);
  const [threadMessages, setThreadMessages] = useState([]);
  const [notifShow, setNotifShow] = useState(false);

  mixpanel.init("a4aba04d500c3aa049d015ddf9a9772e", {
    track_pageview: true,
    persistence: "localStorage",
  });

  async function getThreadId() {
    const response = await fetch(`https://bot.codemate.ai/uuid`);
    const data = await response.json();
    setThreadId(data);
    // console.log("uuid:", data);
    mixpanel.track("VSCode: New Thread Created", {
      user: email,
    });
  }

  async function getAllThreads(email) {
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
    setThreads(data);
  }

  async function getThreadMessages(id) {
    const response = await fetch(`https://bot.codemate.ai/chats/get`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        chat_id: id,
      }),
    });
    const data = await response.json();
    // console.log(data);
    setThreadMessages(data);
    setShowThreads(false);
    setTabs(0);

    mixpanel.track("VSCode: Thread Opened", {
      user: email,
    });
  }

  async function getThreadMessagesWithEmail(id, email) {
    const response = await fetch(`https://bot.codemate.ai/chats/get`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        chat_id: id,
      })
    });
    const data = await response.json();
    // console.log(data);
    setThreadMessages(data);
    setShowThreads(false);
  }

  const handleNewThread = async () => {
    await getThreadId();
    setThreadMessages([]);
  };

  const handleMessage = async (event) => {
    const message = event.data;
    switch (message.type) {
      case "userEmail": {
        setEmail(message.value);
        mixpanel.identify(message.value);
        setCurrProject(message.currProject);

        if (["codemate_free-tier", "Free plan", "Premium plan"].includes(message.plan) && !message.redeemed) {
          setNotifShow(true);
        }

        if (openedThread) {
          setThreadId(openedThread);
          getThreadMessagesWithEmail(openedThread, message.value);
          setTabs(0);
        }

        break;
      }
    }
  };

  useEffect(() => {
    tsvscode.postMessage({ type: "getemail" });

    window.addEventListener("message", handleMessage);

    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, []);

  useLayoutEffect(() => {
    if (!openedThread) {
      getThreadId();
    }
  }, []);

  return (
    <div className="container">
      {/* header */}
      {/* {notifShow && <Notification
        func={() => tsvscode.postMessage({ type: "upgrade" })}
        handleClose={() => setNotifShow(false)}
      />} */}
      <div
        className="chat-head"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "90%"
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <span
            onClick={(e) => {
              e.preventDefault();
              setThreadMessages([]);
              handleNewThread();
              // setShowSaved(false);
              setShowThreads(false);
              setTabs(0);
            }}
            style={{ cursor: "pointer" }}
          >
            <i
              title="Start New Thread"
              style={{
                fontSize: "1.5rem",
              }}
              className="codicon codicon-add"
            ></i>
          </span>
        </div>
        <h2 style={{ fontWeight: "bold" }}>CodeMate AI</h2>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "9px",
          }}
        >
          {!showThreads ? (
            <span
              onClick={(e) => {
                e.preventDefault();
                getAllThreads(email);
                setShowThreads(!showThreads);
                // setShowSaved(false);
              }}
              style={{ cursor: "pointer" }}
            >
              <i
                title="History"
                style={{
                  fontSize: "1.5rem",
                }}
                className="codicon codicon-history"
              ></i>
            </span>
          ) : (
            <span
              onClick={(e) => {
                e.preventDefault();
                setShowThreads(!showThreads);
                // setShowSaved(false);
              }}
              style={{ cursor: "pointer" }}
            >
              <i
                title="Back to Chat"
                style={{
                  fontSize: "1.5rem",
                }}
                className="codicon codicon-comment"
              ></i>
            </span>
          )}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          position: "relative",
          marginBottom: "1rem",
        }}
      >
        <button
          className="tab-btn"
          onClick={() => {
            setTabs(0);
            setShowThreads(false);
          }}
          style={{
            backgroundColor: tabs === 1 ? "var(--vscode-editor-background)" : "var(--vscode-button-background)",
            borderRadius: "10px 0px 0px 10px"
          }}
        >
          Chat
        </button>
        <button
          className="tab-btn"
          onClick={() => {
            setTabs(1);
            setShowThreads(false);
          }}
          style={{
            backgroundColor: tabs === 0 ? "var(--vscode-editor-background)" : "var(--vscode-button-background)",
            borderRadius: "0px 10px 10px 0px"
          }}
        >
          Assistant
          <span style={{
            padding: "0.1rem .2rem",
            backgroundColor: "var(--vscode-textLink-foreground)",
            color: "var(--vscode-sideBar-background)",
            borderRadius: "5px",
            boxShadow: "1px 1px 10px var(--vscode-textLink-activeForeground)",
            position: "absolute",
            fontSize: "9px",
            top: "-5px",
            zIndex: 999,
            right: "-17px"
          }}>
            Alpha
          </span>
        </button>
      </div>
      {/* body */}
      {showThreads ? (
        <ThreadsView
          email={email}
          threads={threads}
          getThreadMessages={getThreadMessages}
          setThreadId={setThreadId}
          getAllThreads={getAllThreads}
        />
      ) : threadId && tabs === 0 ? (
        <ChatBox
          email={email}
          thread={threadId}
          currProject={currProject}
          history={threadMessages}
        />
      ) : <AssistantBox email={email} />}
    </div>
  );
};

export default ChatWrapper;
