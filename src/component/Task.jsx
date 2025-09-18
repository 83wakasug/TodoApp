import React, { useState, useContext } from "react";
import { TaskContext } from "./TaskReducer";

const Task = ({ task, onDelete, onMove }) => {
  const { dispatch } = useContext(TaskContext);
  const [isEditing, setIsEditing] = useState(false);
  const [editTask, setEditTask] = useState({ ...task });

  const handleDragStart = (e) => {
    e.dataTransfer.setData("taskId", task.id);
  };

  return (
    <div
      className="p-3 border-t flex flex-col gap-2 bg-gray-50"
      draggable
      onDragStart={handleDragStart}
    >
      {isEditing ? (
        <div className="flex flex-col gap-2">
          <input
            className="border p-2 rounded"
            value={editTask.name}
            onChange={(e) => setEditTask({ ...editTask, name: e.target.value })}
          />
          <textarea
            className="border p-2 rounded"
            value={editTask.details}
            onChange={(e) =>
              setEditTask({ ...editTask, details: e.target.value })
            }
          />
          <button
            className="bg-green-500 text-white px-3 py-1 rounded"
            onClick={() => {
              dispatch({ type: "Update", payload: editTask });
              setIsEditing(false);
            }}
          >
            Save
          </button>
        </div>
      ) : (
        <>
          {task.details && <p className="text-gray-600">{task.details}</p>}
          <div className="flex gap-2">
            <button
              className="bg-yellow-500 text-white px-3 py-1 rounded w-24"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
            <button
              className="bg-red-500 text-white px-3 py-1 rounded w-24"
              onClick={() => onDelete(task.id)}
            >
              Delete
            </button>
          </div>
          <div className="flex gap-2">
            <button
              className="bg-gray-500 text-white px-3 py-1 rounded w-24"
              onClick={() => onMove(task, "left")}
            >
              ← Left
            </button>
            <button
              className="bg-gray-500 text-white px-3 py-1 rounded w-24"
              onClick={() => onMove(task, "right")}
            >
              Right →
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Task;
