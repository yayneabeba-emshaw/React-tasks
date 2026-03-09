import React from "react";
import TaskCard from "./TaskCard";

function App() {
  return (
    <div style={{ maxWidth: "600px", margin: "2rem auto" }}>
      <h1>My Tasks</h1>
      <TaskCard
        title="Finish my assignment"
        dueDate="2026-03-9"
        description="Complete the TaskCard component project."
      />
      <TaskCard
        title="Study for Math exam"
        dueDate="2026-03-10"
        description="Review all chapters and practice problems."
      />
      <TaskCard
        title="Plan weekend project"
        dueDate="2026-03-20"
        description="Brainstorm ideas and set tasks for next project."
      />
    </div>
  );
}

export default App;
