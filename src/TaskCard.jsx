import React from "react";

function TaskCard({ title, duedate, isDone }) {
  return (
    <div>
      <h2> {title} </h2>
      <p>due data : ${duedate}</p>
      <p>the task is {isDone ? "ow done" : "to do or in progress"}</p>
    </div>
  );
}

export default TaskCard;
