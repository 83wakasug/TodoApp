import { Children } from 'react';
import { createContext, useContext, useReducer, useEffect } from 'react';


function taskReducer(state =[],action){
  switch(action.type){
    case 'Add':
      return  [...state, action.payload];
        
    case 'Update':
      return state.map(t =>
        t.id === action.payload.id ? action.payload : t
      );

    case 'Delete':
      return state.filter(t => t.id !== action.payload.id);

       default:
      return state;
  }
  


}




export const TaskContext=createContext();

const TaskContextProvider=({children})=>{
 
  const[state,dispatch] = useReducer(taskReducer,[],()=>{
    const saved = localStorage.getItem("task");

    return saved ? JSON.parse(saved) :[];

  }
  
  );

    useEffect(() => {
    localStorage.setItem("task", JSON.stringify(state));
     }, [state]);
    return (
    <TaskContext.Provider value={{ state, dispatch}}>
      {children}
    </TaskContext.Provider>
  );

}

export default TaskContextProvider;