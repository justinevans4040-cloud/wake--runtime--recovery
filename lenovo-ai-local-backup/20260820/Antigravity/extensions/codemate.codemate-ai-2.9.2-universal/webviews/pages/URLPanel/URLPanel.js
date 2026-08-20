import React from "react";
import mixpanel from "mixpanel-browser";

const URLPanel = () => {
  const [url, setUrl] = React.useState("");
  const [depth, setDepth] = React.useState(1);
  const [excluded, setExcluded] = React.useState("");
  
  mixpanel.init("a4aba04d500c3aa049d015ddf9a9772e", {
    track_pageview: true,
    persistence: "localStorage",
  });
	
	return (
    <div style={{ padding: "1rem" }}>
      <p>
        Add any website content like documentations, blogs, articles, etc. to
        your Knowledge Base
      </p>
      <div>
        <input
          type="text"
          placeholder="Enter URL here (e.g. https://www.xyz.com)"
          style={{
            padding: "0.5rem",
            borderRadius: "5px",
            marginTop: "0.7rem",
            border: "1px solid var(--vscode-button-background)"
          }}
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
            marginTop: "0.7rem",
          }}
        >
          <input
            type="text"
            placeholder="Enter depth (e.g. 1)"
            style={{
              padding: "0.5rem",
              borderRadius: "5px",
              flexGrow: 1,
              border: "1px solid var(--vscode-button-background)"
            }}
            value={depth}
            onChange={(e) => setDepth(e.target.value)}
          />
          <div style={{ width: "fit-content" }}>
            <i
              title="Depth is the number of levels of links to follow from the initial URL. For example, if depth is 1, then only the links on the initial URL will be parsed. If depth is 2, then the links on the initial URL and the links on the pages linked from the initial URL will be parsed. Increasing the depth will increase the number of pages parsed, but will also increase the time taken to parse the website."
              style={{
                fontSize: "1.5rem",
              }}
              className="codicon codicon-info"
            ></i>
          </div>
        </div>
				{/* <div
					style={{
						display: "flex",
						flexDirection: "row",
						alignItems: "center",
						justifyContent: "space-between",
						gap: "1rem",
					}}
				>
          <input
            type="text"
            placeholder="Enter excluded url paths (comma-separated)"
            style={{
              padding: "0.5rem",
              borderRadius: "5px",
              marginTop: "0.5rem",
              border: "1px solid var(--vscode-button-background)"
            }}
            value={excluded}
            onChange={(e) => setExcluded(e.target.value)}
          />
					<div style={{
						width: "fit-content",
						display: "flex",
						alignItems: "center",
					}}>
            <i
              title="Excluded URL paths are the paths of the URLs that you don't want to parse. For example, if the base URL is https://www.xyz.com and you don't want to parse the where there might be insignificant content, you can add the path of that URL here. For example, if you don't want to parse https://www.xyz.com/abc, you can add the whole URL path. You can add multiple paths by separating them with commas."
              style={{
                fontSize: "1.5rem",
              }}
              className="codicon codicon-info"
            ></i>
          </div>
        </div> */}
        <button
          disabled={url.startsWith("https://") ? false : true}
          style={{
            borderRadius: "5px",
            marginTop: "1rem",
            borderRadius: "5px",
          }}
          onClick={() => {
            tsvscode.postMessage({
              type: "parse",
              url,
              depth,
              excluded,
            });

            mixpanel.identify(email);

            mixpanel.track("VSCode: Web URL imported to KB", {
              user: email,
            });
          }}
        >
          Import Content
        </button>
      </div>
    </div>
  );
};

export default URLPanel;
