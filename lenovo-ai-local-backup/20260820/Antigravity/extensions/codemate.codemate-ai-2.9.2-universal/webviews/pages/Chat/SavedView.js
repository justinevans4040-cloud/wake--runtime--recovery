import React from "react";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";

const SavedView = ({ message, idx }) => {
  // var messageArr = message.message.split("```");
  var copy = "";
  const handlecopy = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(copy);
  };

  return (
    <div
      className="chat-body"
      style={{
        overflow: "scroll",
        padding: "0 1rem",
      }}
    >
      Saved Messages
    </div>
  );
};

export default SavedView;
