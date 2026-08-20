import React from 'react';

const TeamContent = ({ setTeamShow }) => {
  const [teamName, setTeamName] = React.useState("");
  const [teamOwner, setTeamOwner] = React.useState("");
  const [teamMembers, setTeamMembers] = React.useState([]);
  const [teamLogo, setTeamLogo] = React.useState("");

  React.useEffect(() => {
    tsvscode.postMessage({ type: "get_team" });
    const handleMessage = async (event) => {
      const message = event.data;
      switch (message.type) {
        case "team_details":
          setTeamName(message.value.name);
          setTeamOwner(message.value.owner);
          setTeamMembers(message.value.members);
          setTeamLogo(message.value.logo);
          break;
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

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
              setTeamShow(false);
            }}
          ></i>
        </div>
        <div>
          {teamLogo !== "" ? <img
            src={teamLogo}
            alt="Team Logo"
            style={{ width: "100px" }}
          /> : (
              <i
                className="codicon codicon-organization"
                style={{ fontSize: "3rem" }}
              ></i>
          )}
          <h2 className="team_name" style={{ padding: "1rem 0" }}>
            <b>{teamName}</b>
          </h2>
          <h3 style={{ padding: "1rem 0" }}>
            Team Owner: <b>{teamOwner}</b>
          </h3>
          <h3>Team Members</h3>
          <div className='team_members'>
            {teamMembers.map((member) => (
              <div
                key={member.email}
                style={{
                  border: "1px solid var(--vscode-button-background)",
                  borderRadius: "5px",
                  padding: "1rem",
                  margin: "1rem 0",
                }}
              >
                <b>{member.email}</b>
                <br />
                Role: {member.role[0].toUpperCase() + member.role.slice(1)}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div>
        <button
          style={{
            padding: "1rem .7rem",
            borderRadius: "5px",
            cursor: "pointer",
          }}
          onClick={() => {
            tsvscode.postMessage({
              type: "manage_team"
            });
          }}
        >
          Manage Team
        </button>
      </div>
    </div>
  );
};

export default TeamContent;