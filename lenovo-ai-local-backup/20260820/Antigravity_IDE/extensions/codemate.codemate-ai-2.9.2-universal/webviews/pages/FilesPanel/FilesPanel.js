import React, { useState, useEffect } from "react";
import { db } from "../../../src/config/Firebase";
import {
  FaCheckSquare,
  FaChevronRight,
  FaFileCode,
  FaFolder,
  FaFolderOpen,
  FaMinusSquare,
  FaSquare,
} from "react-icons/fa";
import TreeView, { flattenTree } from "react-accessible-treeview";
import cx from "classnames";
import mixpanel from "mixpanel-browser";

const data = flattenTree({
  name: "root",
  children: workspaceFolders.map((folder) => {
    return {
      name: folder.name.startsWith("/")
        ? folder.name.split("/").slice(-1)[0]
        : folder.name.split("\\").slice(-1)[0],
      children: [...folder.children],
    };
  }),
});

const FilesPanel = () => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [selectedProjects, setSelectedProjects] = useState([]);
  const [email, setEmail] = useState("");

  mixpanel.init("a4aba04d500c3aa049d015ddf9a9772e", {
    track_pageview: true,
    persistence: "localStorage",
  });

  const checkProjects = async () => {
    // console.log(email);
    const userDoc = db.collection("user").doc(email);
    const user = (await userDoc.get()).data();

    if (
      user.plan_id === "codemate_free-tier" ||
      (!user.plan_id && user.plan === "Free plan")
    ) {
      tsvscode.postMessage({
        type: "free_error",
      });
      return;
    }

    const limits = {
      premium: 5,
      pro: 10,
    };

    const userPlan = user.plan_id
      ? user.plan_id
      : user.plan === "Premium plan"
      ? "premium"
      : "pro";

    const limit = limits[userPlan];

    const projects = [...new Set(selectedProjects)];
    
    if (!user.projects) {
      await userDoc.update({
        projects: [...projects],
      });
    } else if (user.projects.length < limit) {
      const finalFiles = selectedFiles.filter(file => file !== undefined);
      const saveState = projects.map((project) => {
        return {
          name: project,
          // path: workspaceFolders.find((folder) => folder.name.includes(project)),
          files: finalFiles.filter((file) => file.includes(project)),
        };
      });

      // console.log(saveState);
      
      tsvscode.postMessage({
        type: "add_files",
        value: finalFiles,
      });

      tsvscode.postMessage({
        type: "save_state",
        value: saveState,
      });

      mixpanel.track("VSCode: Folder Added to KB", {
        user: email,
      });
    } else {
      tsvscode.postMessage({
        type: "project_limit",
        plan: userPlan,
      });
      return;
    }
  };

  useEffect(() => {
    const handleMessage = (event) => {
      const message = event.data;
      switch (message.type) {
        case "user_email": {
          setEmail(message.value);
          mixpanel.identify(message.value);
          // console.log(message.value);
          break;
        }
      }
    };

    tsvscode.postMessage({ type: "get_email" });
    window.addEventListener("message", handleMessage);

    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, []);

  function findParentRecursive(id, action) {
    const element = data.find((item) => item.id === id);

    if (!element || element.parent === 0) {
      if (action === "add") {
        setSelectedProjects((prevState) => [...prevState, element.name]);
      } else if (action === "remove") {
        setSelectedProjects((prevState) => {
          let index = prevState.indexOf(element.name);
          if (index > -1) {
            prevState.splice(index, 1);
          }
          return [...prevState];
        });
      }
      return;
    }

    return findParentRecursive(element.parent, action);
  }

  return (
    <div className="root-container">
      <h2>Add To Knowledge Base</h2>
      {workspaceFolders.length === 0 && (
        <p style={{ textAlign: "center", margintTop: "1rem" }}>
          No files found
        </p>
      )}
      <div className="ide">
        <TreeView
          data={data}
          aria-label="Checkbox tree"
          multiSelect
          onSelect={(el) => {
            if (el.isBranch) {
              if (el.isSelected) {
                setSelectedFiles((prevState) => [
                  ...prevState,
                  ...el.element.children.map((child) => child.name),
                ]);

                findParentRecursive(el.element.id, "add");
              } else {
                setSelectedFiles((prevState) =>
                  prevState.filter(
                    (file) =>
                      !el.element.children
                        .map((child) => child.name)
                        .includes(file)
                  )
                );

                findParentRecursive(el.element.id, "remove");
              }
            } else {
              if (el.isSelected) {
                setSelectedFiles((prevState) => [
                  ...prevState,
                  el.element.name,
                ]);

                findParentRecursive(el.element.id, "add");
              } else {
                setSelectedFiles((prevState) =>
                  prevState.filter((file) => file !== el.element.name)
                );

                findParentRecursive(el.element.id, "remove");
              }
            }
          }}
          propagateSelect
          propagateSelectUpwards
          togglableSelect
          nodeRenderer={({
            element,
            isBranch,
            isExpanded,
            isSelected,
            isHalfSelected,
            level,
            getNodeProps,
            handleSelect,
            handleExpand,
          }) => (
            <div
              {...getNodeProps({ onClick: handleExpand })}
              style={{
                paddingLeft: 20 * (level - 1),
                display: "flex",
                alignItems: "center",
                paddingBottom: "0.5rem",
              }}
            >
              {isBranch && <ArrowIcon isOpen={isExpanded} />}
              <CheckBoxIcon
                className="checkbox-icon"
                onClick={(e) => {
                  handleSelect(e);
                  e.stopPropagation();
                }}
                variant={isHalfSelected ? "some" : isSelected ? "all" : "none"}
              />
              <span
                className="name"
                style={{
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {isBranch ? <FolderIcon isOpen={isExpanded} /> : <FileIcon />}
                {element.name.split("/").slice(-1)[0]}
              </span>
            </div>
          )}
        />

        <button
          className="bottom-btn"
          onClick={() => {
            checkProjects();
          }}
          style={{
            marginTop: "1rem",
          }}
        >
          Add Files to Knowledge Base
        </button>
      </div>
      {/* {selectedFiles.map((file) => file !== "").length > 0 && (
        <div style={{ margin: "1rem 0" }}>
          Selected files:
          <ul>
            {selectedFiles.map((file) => (
              <li>{file}</li>
            ))}
          </ul>
        </div>
      )} */}
      {/* {selectedProjects.length > 0 && (
        <div style={{ margin: "1rem 0" }}>
          Selected projects:
          <ul>
            {selectedProjects.map((project) => (
              <li>{project}</li>
            ))}
          </ul>
        </div>
      )} */}
    </div>
  );
};

const FolderIcon = ({ isOpen }) =>
  isOpen ? (
    <FaFolderOpen
      style={{
        marginRight: "5px",
        verticalAlign: "middle",
        fontSize: "1.2rem",
        color: "var(--vscode-textLink-foreground)",
      }}
    />
  ) : (
    <FaFolder
      style={{
        marginRight: "5px",
        verticalAlign: "middle",
        fontSize: "1.2rem",
        color: "var(--vscode-textLink-foreground)",
      }}
    />
  );

const FileIcon = () => {
  return (
    <FaFileCode
      style={{
        marginRight: "5px",
        verticalAlign: "middle",
        color: "var(--vscode-button-background)",
        fontSize: "1.2rem",
      }}
    />
  );
};

const ArrowIcon = ({ isOpen, className }) => {
  const baseClass = "arrow";
  const classes = cx(
    baseClass,
    { [`${baseClass}--closed`]: !isOpen },
    { [`${baseClass}--open`]: isOpen },
    className
  );
  return (
    <div
      style={{
        verticalAlign: "middle",
        color: "var(--vscode-icon-foreground)",
      }}
      className={classes}
    >
      <FaChevronRight />
    </div>
  );
};

const CheckBoxIcon = ({ variant, ...rest }) => {
  switch (variant) {
    case "all":
      return <FaCheckSquare color="var(--vscode-icon-foreground)" {...rest} />;
    case "none":
      return <FaSquare color="var(--vscode-icon-foreground)" {...rest} />;
    case "some":
      return <FaMinusSquare color="var(--vscode-icon-foreground)" {...rest} />;
    default:
      return null;
  }
};

export default FilesPanel;
