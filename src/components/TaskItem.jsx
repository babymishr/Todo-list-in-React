import React, { useState } from "react";

const TaskItem = ({ task, index, deleteTask, toggleComplete, editTask }) => {
  const [isEdit, setIsEdit] = useState(false);
  const [newTask, setNewTask] = useState(task.text);

  const handleEdit = () => {
    editTask(index, newTask);
    setIsEdit(false);
  };

  return (
    <li className={task.completed ? "completed" : ""}>
      {isEdit ? (
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
      ) : (
        <span onClick={() => toggleComplete(index)}>{task.text}</span>
      )}

      {isEdit ? (
        <button onClick={handleEdit}>Save</button>
      ) : (
        <button onClick={() => setIsEdit(true)}>Edit</button>
      )}

      <button onClick={() => deleteTask(index)}>Delete</button>
    </li>
  );
};

export default TaskItem;
