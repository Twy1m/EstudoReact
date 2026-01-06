import { useEffect, useState } from "react";
import AddTask from "./components/addTask";
import Tasks from "./components/task";
import { v4 } from "uuid";
import js from "@eslint/js";


function App() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );

  useEffect(()=> {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  function onTaskClick(taskId) {
    const newTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return { ...task, isCompleted: !task.isCompleted };
      } else {
        return task;
      }
    });
    setTasks(newTasks);
  }

  function onDeleteTaskCLick(taskId) {
    const deleteTasks = tasks.filter((task) => task.id != taskId);
    setTasks(deleteTasks);
  }

  function onAddTaskSubmit(title, description){
    const newTask = { 
      id: v4(),
      title,
      description,
      isCompleted: false,
    }
    setTasks([...tasks,newTask])
  }

return (
  <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
    <div className="w-[500px] space-y-4">
      <h1 className="text-3xl text-slate-100 font-bold text-center">
        Task Manager
      </h1>
      <AddTask onAddTaskSubmit = {onAddTaskSubmit}/>
      <Tasks
        tasks={tasks}
        onTaskClick={onTaskClick}
        onDeleteTaskCLick={onDeleteTaskCLick}
      />
    </div>
  </div>
);
}
export default App;
