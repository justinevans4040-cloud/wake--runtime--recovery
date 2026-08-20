import React, { useState, useEffect, useRef } from 'react';

const ReportPanel = () => {
  const [dirName, setDirName] = useState("");
	const [processing, setProcessing] = useState(false);
  const chatContainerRef = useRef(null);

  const handleMessage = (event) => {
		const message = event.data;
		switch (message.type) {
			case "selected": {
				console.log(message);
				break;
			}
		}
	};

  // useEffect(() => {
	// 	if (chatContainerRef.current) {
	// 		chatContainerRef.current.scrollIntoView({ behavior: "smooth" });
	// 	}
	// }, []);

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
				Report Overview Panel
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
					{dirName ? "Selected Directory:" : "Select a Directory"}
				</div>
				{dirName ? (
					<div
						style={{
							color: "var(--vscode-textLink-foreground)",
						}}
					>
						{dirName}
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
						onClick={() => tsvscode.postMessage({ type: "select_dir" })}
					>
						Select Directory
					</button>
				)}
			</div>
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
						opacity: dirName ? 1 : 0.5,
						cursor: dirName ? "pointer" : "not-allowed",
					}}
					onClick={() => console.log("Generate Report")}
					disabled={!dirName || processing}
				>
					Generate Report
				</button>
			)}
		</div>
	);
};

export default ReportPanel;