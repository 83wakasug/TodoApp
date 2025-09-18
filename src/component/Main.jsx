import React, { useContext, useState } from "react";
import Header from "./Header";
import TaskContextProvider from "./TaskReducer";
import Column from "./Column";
import { Toaster } from "react-hot-toast";
import CreateTask from "./CreateTask";

const Main = () => {
  const [isCreating, setIsCreating] = useState(false);

  return (
    <TaskContextProvider>
      <div className="min-h-screen bg-gray-50">
        <Header />

        <div className="pt-24 p-6">
          <Toaster />
          <div className="flex gap-6">
            <Column
              title="TODO"
              status="todo"
              onAdd={() => setIsCreating(true)}
            />
            <Column title="Progress" status="progress" />
            <Column title="Done" status="done" />
          </div>
        </div>

      
        {isCreating && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <CreateTask close={() => setIsCreating(false)} status="TODO" />
            </div>
          </div>
        )}
      </div>
    </TaskContextProvider>
  );
};



export default Main;