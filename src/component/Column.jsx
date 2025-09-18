import React, { useContext, useState } from "react";
import { TaskContext } from "./TaskReducer";
import AddButton from "./AddButton";
import Task from "./Task";


const Column = ({ title, status, onAdd }) => {
  const { state, dispatch } = useContext(TaskContext);
  const [selectedTaskId, setSelectedTaskId] = useState(null);

  // カラムごとにフィルタリング
  const filtered = state.filter((t) => t.status === status);

  // ドロップ処理
  const handleDrop = (e) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("taskId");
    const task = state.find((t) => t.id === id);
    if (task && task.status !== status) {
      dispatch({
        type: "Update",
        payload: { ...task, status },
      });
    }
  };

  // ドロップ可能にする
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div
      className="flex flex-col bg-gray-100 p-4 rounded-2xl shadow-md w-80 min-h-[400px]"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <h2 className="text-lg font-bold mb-4 text-gray-700">{title}</h2>

      <div className="flex flex-col gap-2 flex-1 overflow-y-auto">
        {filtered.map((task) => (
          <div
            key={task.id}
            className="bg-white rounded-lg shadow-sm transition"
            draggable
            onDragStart={(e) => {
              console.log("drag start:", task.id);
              e.dataTransfer.setData("taskId", task.id);
            }}
          >
            <button
              className="w-full text-left p-3 font-medium text-gray-800 hover:bg-gray-200 rounded-t-lg"
              onClick={() =>
                setSelectedTaskId(selectedTaskId === task.id ? null : task.id)
              }
            >
              {task.name} {task.date}
            </button>

            {selectedTaskId === task.id && (
              <Task
                task={task}
                onDelete={(id) =>
                  dispatch({ type: "Delete", payload: { id } })
                }
              />
            )}
          </div>
        ))}
      </div>

      {title === "TODO" && (
        <div className="mt-4">
          <AddButton onClick={onAdd} />
        </div>
      )}
    </div>
  );
};

export default Column;

