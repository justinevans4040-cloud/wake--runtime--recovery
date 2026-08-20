import React from "react";
import { useState, useEffect, useRef } from "react";
import InitialMessage from "./InitialMessage";
import CodemateMessage from "./CodemateMessage";
import { db } from "../../../src/config/Firebase";
import Toggle from "react-toggle";
import mixpanel from "mixpanel-browser";

const commands = [
  {
    command: "/debugCode",
    description: "Debug code",
  },
  {
    command: "/codeReview",
    description: "Code review",
  },
  {
    command: "/optimise",
    description: "Optimize code",
  },
  {
    command: "/url",
    description: "Search URL page content",
  },
];

const ChatBox = ({ email, thread, currProject, history }) => {
  const chatContainerRef = useRef(null);
  const [currfile, setCurrfile] = useState("");
  const [inputVal, setInputVal] = useState("");
  const [status, setStatus] = useState(false);
  const [premium, setPremium] = useState(false);
  const [messages, setMessages] = useState([]);
  const [internet, setInternet] = useState(false);
  const [intCount, setIntCount] = useState(0);
  const [openedFile, setOpenedFile] = useState("");
  const [defaultContext, setDefaultContext] = useState(true);
  const [reference, setReference] = useState([]);
  const [projects, setProjects] = useState([]);
  const [teamProjects, setTeamProjects] = useState([]);
  const [dropdown, setDropdown] = useState(false);
  const [filteredCommands, setFilteredCommands] = useState(commands);
  const [projectDropdown, setProjectDropdown] = useState(false);
  const [filteredProjects, setFilteredProjects] = useState([
    ...projects,
    ...teamProjects,
  ]);
  const [referencedFiles, setReferencedFiles] = useState([]);
  const [suggested, setSuggested] = useState([]);
  const [dropdownEnabled, setDropdownEnabled] = useState(false);
  let controller = new AbortController();
  const [free, setFree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [startingLine, setStartingLine] = useState(0);
  const [endingLine, setEndingLine] = useState(0);

  mixpanel.init("a4aba04d500c3aa049d015ddf9a9772e", {
    track_pageview: true,
    persistence: "localStorage",
  });
  mixpanel.identify(email);
  mixpanel.time_event("VSCode: Chat Opened");
  mixpanel.track("VSCode: Chat Opened", {
    user: email,
  });

  async function updateHistory(newMessages) {
    await fetch(`https://bot.codemate.ai/chats/save`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        chat_id: thread,
        messages: newMessages,
      }),
      mode: "no-cors"
    });

    // console.log("saved messages:", newMessages, "to chat_id:", thread);
  }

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
    // console.log("team projects: ", membersProjects);
    setTeamProjects(membersProjects);
  }

  const checkCurrProject = async (email) => {
    const userDoc = db.collection("user").doc(email);
    const docSnap = await userDoc.get();
    if (
      docSnap.data().projects &&
      docSnap.data().projects.includes(currProject)
    ) {
      setReference([currProject]);
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputVal(value);

    const atCount = (value.match(/@/g) || []).length;

    if (value.startsWith("/")) {
      const afterSlash = value.slice(1);
      setDropdown(true);
      if (afterSlash.length > 0) {
        const filteredCommands = commands.filter((item) =>
          item.command.startsWith(`/${afterSlash}`)
        );
        if (filteredCommands.length > 0) {
          setFilteredCommands(filteredCommands);
          setDropdown(true);
        } else {
          setDropdown(false);
          setFilteredCommands(commands);
        }
      } else if (afterSlash.length === 0) {
        setDropdown(true);
        setFilteredCommands(commands);
      }
    } else if (dropdownEnabled && (atCount > 0 && reference.length < 2)) {
      const afterAt = value.slice(value.lastIndexOf("@") + 1);
      setProjectDropdown(true);

      if (afterAt.length > 0) {
        const filteredProjects = [...projects, ...teamProjects].filter((item) =>
          item.includes(`${afterAt}`)
        );
        if (filteredProjects.length > 0) {
          setFilteredProjects(filteredProjects);
          setProjectDropdown(true);
        } else {
          setProjectDropdown(false);
          setFilteredProjects([...projects, ...teamProjects]);
        }
      } else if (afterAt.length === 0) {
        setProjectDropdown(true);
        setFilteredProjects([...projects, ...teamProjects]);
      }
    } else {
      setDropdown(false);
      setFilteredCommands(commands);
      setProjectDropdown(false);
      setFilteredProjects([...projects, ...teamProjects]);
    }
  };

  const handleInternet = (e) => {
    setInternet(e.target.checked);
    tsvscode.postMessage({ type: "internet", value: e.target.checked });
  };

  const handleMessage = async (event) => {
    const message = await event.data;
    switch (message.type) {
      case "abort_signal": {
        controller.abort();

        controller = new AbortController();
        setStatus(false);
        setLoading(false);
      }
        
      case "userEmail": {
        const receivedEmail = message.value;
        await fetchUserDetails(receivedEmail);
        break;
      }
        
      case "selected_text": {
        const selectedText = message.value;
        setStartingLine(selectedText.start);
        setEndingLine(selectedText.end);
        break;
      }

      case "selectedFile": {
        setCurrfile(message.value);
        break;
      }

      case "opened_file": {
        // console.log("opened file:", message.value);
        setOpenedFile(message.value);
        break;
      }

      case "get_internet": {
        const receivedInternet = await message.value;
        // console.log("received internet: ", receivedInternet);
        setInternet(receivedInternet ? true : false);
        break;
      }

      case "receive_query": {
        const ref = (await message.ref).length === 0 ? "KB" : "CB";
        const selectedProject =
          (await message.ref).length === 0 ? "" : message.ref;

        setLoading(true);
        if (message.msg.startsWith("/debugCode")) {
          tsvscode.postMessage({ type: "debugCode" });
          setInputVal("");
          setStatus(false);
          return;
        } else if (message.msg.startsWith("/codeReview")) {
          tsvscode.postMessage({ type: "codeReview" });
          setInputVal("");
          setStatus(false);
          return;
        } else if (message.msg.startsWith("/optimise")) {
          tsvscode.postMessage({ type: "optimise" });
          setInputVal("");
          setStatus(false);
          return;
        }

        // setInitialMessage(false);
        setStatus(true);
        setMessages((state) => [...state, message.msg]);
        setReferencedFiles((prev) => [...prev, []]);
        setInputVal("");
        try {
          var lastMessage = "";
          setStatus(true);
          if (
            message.msg.startsWith("/url") &&
            !["pro", "Pro Plan", "teams"].includes(message.plan)
          ) {
            const query = message.msg.split(" ").slice(2).join(" ");
            setMessages((state) => [
              ...state,
              `Currently, the URL feature is only available for Pro & Teams users. To use this feature, please consider upgrading your plan to a Pro or Teams plan.`,
              query,
              ``,
            ]);
            setReferencedFiles((prev) => [...prev, [], [], []]);
          } else {
            // setMessages((state) => [...state, "Loading..."]);
            setMessages((state) => [...state, ""]);
            setReferencedFiles((prev) => [...prev, []]);
          }

          let response;

          if (
            message.msg.startsWith("/url") &&
            ["pro", "Pro Plan", "teams"].includes(message.plan)
          ) {
            const url = message.msg.split(" ")[1];
            const query = message.msg.split(" ").slice(2).join(" ");
            response = await fetch(
              "https://api.codemate.ai/chatUrl",
              // `http://localhost:8000/chatUrl`,
              {
                method: "POST",
                headers: {
                  "Content-type": "application/json",
                },
                body: JSON.stringify({
                  url: url,
                  message: query,
                  email: message.email,
                  pre: message.pre,
                  product: "vscode",
                }),
                signal: controller.signal,
              }
            );
          } else if (
            message.internet &&
            ["pro", "premium", "Pro plan", "Premium plan", "teams", "pro_trial"].includes(message.plan)
          ) {
            response = await fetch(
              // `https://api.codemate.ai/internetTest`,
              `https://api.dev.codemate.ai/internetTest`,
              // `http://localhost:8000/internetTest`,
              {
                method: "POST",
                headers: {
                  "Content-type": "application/json",
                },
                body: JSON.stringify({
                  code: message.value,
                  message: message.msg,
                  email: message.email,
                  pre: message.pre,
                  ref: ref,
                  project: selectedProject,
                  product: "vscode",
                  history: history,
                  os: message.os,
                }),
                signal: controller.signal,
              }
            );
          } else {
            response = await fetch(
              // `https://api.codemate.ai/chatStream`,
              "https://api.dev.codemate.ai/chatStream",
              // `http://localhost:8000/chatStream`,
              {
                method: "POST",
                headers: {
                  "Content-type": "application/json",
                },
                body: JSON.stringify({
                  code: message.value,
                  message: message.msg,
                  email: message.email,
                  ref: ref,
                  pre: message.pre,
                  project: selectedProject,
                  product: "vscode",
                  history: history,
                  os: message.os,
                }),
                signal: controller.signal,
              }
            );
          }
          if (response.status === 429) {
            setLoading(false);
            tsvscode.postMessage({
              type: "onError",
              value: `Rate Limit Exceeded! Please try again in 1 minute
                  or upgrade your plan to use the features of CodeMate
                  uninterrupted!`,
            });
            setMessages((prevMessages) => {
              const updatedMessages = [...prevMessages];
              updatedMessages.pop();
              updatedMessages.push(
                `Rate Limit Exceeded! Please try again in 1 minute
                  or upgrade your plan to use the features of CodeMate
                  uninterrupted!`
              );
              return updatedMessages;
            });
            setStatus(false);
            return;
          } else if (!response.ok) {
            setLoading(false);
            const data = await response.json();
            console.log("chat error: ", data);
            tsvscode.postMessage({
              type: "onError",
              value: `Error: ${data.message}`,
            });
            setMessages((prevMessages) => {
              const updatedMessages = [...prevMessages];
              updatedMessages.pop();
              updatedMessages.push(
                `Something went wrong...\nPlease try again!`
              );
              return updatedMessages;
            });
            setStatus(false);
            return;
          }
          setStatus(true);

          getSuggestedQuestions(message.msg);

          let decoder = new TextDecoderStream();

          const reader = response.body.pipeThrough(decoder).getReader();

          var lastMessage = "";
          var currReferenced = [];

          while (true) {
            const { value, done } = await reader.read();
            if (value && value.startsWith("Referenced files")) {
              currReferenced = value
                .split(":")
                .slice(1)
                .join(":")
                .split(",")
                .map((item) => item.trim());
              setReferencedFiles((prev) => {
                const updated = [...prev];
                updated[updated.length - 1] = currReferenced;
                return updated;
              });
              continue;
            }
            if (done) {
              setStatus(false);
              break;
            }

            for (const char of value) {
              await new Promise(resolve => setTimeout(resolve, 30));

              setLoading(false);
              setMessages((prevMessages) => {
                const updatedMessages = [...prevMessages];
                lastMessage = lastMessage + char;
                updatedMessages[updatedMessages.length - 1] = lastMessage;
                return updatedMessages;
              });
            }

            // setMessages((prevMessages) => {
            //   const updatedMessages = [...prevMessages];
            //   lastMessage = lastMessage + char;
            //   updatedMessages[updatedMessages.length - 1] = lastMessage;
            //   return updatedMessages;
            // });
          }

          history.push({
            question: message.msg,
            answer: lastMessage,
            referencedFiles: currReferenced,
          });

          await updateHistory(history);
        } catch (err) {
          if (err.name === "AbortError") {
            console.log("aborted");
            setStatus(false);
            return;
          }
          console.log("chat error: ", err);
        } finally {
          console.log("after", status);
        }
        break;
      }
    }
  };

  const fetchUserDetails = async (email) => {
    const docRef = db.collection("user").doc(email);
    const userData = (await docRef.get()).data();

    if (userData.plan_id && userData.plan_id !== "codemate_free-tier") {
      if (userData.plan_id === "premium") {
        setPremium(true);
      } 
      setDropdownEnabled(true);
    } else if (userData.plan && userData.plan !== "Free plan") {
      if (userData.plan === "Premium Plan") {
        setPremium(true);
      }
      if (userData.plan === "teams") {
        await getTeamProjects(userData, email);
      }
      setDropdownEnabled(true);
    } else {
      setFree(true);
    }

    if (userData.internet_search) {
      setIntCount(userData.internet_search);
    }

    if (userData.internet_start) {
      // check if 30 days have passed since last internet search
      const startDate = new Date(userData.internet_start);
      const endDate = new Date();
      const diffTime = Math.abs(endDate - startDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      if (premium) {
        if (diffDays >= 30) {
          setIntCount(0);
          await db.collection("user").doc(email).update({
            internet_search: 1,
            internet_start: new Date().toLocaleDateString(),
          });
        }
      }
    }

    if (userData.projects) {
      setProjects(userData.projects);
      if (userData.websites) {
        setProjects((prev) => [...prev, ...userData.websites]);
      }
      if (userData.projects.includes(currProject)) {
        setReference([currProject]);
      }
    }
  };

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  useEffect(() => {
    tsvscode.postMessage({ type: "active_file" });
    tsvscode.postMessage({ type: "getemail" });
    tsvscode.postMessage({ type: "check_internet" });
    tsvscode.postMessage({ type: "webview_ready" });

    window.addEventListener("message", handleMessage);

    return () => {
      window.removeEventListener("message", handleMessage);
      controller.abort();
    };
  }, []);

  useEffect(() => {
    const newMessages = history.flatMap((item) => [item.question, item.answer]);
    const newReferencedFiles = history.flatMap((item) => [
      undefined,
      item.referencedFiles || [],
    ]);

    setMessages((prevMessages) => [...prevMessages, ...newMessages]);
    setReferencedFiles((prev) => {
      return prev.map((ref, idx) => newReferencedFiles[idx] || ref);
    });
    setSuggested([]);

    return () => {
      setMessages([]);
      setReferencedFiles([]);
    };
  }, [history]);

  const getSuggestedQuestions = async (question) => {
    const response = await fetch("https://api.codemate.ai/suggest", {
      // const response = await fetch("http://localhost:8000/suggest", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({
        message: question,
        pre: "",
      }),
    });

    const data = await response.json();
    setSuggested(data.questions);
  };

  // const handleClear = async () => {
  //   tsvscode.postMessage({
  //     type: "clear_msg",
  //     email,
  //   });
  // };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (status || inputVal === "") {
      console.log(status, inputVal);
      return;
    }
    // console.log("success");
    setSuggested([]);
    setStatus(true);

    tsvscode.postMessage({
      type: "submit_query",
      value: currfile ? currfile : defaultContext ? openedFile : "",
      msg: inputVal,
      ref: reference,
      internet: internet,
    });
  };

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
					}}
				>
					{/* {initialMessageState && <InitialMessage />} */}
					<InitialMessage />
					{messages.map((item, idx) => {
						return (
							<CodemateMessage
								key={idx}
								chat={messages}
								message={item}
								idx={idx}
								email={email}
								referenced={referencedFiles[idx]}
								setInputVal={setInputVal}
								handleSubmit={handleSubmit}
								loading={loading}
								length={messages.length}
							/>
						);
					})}
					{suggested.length > 0 && (
						<div
							style={{
								display: "flex",
								flexWrap: "wrap",
								justifyContent: "flex-start",
								alignItems: "flex-start",
								gap: ".5rem",
								padding: "1rem 0",
							}}
						>
							{!status &&
								suggested.map((item, idx) => (
									<button
										key={idx}
										className="suggested-btn"
										onClick={() => {
											setInputVal(item);
										}}
									>
										{item}
									</button>
								))}
						</div>
					)}
					<div
						ref={chatContainerRef}
						style={{ position: "relative", padding: 0 }}
					>
						{status && (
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
									onClick={() => tsvscode.postMessage({ type: "abort_chat" })}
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
			</div>
			<div className="input-container">
				<div>
					<div
						className="select-container"
						style={{
							display: "flex",
							flexWrap: "wrap",
							alignItems: "center",
							padding: "10px 1rem",
							gap: ".5rem",
						}}
					>
						<div
							style={{
								display: "flex",
								gap: ".5rem",
								justifyContent: "center",
								alignItems: "center",
								position: "relative",
							}}
						>
							<label
								style={{
									display: "flex",
									alignItems: "center",
								}}
							>
								<Toggle
									checked={internet}
									className="toggle"
									value={internet}
									icons={false}
									onChange={handleInternet}
									disabled={free}
								/>
								<span>Web Browsing</span>
							</label>
							<i
								className="codicon codicon-question"
								style={{
									fontSize: "1.2rem",
									bottom: 0,
								}}
								title={
									free
										? "Upgrade your plan to use Web Browsing"
										: "Try a version of CodeMate chat that knows when and how to browse the internet to answer questions"
								}
							></i>
							{premium && (
								<i
									className="codicon codicon-report"
									style={{
										fontSize: "1.2rem",
										bottom: 0,
									}}
									title={`You have ${
										250 - parseInt(intCount)
									} internet searches left`}
								></i>
							)}
						</div>
						{currfile === "" && (
							<button
								style={{
									width: "fit-content",
									padding: "0.5rem .5rem",
									borderRadius: "5px",
									border: "none",
									display: "flex",
									justifyContent: "center",
									alignItems: "center",
									gap: 3,
								}}
								onClick={() => {
									tsvscode.postMessage({ type: "openFile" });
									setCurrfile("");
								}}
							>
								<i
									style={{
										fontSize: "1rem",
									}}
									className="codicon codicon-link"
								></i>{" "}
								Attach File
							</button>
						)}
						{!defaultContext ? (
							<button
								style={{
									width: "fit-content",
									padding: "0.5rem 1rem",
									borderRadius: "5px",
									border: "none",
								}}
								onClick={() => {
									setDefaultContext(true);
									checkCurrProject(email);
								}}
							>
								Restore Context
							</button>
						) : null}
					</div>
					<div
						style={{
							display: "flex",
							paddingLeft: "1rem",
							alignItems: "center",
						}}
					>
						<div
							style={{
								position: "relative",
								flexGrow: 1,
								flexShrink: 0,
								marginRight: ".5rem",
								paddingLeft: 0,
							}}
						>
							<button
								onClick={() => setDropdown(!dropdown)}
								className="commands-btn"
								style={{
									position: "absolute",
									top: "10px",
									left: "5px",
									width: "auto",
									padding: 0,
									display: "flex",
									alignItems: "center",
								}}
								onKeyDown={(e) => {
									if (e.key === "Enter") {
										e.preventDefault();
										setDropdown(!dropdown);
									} else if (e.key === "ArrowDown") {
										e.preventDefault();
										setDropdown(true);
									} else if (e.key === "ArrowUp") {
										e.preventDefault();
										setDropdown(false);
									} else if (e.key === "Escape") {
										e.preventDefault();
										setDropdown(false);
									}
								}}
							>
								<i
									style={{
										fontSize: "1rem",
									}}
									className="codicon codicon-chevron-right btn-icon"
								></i>
							</button>
							{dropdown && (
								<div className="commands-bg" style={{ width: "80vw" }}>
									<h2 className="commands-header">Commands</h2>
									{filteredCommands.map((item, idx) => (
										<option
											key={idx}
											className="commands"
											onClick={() => {
												setInputVal(item.command + " ");
												setDropdown(false);
											}}
										>
											{item.command}{" "}
											<span className="commands-desc">{item.description}</span>
										</option>
									))}
								</div>
							)}
							{projectDropdown && (
								<div className="commands-bg" style={{ width: "80vw" }}>
									<h2 className="commands-header">Reference Project</h2>
									{filteredProjects.map((item, idx) => (
										<div
											key={idx}
											className="commands"
											style={{
												paddingLeft: ".5rem",
											}}
											onClick={() => {
												if (!reference.includes(item)) {
													setReference((prev) => {
														const l = [...prev];
														l.push(item);
														return l;
													});
												}
												setProjectDropdown(false);
												setInputVal("");
											}}
										>
											{item.split(":(").length > 1 ? (
												<div>
													<div
														style={{
															display: "flex",
															// justifyContent: "space-between",
															alignItems: "center",
														}}
													>
														<span
															style={{
																marginRight: ".5rem",
																display: "flex",
																alignItems: "center",
															}}
														>
															{item.split(":(")[0].length > 80
																? item.split(":(")[0].slice(0, 80) + "..."
																: item.split(":(")[0]}
														</span>
														<span
															className="ref-chip"
															style={{ padding: "0 .5rem" }}
														>
															{item.split(":(")[1]}
														</span>
													</div>
												</div>
											) : item.length > 80 ? (
												item.slice(0, 80) + "..."
											) : (
												item
											)}
										</div>
									))}
								</div>
							)}
							<div
								style={{
									display: "flex",
									alignItems: "center",
									gap: ".5rem",
									backgroundColor: "var(--vscode-editor-background)",
								}}
							>
								<textarea
									className="text-input"
									placeholder="Ask a question or type '/' for commands and '@' for refering to Knowledge Base"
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
									value={inputVal}
									disabled={status}
									onChange={(e) => handleInputChange(e)}
									onKeyDown={(e) => {
										if (e.key === "Enter" && e.shiftKey) {
											e.preventDefault();
											setInputVal(inputVal + "\n");
										} else if (e.key === "Enter") {
											handleSubmit(e);
										}
									}}
								></textarea>
								<button
									onClick={(e) => {
										handleSubmit(e);
										mixpanel.track("VSCode: Chat Message Sent", {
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
									disabled={status || inputVal === ""}
								>
									<i
										style={{
											fontSize: "1.5rem",
										}}
										className="codicon codicon-send"
									></i>
								</button>
							</div>
						</div>
					</div>
					<div
						style={{
							display: "flex",
							alignItems: "center",
							gap: ".5rem",
							padding: "0 1rem",
							margin: "1rem 0",
							flexWrap: "wrap",
						}}
					>
						{reference &&
							reference.length > 0 &&
							reference.map((item, idx) => (
								<div
									key={idx}
									className="ref-chip"
									style={{ display: "flex", alignItems: "flex-end" }}
								>
									<div>
										{item.split(":(").length > 1
											? item.split(":(")[0]
											: item.length > 30
											? item.slice(0, 30) + "..."
											: item}
									</div>
									<button
										className="chip-btn"
										onClick={() => {
											setReference((prev) => {
												const l = [...prev];
												l.splice(idx, 1);
												return l;
											});
											if (reference.length <= 1 && !defaultContext) {
												setDefaultContext(false);
											}
										}}
									>
										<i className="codicon codicon-close"></i>
									</button>
								</div>
							))}
						{defaultContext && openedFile && (
							<div
								className="ref-chip-file"
								style={{ display: "flex", alignItems: "flex-end" }}
							>
								<div>
									{openedFile.split("\\").length > 1
										? openedFile.split("\\").slice(-1)
										: openedFile.split("/").slice(-1)}{" "}
									{startingLine !== endingLine
										? `(${startingLine + 1}:${endingLine + 1})`
										: ""}
								</div>
								<button
									className="chip-btn"
									onClick={() => {
										setDefaultContext(false);
									}}
								>
									<i className="codicon codicon-close"></i>
								</button>
							</div>
						)}
						{currfile && (
							<div
								className="ref-chip-file"
								style={{ display: "flex", alignItems: "flex-end" }}
							>
								<div>
									{currfile.split("\\").length > 1
										? currfile.split("\\").slice(-1)
										: currfile.split("/").slice(-1)}
								</div>
								<button
									className="chip-btn"
									onClick={() => {
										setCurrfile("");
									}}
								>
									<i className="codicon codicon-close"></i>
								</button>
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
};

export default ChatBox;
