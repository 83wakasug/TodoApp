import React, { useState, useContext } from "react";
import { TaskContext } from "./TaskReducer";

const TaskModal = ({ task, close }) => {
  const { dispatch } = useContext(TaskContext);
  const [isEditing, setIsEditing] = useState(false);
  const [editTask, setEditTask] = useState({ ...task });


  const handleSave = () => {
    dispatch({ type: "Update", payload: editTask });
    setIsEditing(false);
  };


  const handleDelete = () => {
    if (window.confirm("Do you wannt to delete")) {
      dispatch({ type: "Delete", payload: { id: task.id } });
      close();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-96 max-w-full">
        {isEditing ? (
          <div className="flex flex-col gap-2">
            <input
              className="border p-2 rounded"
              value={editTask.name}
              onChange={(e) => setEditTask({ ...editTask, name: e.target.value })}
            />
            <input
              className="border p-2 rounded"
              value={editTask.date}
              readOnly
            />
            <textarea
              className="border p-2 rounded"
              value={editTask.details}
              onChange={(e) => setEditTask({ ...editTask, details: e.target.value })}
            />
            <div className="flex justify-between mt-2">
              <button
                className="bg-green-500 text-white px-4 py-2 rounded"
                onClick={handleSave}
              >
                Save
              </button>
              <button
                className="bg-red-500 text-white px-4 py-2 rounded"
                onClick={handleDelete}
              >
                Delete
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-bold">{task.name}</h2>
            <p className="text-gray-500">{task.date}</p>
            <p className="text-gray-700">{task.details}</p>
            <div className="flex justify-end gap-2 mt-4">
              <button
                className="bg-yellow-500 text-white px-4 py-2 rounded"
                onClick={() => setIsEditing(true)}
              >
                Edit
              </button>
              <button
                className="bg-red-500 text-white px-4 py-2 rounded"
                onClick={handleDelete}
              >
                Delete
              </button>
              <button
                className="bg-gray-300 text-black px-4 py-2 rounded"
                onClick={close}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskModal;
