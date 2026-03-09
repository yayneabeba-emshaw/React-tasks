import React from "react";

const TaskCard = ({ title, dueDate, description }) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "1rem",
        margin: "1rem 0",
        borderRadius: "8px",
        backgroundColor: "#f9f9f9",
      }}
    >
      <h2>{title}</h2>
      <p>
        <strong>Due Date:</strong> {dueDate}
      </p>
      <p>{description}</p>
    </div>
  );
};

export default TaskCard;
