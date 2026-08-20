import React, { useEffect, useRef, useState } from "react";
import { LLMChain } from "langchain/chains";
// import { OpenAI } from "langchain/llms/openai";
import { ChatOpenAI } from "langchain/chat_models/openai";
import { startGoalChatPrompt, executeTaskChatPrompt } from "./prompt";
import { BiTask } from "react-icons/bi";
import { AiOutlinePushpin } from "react-icons/ai";
import { IoCheckmarkDoneCircle } from "react-icons/io5";
import ChatMesage from "./ChatMessage";
import FadeIn from "./FadeIn";

import { db } from "../../../src/config/Firebase";

const CodemateGPT = () => {
  var tasksArr = [];
  var running = false;

  const taskScrollRef = useRef(null);
  const chatScrollRef = useRef(null);
  const [messages, setMessages] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [pro, setPro] = useState(false);
  const [processing, setProcessing] = useState(true);
  const [code, setCode] = useState("");
  const [runningState, setRunning] = useState(false);

  var addMessage = (value) => {
    setMessages((arr) => [...arr, value]);
  };

  var addTask = (value) => {
    setTasks((arr) => [...arr, value]);
  };

  const model = new ChatOpenAI({
    temperature: 0,
    streaming: true,
  });

  //0.0.78
  var getInitialTask = async (goal) => {
    const completion = await new LLMChain({
      llm: model,
      prompt: startGoalChatPrompt,
    }).call({ goal: goal });

    var res = [];
    try {
      res = JSON.parse(completion.text);
    } catch (err) {
      const regex = /\[([^\]]+)\]/;
      const match = regex.exec(completion.text);
      if (match) {
        const arrayOfStrings = match[1]
          .split(",")
          .map((str) => str.trim().replace(/'/g, ""));
        return arrayOfStrings;
      }
    }
    return res;
  };

  var run = async (codesnippet) => {
    if (running || runningState) {
      return;
    }
    running = true;
    setRunning(true);
    const goal = `${codesnippet} + '\nYou have been provided with the above code snippet written in one of the popular programming languages. Your task is to identify and fix any errors in the code, optimize the code for performance and readability, and Review the above code according to best coding practices to be followed in software industry like proper variable/class/function naming and make changes to the code according to your own review. The goal is to make the code production-ready and well documented.\n
    Please debug, optimize, and standardize the following code, and provide the production-ready version of the code:`;
    addMessage("Thinking...");
    var initialTask = await getInitialTask(goal);

    var arr = initialTask;
    arr.map(async (item) => {
      addTask({ value: `Added task: ${item}`, status: "pending" });
      addMessage(item);
      tasksArr.push(item);
    });
    await new Promise((r) => setTimeout(r, 2000));
    await loop(goal);
  };

  var executeTask = async (task, goal) => {
    var lastMessage = "Result :";
    addMessage("Result :");
    var result = await new LLMChain({
      llm: model,
      prompt: executeTaskChatPrompt,
    }).call(
      // `You are an autonomous task execution AI called CodemateGPT. You have the following objective ${goal}. You have the following tasks ${task}. Execute the task and return the response as a string.`,
      // undefined,
      { goal: goal, task: task },
      [
        {
          handleLLMNewToken(token) {
            setMessages((prevMessages) => {
              const updatedMessages = [...prevMessages];
              lastMessage = lastMessage + token;
              updatedMessages[updatedMessages.length - 1] = lastMessage;
              return updatedMessages;
            });
          },
        },
      ]
    );

    addTask({ value: `Completed: ${task}`, status: "completed" });
    return result;
  };

  var num = 0;
  var afterLoop = async (prevTask) => {
    if (tasksArr.length <= 0) {
      addMessage("Completed!");
      return;
    }

    const currentTask = tasksArr[0];
    tasksArr.shift();
    addMessage("Thinking...");
    const result = await executeTask(currentTask);

    //check if the code contains error

    afterLoop(result);
  };

  var loop = async (goal) => {
    if (tasksArr.length <= 0) {
      addMessage("Completed!");
      return;
    }

    if (num >= 3) {
      afterLoop();
      return;
    }

    const currentTask = tasksArr[0];
    tasksArr.shift();
    addMessage("Thinking...");

    const result = await executeTask(currentTask, goal);

    num++;
    await new Promise((r) => setTimeout(r, 2000));
    await loop(result, goal);
  };

  useEffect(() => {
    // Scroll to bottom on re-renders
    if (taskScrollRef && taskScrollRef.current) {
      taskScrollRef.current.scrollTop = taskScrollRef.current.scrollHeight;
    }

    if (chatScrollRef && chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  });

  useEffect(() => {
    tsvscode.postMessage({ type: "getcode" });
    tsvscode.postMessage({ type: "email" });
    // tsvscode.postMessage({ type: "gpt" });

    const handleMessage = async (event) => {
      const message = await event.data;
      switch (message.type) {
        case "plan": {
          const receivedEmail = await message.value;
          const docRef = db.collection("user");
          const docSnap = await docRef.doc(receivedEmail).get();
          const userData = docSnap.data();
          if (userData.plan_id && userData.plan_id === "pro") {
            setPro(true);
          } else if (
            userData.plan &&
            (userData.plan === "Pro plan" || userData.plan === "teams" || userData.plan === "pro_trial")
          ) {
            setPro(true);
          } else {
            setPro(false);
            setProcessing(false);
          }
          break;
        }
        case "code": {
          var codedata = await message.value;
          setCode(codedata);
          run(codedata);
          // setRunning(true);
          // await run();
          break;
        }
        // case "tools": {
        //   agent(message.value);
        // }
      }
    };
    window.addEventListener("message", handleMessage);

    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, []);

  return (
    <div>
      {!pro ? (
        <div style={{ textAlign: "center" }}>
          <h1>
            {processing
              ? "Loading..."
              : "Please upgrade your plan to use CodemateGPT"}
          </h1>
        </div>
      ) : (
        <div
          style={{ display: "flex", flexDirection: "column", height: "100vh" }}
        >
          <div
            style={{
              height: "40vh",
              overflow: "scroll",
              padding: ".5rem",
              backgroundColor: "#232325",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
                gap: ".5rem",
                textAlign: "center",
              }}
            >
              <BiTask size={20} />
              <p>Current tasks</p>
            </div>
            <div
              style={{ overflowY: "scroll", height: "10rem" }}
              ref={taskScrollRef}
            >
              {tasks.map((item, key) => {
                return (
                  <FadeIn key={key}>
                    <div
                      className={`bg-chatGrey m-2 p-2 rounded-lg flex gap-2 items-center ${
                        item.status === "completed" ? "border-2" : " "
                      } border-[green]`}
                      style={{
                        backgroundColor: "#3F3F3F",
                        margin: ".5rem",
                        display: "flex",
                        gap: ".5rem",
                        borderRadius: "5px",
                        alignItems: "center",
                        padding: "1rem",
                        border:
                          item.status === "completed" ? "1px solid green" : " ",
                      }}
                    >
                      {item.status === "completed" ? (
                        <div className="text-[green]">
                          <IoCheckmarkDoneCircle size={20} />
                        </div>
                      ) : (
                        <div className="text-white">
                          <AiOutlinePushpin size={20} />
                        </div>
                      )}
                      <div>{item.value}</div>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>

          <div
            style={{
              height: "60vh",
              backgroundColor: "#232325",
              padding: ".5rem",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "1rem",
                marginBottom: "1rem",
                textAlign: "center",
              }}
            >
              <BiTask size={20} />
              <p>CodeMate AI</p>
            </div>
            <div
              style={{ height: "80%", overflowY: "scroll" }}
              ref={chatScrollRef}
            >
              {messages.map((item, key) => {
                return (
                  <FadeIn key={key}>
                    <ChatMesage item={item} />
                  </FadeIn>
                );
              })}
            </div>
          </div>
          {/* </div> */}
        </div>
      )}
    </div>
  );
};

export default CodemateGPT;
