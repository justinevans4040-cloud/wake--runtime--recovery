import React, { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";

const TestCasePanel = () => {
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [userQuery, setUserQuery] = useState("");
  const [fileContent, setFileContent] = useState("");
  const [processing, setProcessing] = useState(false);
  const [fileLanguage, setFileLanguage] = useState("");
  const [understanding, setUnderstanding] = useState("");
  const [modelResponses, setModelResponses] = useState([]);
  const chatContainerRef = useRef(null);

  const handleMessage = (event) => {
    const message = event.data;
    switch (message.type) {
      case "selectedFile": {
        // console.log(message);
        setFileContent(message.content);
        setFileName(message.name);
        setFileLanguage(message.language);
        break;
      }
    }
  };

  async function handleRunTest() {
    try {
      setProcessing(true);
      setLoading(true);
      setModelResponses((prev) => [...prev, "## Understanding the code..."]);

      const understandingResponse = await fetch(
        "https://assistant.codemate.ai/understand",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            code: fileContent,
          }),
        }
      );

      const understanding = await understandingResponse.json();
      // console.log("model understanding:", understanding);

      setUnderstanding(understanding);

      setModelResponses((prev) => {
        const newResponses = [...prev];
        newResponses.pop();
        return [...newResponses, `## Model Understanding:\n${understanding}`];
      });

      setModelResponses((prev) => [...prev, "## Generating test cases..."]);
      setLoading(true);

      const response = await fetch("https://assistant.codemate.ai/test-case", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query: userQuery,
          code: fileContent,
          filename: fileName,
          language: fileLanguage,
          understanding: understanding,
        }),
      });

      const { code } = await response.json();
      // console.log("response:", code);

      setModelResponses((prev) => {
        const newResponses = [...prev];
        newResponses.pop();
        return [...newResponses, `## Generated Test Cases:\n${code}`];
      });

      // let testCase = "";
      // while (true) {
      //   const { done, value } = await reader.read();
      //   if (done) {
      //     break;
      //   }
        
      //   for (const char of value) {
      //     await new Promise(resolve => setTimeout(resolve, 30));

      //     setModelResponses((prev) => {
      //       const newResponses = [...prev];
      //       testCase += char;
      //       newResponses[newResponses.length - 1] = testCase;
      //       return newResponses;
      //     });
      //     setLoading(false);
      //   }
      // }

      setProcessing(false);
      tsvscode.postMessage({
        type: "open_test_file",
        value: code,
        name: fileName,
        extension: fileLanguage,
      });
    } catch (err) {
      setLoading(false);
      setModelResponses((prev) => {
        const newResponses = [...prev];
        newResponses.pop();
        return [...newResponses, `## An error occurred, please try again.\n`];
      });

      console.log(err);
      tsvscode.postMessage({
        type: "onError",
        value: err.message,
      });
    }
  }

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [modelResponses]);

  useEffect(() => {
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
        Test Case Panel
      </h1>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <div
          style={{
            fontWeight: "bold",
          }}
        >
          {fileName ? "Attached File:" : "Select a File"}
        </div>
        {fileName ? (
          <div
            style={{
              color: "var(--vscode-textLink-foreground)",
            }}
          >
            {fileName}
          </div>
        ) : (
          <button
            style={{
              padding: "4px 8px",
              backgroundColor: "var(--vscode-button-background)",
              color: "var(--vscode-button-foreground)",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              width: "fit-content",
            }}
            onClick={() => tsvscode.postMessage({ type: "add_file" })}
          >
            Add File
          </button>
        )}
      </div>
      {fileName && (
        <div style={{ display: "flex" }}>
          <input
            type="text"
            value={userQuery}
            onChange={(e) => setUserQuery(e.target.value)}
            placeholder="Add specific instructions for test-case generation"
            style={{
              borderRadius: "5px",
              border: "none",
              marginTop: "1rem",
              padding: ".5rem",
              width: "100%",
            }}
          />
        </div>
      )}
      {!processing && (
        <button
          style={{
            padding: "10px",
            marginTop: "20px",
            backgroundColor: "var(--vscode-button-background)",
            color: "var(--vscode-button-foreground)",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            opacity: fileName ? 1 : 0.5,
            cursor: fileName ? "pointer" : "not-allowed",
          }}
          onClick={handleRunTest}
          disabled={!fileName || processing}
        >
          Generate Test Cases
        </button>
      )}

      {modelResponses.length > 0 && (
        <div style={{ marginTop: "1rem", overflow: "auto" }}>
          <h3>Generated Test Cases</h3>
          <div>
            {modelResponses.map((response) => (
              <TestCaseResponse response={response} />
            ))}
            <div ref={chatContainerRef}></div>
          </div>
        </div>
      )}
    </div>
  );
};

const TestCaseResponse = ({ response }) => {
  const responseArr = response.split("```");

  var handleInsertCode = (value) => {
    tsvscode.postMessage({ type: "insert_code", value });
  };

  return responseArr.map((item, idx) => {
    const lang = item.split("\n")[0].trim();
    const code = item.split("\n").slice(1).join("\n");

    return idx % 2 === 0 ? (
			<div key={idx} style={{ marginTop: ".5rem", paddingBottom: "0.2rem" }}>
        <ReactMarkdown className="md-code">{item}</ReactMarkdown>
      </div>
    ) : (
      <div key={idx}>
        <SyntaxHighlighter
          className="md-code-block"
          customStyle={{
            margin: "0",
            backgroundColor: "var(--vscode-sideBar-background)",
          }}
          language={lang}
          style={atomDark}
          showLineNumbers={true}
          wrapLines={true}
        >
          {code}
        </SyntaxHighlighter>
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
          <button
            className="chat-code"
            onClick={() => {
              handleInsertCode(code);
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
              navigator.clipboard.writeText(code);
              tsvscode.postMessage({
                type: "onInfo",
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
                type: "create_file",
                value: code,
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
  });
};

export default TestCasePanel;
