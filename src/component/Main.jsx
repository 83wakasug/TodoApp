import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useParams } from "react-router-dom";
import Header from "./Header";
import TaskContextProvider from "./TaskReducer";
import Column from "./Column";
import { Toaster } from "react-hot-toast";
import CreateTask from "./CreateTask";

const ColumnPage = () => {
  const { status } = useParams();
  const titleMap = { todo: "TODO", progress: "Progress", done: "Done" };
  return (
    <div className="flex justify-center">
      <Column title={titleMap[status]} status={status} />
    </div>
  );
};

const Main = () => {
  const [isCreating, setIsCreating] = useState(false);

  return (
    <TaskContextProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <div className="pt-24 p-6">
            <Toaster />
            <Routes>
              <Route
                path="/"
                element={
                  <div className="flex gap-6">
                    <Column
                      title="TODO"
                      status="todo"
                      onAdd={() => setIsCreating(true)}
                    />
                    <Column title="Progress" status="progress" />
                    <Column title="Done" status="done" />
                  </div>
                }
              />
              <Route path="/column/:status" element={<ColumnPage />} />
            </Routes>
          </div>

          {isCreating && (
            <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <CreateTask close={() => setIsCreating(false)} />
              </div>
            </div>
          )}
        </div>
      </Router>
    </TaskContextProvider>
  );
};

export default Main;