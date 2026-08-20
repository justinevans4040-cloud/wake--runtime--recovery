import React, { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import rehypeRaw from 'rehype-raw';
import mixpanel from "mixpanel-browser";

const ActionPanel = () => {
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(fileName);
  const [panelName, setPanelName] = useState("Action Panel");
  const [generating, setGenerating] = useState(false);
  let signal = new AbortController();

  mixpanel.init("a4aba04d500c3aa049d015ddf9a9772e", {
    track_pageview: true,
    persistence: "localStorage",
  });

  const handleInsertCode = (code) => {
    tsvscode.postMessage({
      type: "insertCode",
      code: code,
    });
  };

  const handleMessage = async (event) => {
    const message = event.data;
    switch (message.type) {
      case "stop_generating": {
        setGenerating(false);
        signal.abort();
        signal = new AbortController();
        break;
      }
        
      case "creds": {
        const email = message.email;
        mixpanel.identify(message.email);
        const prefix = message.prefix;
        const code = message.code;
        setFile(message.file);
        setPanelName(message.action);
        setGenerating(true);

        try {
          const response = await fetch(`https://api.dev.codemate.ai/endpoint?action=${message.action}`, {
            // const response = await fetch(`http://localhost:8000/endpoint?action=${message.action}`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email,
              pre: prefix,
              code: code,
              product: "vscode"
            }),
            signal: signal.signal,
          });

          if (!response.ok) {
            const data = await response.json();
            console.log("response failed:", data);

            // setMessage("Error fetching data");
            // tsvscode.postMessage({
            //   type: "onError",
            //   error: "Error fetching data, please try again!"
            // });
            return;
          }

          const decoder = new TextDecoderStream();
          const reader = response.body.pipeThrough(decoder).getReader();

          let msg = "";

          while (true) {
            const { done, value } = await reader.read();
            if (done) {
              setGenerating(false);
              break;
            }
            setMessage(msg += value);
          }

          tsvscode.postMessage({
            type: "result"
          });

          mixpanel.track("VSCode: Action:" + message.action, {
            user: email,
          });
        } catch (error) {
          if (error.name === "AbortError") {
            console.log("Fetch aborted");
            return;
          }

          console.log("error:", error);
          setMessage("Error fetching data");
          tsvscode.postMessage({
            type: "onError",
            error: "Error fetching data, please try again!"
          });
        }

        break;
      }
    }
  };

  const handleStop = () => {
    tsvscode.postMessage({ type: "stop" });

    tsvscode.postMessage({
      type: "onError",
      error: "Generation stopped by user"
    });
  };


  useEffect(() => {
    tsvscode.postMessage({ type: "init" });

    window.addEventListener("message", handleMessage);

    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, []);

  return (
    <div
      style={{
        padding: "2rem",
        overflowX: "clip",
        overflowY: "auto",
        height: "100%",
        position: "relative",
      }}
    >
      <h1
        style={{
          fontSize: "20px",
          fontWeight: "bold",
          textAlign: "center",
          backgroundColor: "var(--vscode-sideBar-background)",
          borderRadius: "5px",
          margin: 0,
          padding: "1rem",
        }}
      >
        {panelName.charAt(0).toUpperCase() + panelName.slice(1)} Panel
      </h1>
      <p
        style={{
          textAlign: "center",
          fontSize: "14px",
          marginTop: "20px",
          padding: ".5rem",
          margin: ".5rem 0",
          backgroundColor: "var(--vscode-sideBar-background)",
        }}
      >
        {panelName === "debug" ? "Debugging" : panelName === "review" ? "Reviewing" : "Optimizing"} Code for{" "}
        <span
          style={{
            fontSize: "14px",
            fontWeight: "bold",
            color: "var(--vscode-textLink-foreground)",
          }}
        >
          {file}
        </span>
      </p>
      <div
        style={{
          marginTop: "20px",
        }}
      >
        {message === "" ?
          <div
            style={{
              fontSize: "14px",
              textAlign: "center",
              display: "flex",
              alignItems: "center",
              gap: 4,
              justifyContent: "center",
            }}
          >
            <span className="spinner"></span>
            <span style={{ fontWeight: "bold", fontSize: "12px" }}>Loading...</span>
          </div>
          : message.split("```").map((part, index) => {
            if (index % 2 === 0) {
              const modifedPart = part.replace(/<\|ISF\|>/g, `<i title="Sufficient information not found, for better context aware responses, please add the project to your KB and try using CodeMate Chat" style="display: inline-block; font-size: 16px; font-weight: bold; color: var(--vscode-editorLightBulb-foreground); transform: translateY(2px);" class="codicon codicon-info"></i>`);
              return (
                <ReactMarkdown
                  key={index}
                  rehypePlugins={[rehypeRaw]}
                  children={modifedPart}
                  className='md-code'
                />
              );
            } else {
              return (
                <div>
                  <SyntaxHighlighter
                    className="md-code-block"
                    key={index}
                    language={part.split("\n")[0].trim()}
                    style={atomDark}
                    children={part.split("\n").slice(1).join("\n").trim()}
                    customStyle={{
                      margin: 0,
                      backgroundColor: "var(--vscode-sideBar-background)",
                    }}
                    showLineNumbers={true}
                    wrapLines={true}
                  />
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
                    {panelName === "optimize" && <button
                      className="chat-code"
                      onClick={() => {
                        tsvscode.postMessage({
                          type: "showDiff",
                          code: part.split("\n").slice(1).join("\n").trim(),
                          lang: part.split("\n")[0].trim(),
                        });
                      }}
                    >
                      <i
                        className="codicon codicon-diff"
                        style={{
                          fontSize: "1.2rem",
                        }}
                        title="View Diff"
                      ></i>
                    </button>}
                    <button
                      className="chat-code"
                      onClick={() => {
                        handleInsertCode(part.split("\n").slice(1).join("\n").trim());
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
                        navigator.clipboard.writeText(part.split("\n").slice(1).join("\n").trim());
                        tsvscode.postMessage({
                          type: "showInfo",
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
                          type: "createFile",
                          code: part.split("\n").slice(1).join("\n").trim(),
                          lang: part.split("\n")[0].trim(),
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
            }
          })}
      </div>
      {generating && (
        <div
          style={{
            position: "absolute",
            bottom: "5",
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "1rem 0",
          }}
        >
          <button
            onClick={() => handleStop()}
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "fit-content",
              borderRadius: "20px",
              padding: "0.5rem 0.7rem",
              boxShadow: "0 0 10px 5px var(--vscode-widget-shadow)"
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
  );
};

export default ActionPanel;