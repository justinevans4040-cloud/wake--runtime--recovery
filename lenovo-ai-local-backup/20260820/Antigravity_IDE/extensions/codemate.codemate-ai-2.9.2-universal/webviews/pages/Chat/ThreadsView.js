import React from "react";
import mixpanel from "mixpanel-browser";

const ThreadsView = ({
  email,
  threads,
  getThreadMessages,
  setThreadId,
  getAllThreads,
}) => {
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

  mixpanel.init("a4aba04d500c3aa049d015ddf9a9772e", {
    track_pageview: true,
    persistence: "localStorage",
  });
  mixpanel.identify(email);

  async function deleteThread(id) {
    const response = await fetch("https://bot.codemate.ai/chats/delete", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        chat_id: id,
      }),
    });

    if (response.ok) {
      const data = await response.json();
      if (data === true) {
        getAllThreads(email);
        tsvscode.postMessage({ type: "showinfo", value: "Thread deleted" });
        mixpanel.track("VSCode: Thread Deleted", {
          user: email,
        });
      }
    }
  }

  return (
    <div style={{ width: "100%" }}>
      <div style={{ padding: "0 1rem" }}>
        {threads.length === 0 && (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            No threads available, please start a new chat
          </div>
        )}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 5,
          }}
        >
          {threads.reverse().map((thread, idx) => (
            <button
              className="thread-btn"
              key={idx}
              style={{
                padding: "1rem",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderRadius: "5px",
                backgroundColor: "var(--vscode-sideBar-background)",
                color: "var(--vscode-sideBar-foreground)",
                maxHeight: "5rem",
                overflow: "hidden",
              }}
              onClick={(e) => {
                e.preventDefault();
                openedThread = undefined;
                setThreadId(thread.id);
                getThreadMessages(thread.id);
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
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
                  {thread.date ? localizeDate(thread.date) : defaultDate}
                </div>
                <div
                  style={{
                    textAlign: "left",
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                  }}
                >
                  {thread.title.length > 60
                    ? thread.title.slice(0, 60) + "..."
                    : thread.title}
                </div>
              </div>
              <div>
                <button
                  className="thread-delete-btn"
                  style={{
                    padding: "0.2rem",
                    borderRadius: "5px",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    deleteThread(thread.id);
                  }}
                >
                  <i
                    className="codicon codicon-trash"
                    style={{
                      fontSize: "1rem",
                      color: "var(--vscode-errorLens-errorForeground)",
                    }}
                  />
                </button>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ThreadsView;
