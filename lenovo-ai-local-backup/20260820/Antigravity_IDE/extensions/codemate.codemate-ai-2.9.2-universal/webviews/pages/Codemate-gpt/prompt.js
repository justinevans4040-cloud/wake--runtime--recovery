import { PromptTemplate, ChatPromptTemplate } from "langchain/prompts";

export const startGoalPrompt = new PromptTemplate({
  template:
    "You are an autonomous task creation AI called CodemateGPT. You have the following objective `{goal}`. Create a list of zero to three tasks to be completed by your AI system such that your goal is more closely reached or completely reached. Return the response as an ARRAY OF STRINGS that can be used in JSON.parse()",
  inputVariables: ["goal"],
});

export const startGoalChatPrompt = ChatPromptTemplate.fromMessages([
  [
    "system",
    "You are an autonomous task creation AI called CodemateGPT. You have the following objective: {goal}. Create a list of zero to three tasks to be completed by your AI system such that your goal is more closely reached or completely reached. Return the response as an ARRAY OF STRINGS that can be used in JSON.parse()",
  ],
  // ["human", "{goal}"],
]);

export const executeTaskChatPrompt = ChatPromptTemplate.fromMessages([
  [
    "system",
    "You are an autonomous task execution AI called CodemateGPT. You have the following objective: {goal}. You have the following tasks: {task}. Execute the task and return the response as a string.",
  ],
  // ["human", "{goal}"],
]);

export const executeTaskPrompt = new PromptTemplate({
  template:
    "You are an autonomous task execution AI called CodemateGPT. You have the following objective `{goal}`. You have the following tasks `{task}`. Execute the task and return the response as a string.",
  inputVariables: ["goal", "task"],
});

export const createTasksPrompt = new PromptTemplate({
  template:
    "You are an AI task creation agent. You have the following objective `{goal} `. You have the following incomplete tasks `{tasks}` and have just executed the following task `{lastTask}` and received the following result `{result}`. Based on this, create a new task to be completed by your AI system ONLY IF NEEDED such that your goal is more closely reached or completely reached. Return the response as an array of strings that can be used in JSON.parse() which is important and NOTHING ELSE",
  inputVariables: ["goal", "tasks", "lastTask", "result"],
});
