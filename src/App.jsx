import React from "react";
import TaskCard from "./TaskCard";
import "./App.css";
const App = () => {
  return (
    <div>
      <h1>Task card</h1>
      <TaskCard title={"pray"} duedate={2} isDone={true} />

      <TaskCard title={"go to class"} duedate={230000} isDone={false} />
      <TaskCard title={"reading books"} duedate={504} isDone={true} />
    </div>
  );
};

export default App;
