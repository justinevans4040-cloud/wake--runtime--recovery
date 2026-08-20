import React from "react";
import Accordion from "../../components/Accordion";
import URLPanel from "../URLPanel/URLPanel";
import { db } from "../../../src/config/Firebase";
import mixpanel from "mixpanel-browser";

const WebContent = ({ setShow, plan }) => {
  const [disabled, setDisabled] = React.useState(false);
  const [githubUrl, setGithubUrl] = React.useState("");
  const [branch, setbranch] = React.useState("master");
  const [branches, setBranches] = React.useState(null);
  const [gitToken, setGitToken] = React.useState("");
  const [connectShow, setConnectShow] = React.useState(true);
  const [repos, setRepos] = React.useState([]);
  const [screenName, setScreenName] = React.useState("Loading...");
  const [projects, setProjects] = React.useState(null);
  const [projectMetadata, setProjectMetadata] = React.useState(null);
  const [synced, setSynced] = React.useState(false);
  const [index, setIdx] = React.useState(null);
  const [email, setEmail] = React.useState("");

  mixpanel.init("a4aba04d500c3aa049d015ddf9a9772e", {
    track_pageview: true,
    persistence: "localStorage",
  });

  const handleChangeRepo = (e) => {
    const data = JSON.parse(e.target.value);
    setGithubUrl(data.url);
    setbranch(data.branch);
  };

  const loadgithub = async (e) => {
    e.preventDefault();
    // console.log(githubUrl, branch, gitToken);

    tsvscode.postMessage({
      type: "github_url",
      value: githubUrl,
      branch: branch,
      token: gitToken,
    });
  };

  async function getTeamProjects(ans, userEmail) {
    const teamId = ans.team;
    const teamDoc = db.collection("teams").doc(teamId);
    const teamSnap = await teamDoc.get();

    const membersProjects = [];
    if (!teamSnap.data().members || teamSnap.data().members.length === 0) {
      return;
    }

    const members = [...teamSnap.data().members, { email: teamSnap.data().owner }];
    for (let i = 0; i < members.length; i++) {
      const member = members[i];
      if (member.email === userEmail) {
        continue;
      }
      const memberDoc = db.collection("user").doc(member.email);
      const memberSnap = await memberDoc.get();
      if (memberSnap.data().plan === "teams") {
        if (memberSnap.data().projects) {
          membersProjects.push(
            ...memberSnap.data().projects.map((p) => `${p} :(${member.email})`)
          );
        }
        if (memberSnap.data().websites) {
          membersProjects.push(
            ...memberSnap.data().websites.map((p) => `${p} :(${member.email})`)
          );
        }
      }
    }
    setProjects((prev) => [...prev, ...membersProjects]);
  }

  async function handleRemove(project) {
    console.log(project, accessToken);
    try {
      // const response = await fetch("https://api.dev.codemate.ai/deleteproject", {
      const response = await fetch("https://focus.os.deepnight.tech/kb/delete/single", {
        method: "POST",
        body: JSON.stringify({
          email: accessToken,
          project: project,
          product: "vscode"
        }),
        headers: {
          "Content-Type": "application/json",
        }
      });

      if (!response.ok) {
        tsvscode.postMessage({ type: "onError", value: "Error removing project, please try again" });
        return;
      }

      const data = await response.json();
      console.log(data);

      tsvscode.postMessage({ type: "onInfo", value: data.message });

      setProjects((prev) => prev.filter((p) => p !== project));

      mixpanel.track("VSCode: Project Removed", {
        user: email,
        project: project,
      });

      tsvscode.postMessage({ type: "remove_project", value: project }); 
    } catch (err) {
      console.log("remove project error:", err);
    }
  }

  const handleMessage = async (event) => {
    const message = event.data;
    switch (message.type) {
      case "github_token":
        // console.log(message);
        message.value !== "" && setGitToken(message.value);
        message.name !== "" && setScreenName(message.name);
        if (message.value !== "" && message.name !== "") {
          setConnectShow(false);
        }
        tsvscode.postMessage({ type: "get_repos" });
        break;

      case "repos":
        setRepos(message.value);
        break;

      case "email":
        const userDoc = db.collection("user").doc(message.value);
        setEmail(message.value);
        mixpanel.identify(message.value);
        const doc = await userDoc.get();
        var projects = [];
        if (doc.exists) {
          if (doc.data().projects) {
            projects.push(...doc.data().projects);
          }
          if (doc.data().websites) {
            projects.push(...doc.data().websites);
          }
        }

        setProjects(projects);
        if (doc.data().plan === "teams") {
          await getTeamProjects(doc.data(), message.value);
        }
        break;

      case "projects":
        setProjectMetadata(message.value);
        break;

      case "btn-status":
        setDisabled(false);
        break;

      case "synced":
        setSynced(false);
        setIdx(null);
        break;
      
      case "confirm_delete_project":
        handleRemove(message.value);
        break;
    }
  };

  React.useEffect(() => {
    tsvscode.postMessage({ type: "check_token" });
    tsvscode.postMessage({ type: "get_projects" });

    window.addEventListener("message", handleMessage);

    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, [gitToken]);

  const fetchBranches = async () => {
    try {
      const username = githubUrl.split("/")[3];
      const repo = githubUrl.split("/")[4];
      const url = `https://api.github.com/repos/${username}/${repo}/branches?per_page=100`;
      const response = await fetch(url, {
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
          Authorization: `Bearer ${gitToken}`,
        },
      });
      const data = await response.json();
      setBranches(data.map((branch) => branch.name));
      setbranch(data[0].name);
    } catch (err) {
      tsvscode.postMessage({
        type: "onError",
        value: "Please check your GitHub credentials and try again. If you haven't connected to GitHub yet, click the 'Connect to GitHub' button."
      });
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        flexGrow: 1,
        padding: ".5rem",
      }}
    >
      <div
        style={{
          flexGrow: 1,
          overflow: "scroll",
          height: "6rem",
        }}
      >
        <div
          style={{
            marginBottom: "1rem",
            cursor: "pointer",
            width: "fit-content",
          }}
        >
          <i
            className="codicon codicon-chevron-left"
            onClick={() => {
              setShow(false);
            }}
          ></i>
        </div>
        <button
          style={{
            padding: "1rem .7rem",
            marginBottom: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
          onClick={() => {
            tsvscode.postMessage({
              type: "add-kb",
            });
          }}
        >
          <i className="codicon codicon-add" style={{ fontSize: "1.5rem" }}></i>
          <p style={{ flexGrow: 1 }}>Import Current Codebase</p>
        </button>
        <Accordion
          icon="link"
          title="Import Web URL"
          component={<URLPanel />}
        />
        <Accordion
          icon="github-inverted"
          title="Import Github Repository"
          component={<div
            style={{
              display: "flex",
              justifyItems: "center",
              alignItems: "center",
              flexDirection: "column",
              padding: "1rem",
            }}
          >
            {connectShow ? (
              <button
                style={{
                  display: "flex",
                  justifyItems: "center",
                  alignItems: "center",
                }}
                onClick={() => {
                  tsvscode.postMessage({
                    type: "auth",
                  });

                  mixpanel.track("VSCode: GitHub Account Connected", {
                    user: email,
                  });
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
                    className="codicon codicon-github-inverted"
                  ></i>
                </div>
                <div>
                  <p>Connect Github</p>
                </div>
              </button>
            ) : (
              <div>
                <p style={{ margin: "0.5rem 0", display: "flex", alignItems: "center", gap: 4 }}>
                  <i
                    className="codicon codicon-github-inverted"
                    style={{ fontSize: "1.5rem", color: "var(--vscode-icon-foreground)" }}
                  />
                  <span style={{ fontWeight: 700 }}>{screenName}</span>
                </p>
                <select className="selectOption" onChange={handleChangeRepo}>
                  <option value="">Select Repo</option>
                  {repos.map((repo, idx) => (
                    <option
                      key={idx}
                      value={`{"url": "${repo.url}", "branch": "${repo.branch}"}`}
                    >
                      {repo.name}
                    </option>
                  ))}
                </select>
                {!["pro", "Pro plan", "pro_trial"].includes(plan) ? (
                  <p style={{ fontSize: ".7rem", marginTop: ".5rem" }}>
                    <span style={{ color: "rgb(255,0,0)" }}>*</span> Private
                    repositories are only available to Pro users
                  </p>
                ) : null}
              </div>
            )}
            <div
              style={{
                display: "flex",
                gap: 4,
                alignItems: "center",
                marginTop: "0.7rem",
              }}
            >
              <input
                type="text"
                placeholder="Enter GitHub Repo URL"
                style={{
                  padding: "0.5rem",
                  borderRadius: "5px",
                  border: "1px solid var(--vscode-button-background)",
                  flexGrow: 1,
                }}
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
              />
              {/* <button
                style={{
                  width: "fit-content",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  padding: "5px"
                }}
                onClick={fetchBranches}
              >
                <i
                  title="Fetch Branches"
                  className="codicon codicon-cloud-download"
                  style={{
                    fontSize: "1.5rem",
                  }}
                />
              </button> */}
            </div>
            {branches && (
              <select
                className="selectOption"
                value={branch}
                onChange={(e) => setbranch(e.target.value)}
              >
                {branches.map((branch, idx) => (
                  <option key={idx} value={branch}>
                    {branch}
                  </option>
                ))}
              </select>
            )}
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                gap: "5px",
              }}
            >
              <button
                onClick={(e) => {
                  if (branches) {
                    loadgithub(e);
                    setDisabled(true);
                  } else {
                    fetchBranches();
                  }
                  mixpanel.track("VSCode: GitHub Repo Added to KB", {
                    user: email,
                  });
                }}
                style={{
                  padding: "10px",
                  borderRadius: "5px",
                  cursor: disabled ? "not-allowed" : "pointer",
                  opacity: disabled ? 0.5 : 1,
                }}
                disabled={branches ? disabled : githubUrl === "" && true}
              >
                { branches ? "Load Repo" : "Fetch branches" }
              </button>
            </div>
          </div>}
        />
        <div className="breaker"></div>
        <Accordion
          icon="file"
          title="View Knowledge Base"
          component={
            <div
              style={{
                wordBreak: "break-word",
                padding: ".5rem",
              }}
            >
              {projects ? (
                projects.length > 0 ? (
                  <ul className="custom-bullet">
                    {projects.map((project, idx) => (
                      <li key={idx} style={{}}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <i
                            className="codicon codicon-circle"
                            style={{
                              fontSize: "1rem",
                              marginRight: ".5rem",
                            }}
                          />
                          <div style={{ wordBreak: "break-all" }}>
                            <code>{project}</code>
                            {projectMetadata &&
                              projectMetadata.filter((proj) => proj.name === project).length > 0 &&
                              projectMetadata.filter((proj) => proj.name === project)[0] &&
                              projectMetadata.filter((proj) => proj.name === project)[0].date ? (
                              <div
                                style={{
                                  marginTop: ".2rem",
                                  fontSize: "11px",
                                  color:
                                    "var(--vscode-input-placeholderForeground)",
                                }}
                              >
                                Last Synced at{" "}
                                {new Date(
                                  projectMetadata.filter(
                                    (proj) => proj.name === project
                                  )[0].date
                                ).toLocaleString()}
                              </div>
                            ) : null}
                          </div>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "5px",
                              width: "fit-content",
                            }}
                          >
                            {project.split(":(").length > 1 ? null : (
                              <button
                                style={{
                                  backgroundColor: "var(--vscode-button-background)",
                                  borderRadius: "50%",
                                  padding: "5px",
                                  color: "var(--vscode-button-foreground)",
                                  width: "fit-content",
                                  display: "flex",
                                  alignItems: "center",
                                }}
                                onClick={() => {
                                  setSynced(true);
                                  setIdx(idx);
                                  tsvscode.postMessage({
                                    type: "sync-project",
                                    value: project,
                                  });
                                }}
                              >
                                {synced && index === idx ? (
                                  <span className="animate-spin"></span>
                                ) : (
                                  <i
                                    title="Sync Project"
                                    className="codicon codicon-sync"
                                    style={{
                                      fontSize: "1rem",
                                    }}
                                  />
                                )}
                              </button>)}
                            {project.startsWith("https") ||
                              project.split(":(").length > 1 ? null : (
                              <button
                                style={{
                                  backgroundColor:
                                    "var(--vscode-button-background)",
                                  borderRadius: "50%",
                                  padding: "5px",
                                  color: "var(--vscode-button-foreground)",
                                  width: "fit-content",
                                  display: "flex",
                                  alignItems: "center",
                                }}
                                onClick={() => {
                                  tsvscode.postMessage({
                                    type: "open-project",
                                    value: project,
                                  });
                                }}
                              >
                                <i
                                  title="View Added Files"
                                  className="codicon codicon-checklist"
                                  style={{
                                    fontSize: "1rem",
                                  }}
                                ></i>
                              </button>
                            )}
                            {project.split(":(").length > 1 ? null : (
                              <button
                                style={{
                                  backgroundColor: "var(--vscode-button-background)",
                                  borderRadius: "50%",
                                  padding: "5px",
                                  color: "var(--vscode-button-foreground)",
                                  width: "fit-content",
                                  display: "flex",
                                  alignItems: "center",
                                }}
                                onClick={() => {
                                  tsvscode.postMessage({
                                    type: "delete_project",
                                    value: project,
                                  });
                                }}
                              >
                                <i
                                  title="Remove Project"
                                  className="codicon codicon-trash"
                                  style={{
                                    fontSize: "1rem",
                                  }}
                                ></i>
                              </button>
                            )}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p style={{ padding: "0.5rem", textAlign: "center" }}>
                    No Content added in Knowledge Base yet.
                  </p>
                )
              ) : (
                <p style={{ padding: "0.5rem", textAlign: "center" }}>
                  Loading...
                </p>
              )}
            </div>
          }
        />
      </div>
      <div>
        <button
          className="delete-btn"
          onClick={() => {
            tsvscode.postMessage({
              type: "clear-kb",
            });
          }}
        >
          Reset Knowledge Base
        </button>
      </div>
    </div>
  );
};

export default WebContent;
