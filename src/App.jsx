import { useState } from "react";
import "./App.css";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";

function App({task, setTask}) {
  return (
    <div className="app">
      <AddTask onAddTask={setTask}/>
      <TaskList />
    </div>
  );
}

export default App;
