import React, { useEffect, useState } from "react";
import { FaFileCode } from "react-icons/fa";
import { VscSync, VscSyncIgnored } from "react-icons/vsc";

const ProjectPanel = () => {
  const [project, setFiles] = useState({});
  const [syncStatus, setSyncStatus] = useState(false);

  const handleMessage = (event) => {
    const message = event.data;
    switch (message.type) {
      case "content":
        // console.log(message.value);
        setFiles(message.value[0]);
        setSyncStatus(message.value[0].sync ?? false);
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    tsvscode.postMessage({ type: "get_content" });

    window.addEventListener("message", handleMessage);

    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1
        style={{
          fontSize: "20px",
          fontWeight: "bold",
        }}
      >
        Project Panel
      </h1>
      <div
        style={{
          marginTop: "20px",
        }}
      >
        {!project ? (
          <div
            style={{
              fontSize: "14px",
            }}
          >
            No files found in local cache
            <br />
            <br />
            To see the list of files added to Knowledge Base, please add the files again. <br />
            <ul style={{ marginTop: "1rem" }}>
              <li style={{ marginBottom: ".5rem", paddingLeft: ".5rem" }}>
                Open the project in <code>VS Code</code>
              </li>
              <li style={{ marginBottom: ".5rem", paddingLeft: ".5rem" }}>
                Add the project to <code>Knowledge Base</code>
              </li>
              <li style={{ marginBottom: ".5rem", paddingLeft: ".5rem" }}>
                Click on the list icon in the <code>View Knowledge Base</code>{" "}
                section to view the added files
              </li>
            </ul>
          </div>
        ) : (
          <div>
            <h3 style={{ marginBottom: "1rem", display: "flex", gap: 4, alignItems: "center" }}>
              Project Name:
              <span style={{ color: "var(--vscode-textLink-foreground)" }}>
                {project.name}
              </span>
              <span style={{ marginLeft: ".5rem" }}>
                <button
                  style={{
                    width: "fit-content",
                    display: "flex",
                    alignItems: "center",
                    padding: "0.5rem",
                    borderRadius: "50%",
                  }}
                    onClick={() => {
                      tsvscode.postMessage({ type: "toggle_sync", value: project.name });
                      setSyncStatus(!syncStatus);
                    }}
                >
                  {syncStatus ?
                    <VscSyncIgnored
                      title="Stop Auto Syncing for this project"
                      style={{
                        color: "var(--vscode-editor-foreground)",
                        fontSize: "1.5rem",
                      }}
                    /> : <VscSync
                      title="Resume Auto Syncing for this project"
                      style={{
                        color: "var(--vscode-editor-foreground)",
                        fontSize: "1.5rem",
                      }}
                    />}
                </button>
              </span>
            </h3>
            {project.files &&
              project.files.map((file, idx) => (
                <div
                  style={{
                    display: "flex",
                    gap: 2,
                    fontSize: "14px",
                    marginBottom: ".5rem",
                  }}
                  key={idx}
                >
                  <FaFileCode
                    style={{
                      marginRight: "5px",
                      verticalAlign: "middle",
                      color: "var(--vscode-icon-foreground)",
                      fontSize: "1.5rem",
                    }}
                  />
                  {file.split(project.name).slice(-1)[0]}
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectPanel;
