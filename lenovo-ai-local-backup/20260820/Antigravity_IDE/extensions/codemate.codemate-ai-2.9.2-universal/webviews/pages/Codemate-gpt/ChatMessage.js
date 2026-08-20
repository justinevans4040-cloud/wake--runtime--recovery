import React from "react";
import { AiFillStar } from "react-icons/ai";
import { FaBrain } from "react-icons/fa";
import { MdQuestionAnswer } from "react-icons/md";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";

const ChatMesage = ({ item }) => {
  const itemArr = item.split("```");

  return (
    <div className="relative">
      <div
        style={{
          backgroundColor: "#3F3F3F",
          margin: ".5rem",
          padding: "1rem",
          borderRadius: "5px",
          display: "flex",
          gap: ".5rem",
          alignItems: "center",
        }}
      >
        <div className="text-[yellow]">
          {item.includes("Thinking") ? (
            <FaBrain size={18} color={"#FFB95A"} />
          ) : !item.includes("Result") ? (
            <AiFillStar size={20} />
          ) : (
            <MdQuestionAnswer size={20} color={"green"} />
          )}
        </div>
        <div style={{ overflowX: "auto", width: "100%" }}>
          {item.includes("Thinking") || !item.includes("Result") ? (
            <div>{item}</div>
          ) : (
            itemArr.map((arrItem, idx) => {
              const lang = arrItem.split("\n")[0].trim(); 
              const code = arrItem.split("\n").slice(1).join("\n");  
              return idx % 2 === 0 ? (
                <div
                  key={idx}
                  style={{
                    marginTop: ".5rem",
                    paddingBottom: "0.2rem",
                  }}
                  className="mt-2"
                >
                  <ReactMarkdown>{arrItem}</ReactMarkdown>
                </div>
              ) : (
                <div key={idx}>
                  <SyntaxHighlighter
                    language={lang}
                    style={atomDark}
                    showLineNumbers={true}
                    wrapLines={true}
                  >
                    {code}
                  </SyntaxHighlighter>
                  {/* <ReactMarkdown>{item}</ReactMarkdown> */}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatMesage;
