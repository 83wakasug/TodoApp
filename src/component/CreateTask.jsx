
import toast, { Toaster } from 'react-hot-toast';
import React, { useState, useContext } from "react";
import { TaskContext } from "./TaskReducer";
import { v4 as uuidv4 } from "uuid";


const CreateTask = ({close}) => {
 const { dispatch } = useContext(TaskContext);
   const [task, setTask] = useState({
    name: "",
    details: "",
  });
  
  const getCurrentDate = (separator = '-') => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}${separator}${month}${separator}${day}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (task.name.trim().length < 3)
      return toast.error("A Task must have more than 3 characters.");

    if (task.name.trim().length > 100)
      return toast.error("A Task must not have more than 100 characters.");

      
    dispatch({
      type: "Add",
      payload: {
        id: uuidv4(),
        name: task.name.trim(),
        details: task.details.trim(),
        date:getCurrentDate("-"),
        status: "todo", 
      },
    });

    toast.success("Task Created");

    setTask({ name: "", details: "" });


    close(); 
  };
  return (
    <>
      <Toaster />
      <form onSubmit={handleSubmit} className="space-y-2">
        <input
          type="text"
          className="border p-2 rounded w-64"
          placeholder="Task name"
          value={task.name}
          onChange={(e) => setTask({ ...task, name: e.target.value })}
        />
        <input
          type="text"
          className="border p-2 rounded w-64"
          placeholder="Task details"
          value={task.details}
          onChange={(e) => setTask({ ...task, details: e.target.value })}
        />
        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Create
        </button>
      </form>
    </>
  )
   
  
}

export default CreateTask