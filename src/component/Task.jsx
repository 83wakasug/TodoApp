import React from 'react'

const Task = ({ task, onDelete }) => {
  const handleDragStart = (e) => {
    console.log("drag start:", task.id); // デバッグ用
    e.dataTransfer.setData("taskId", task.id);
  };

  return (
    <div
      className="p-3 border-t flex flex-col gap-2 bg-gray-50"
      draggable
      onDragStart={handleDragStart}
    >
      {task.details && <p className="text-gray-600">{task.details}</p>}
      <button
        className="bg-red-500 text-white px-3 py-1 rounded w-24"
        onClick={() => onDelete(task.id)}
      >
        Delete
      </button>
    </div>
  );
};

export default Task