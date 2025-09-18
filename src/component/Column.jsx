import React, { useContext, useState } from "react";
import { TaskContext } from "./TaskReducer";
import AddButton from "./AddButton";
import TaskModal from "./TaskModal";
import { Link } from "react-router-dom";

const Column = ({ title, status, onAdd }) => {
  const { state, dispatch } = useContext(TaskContext);
  const [selectedTask, setSelectedTask] = useState(null); // モーダル用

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
  const handleDragOver = (e) => e.preventDefault();

  // カードを左右に移動
  const handleMove = (task, direction) => {
    const order = ["todo", "progress", "done"];
    const currentIndex = order.indexOf(task.status);
    let newIndex = currentIndex;
    if (direction === "left" && currentIndex > 0) newIndex--;
    if (direction === "right" && currentIndex < order.length - 1) newIndex++;
    if (newIndex !== currentIndex) {
      dispatch({ type: "Update", payload: { ...task, status: order[newIndex] } });
    }
  };

  return (
    <div
      className="flex flex-col bg-gray-100 p-4 rounded-2xl shadow-md w-80 min-h-[400px]"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      {/* カラムタイトルをクリックすると単一カラムページに遷移 */}
      <h2 className="text-lg font-bold mb-4 text-gray-700">
        <Link to={`/column/${status}`} className="hover:underline">
          {title}
        </Link>
      </h2>

      {/* タスク一覧 */}
      <div className="flex flex-col gap-2 flex-1 overflow-y-auto">
        {filtered.map((task) => (
          <div
            key={task.id}
            className="bg-white rounded-lg shadow-sm transition"
            draggable
            onDragStart={(e) => e.dataTransfer.setData("taskId", task.id)}
          >
            <button
              className="w-full text-left p-3 font-medium text-gray-800 hover:bg-gray-200 rounded-t-lg"
              onClick={() => setSelectedTask(task)}
            >
              {task.name} {task.date}
            </button>

            {/* 左右移動ボタン */}
            <div className="flex justify-between p-2">
              <button
                className="bg-gray-300 text-black px-2 py-1 rounded"
                onClick={() => handleMove(task, "left")}
              >
                ←
              </button>
              <button
                className="bg-gray-300 text-black px-2 py-1 rounded"
                onClick={() => handleMove(task, "right")}
              >
                →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* TODO カラムのみ追加ボタン */}
      {title === "TODO" && (
        <div className="mt-4">
          <AddButton onClick={onAdd} />
        </div>
      )}

      {/* モーダル表示 */}
      {selectedTask && (
        <TaskModal task={selectedTask} close={() => setSelectedTask(null)} />
      )}
    </div>
  );
};

export default Column;
