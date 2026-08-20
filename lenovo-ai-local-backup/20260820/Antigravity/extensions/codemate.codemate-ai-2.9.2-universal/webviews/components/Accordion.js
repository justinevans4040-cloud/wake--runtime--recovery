import React from "react";

const Accordion = ({ icon, title, component }) => {
  const [active, setActive] = React.useState(false);

  return (
    <div className="accordion">
      <div className="accordion-header" onClick={() => setActive(!active)}>
        <div
          style={{
            width: "fit-content",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <i
            className={`codicon codicon-${icon}`}
            style={{ fontSize: "1.5rem" }}
          ></i>
        </div>
        <div
          style={{
            flexGrow: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {title}
        </div>
        <div
          style={{
            width: "fit-content",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <i
            className={`codicon codicon-chevron-${active ? "down" : "right"}`}
          ></i>
        </div>
      </div>
      {active && <div className="accordion-content">{component}</div>}
    </div>
  );
};

export default Accordion;