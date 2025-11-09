import { useReducer, useEffect } from "react";
import "./App.css";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";

const tasksReducer = (tasks, action) => {
  switch (action.type) {
    case "SEED_TASKS":
      return action.payload;
    case "ADD_TASK":
      return [action.payload, ...tasks];
    case "UPDATE_TASK":
      return tasks.map((task) =>
        task.id === action.payload.id
          ? { ...task, ...action.payload.updates }
          : task
      );
    case "DELETE_TASK":
      return tasks.filter((task) => task.id !== action.payload.id);
    default:
      return tasks;
  }
};

function App() {
  const [tasks, dispatch] = useReducer(tasksReducer, []);

  const handleAddTask = (newTask) => {
    dispatch({ type: "ADD_TASK", payload: newTask });
  };

  const handleUpdateTask = (taskId, updates) => {
    dispatch({ type: "UPDATE_TASK", payload: { id: taskId, updates } });
  };

  const handleDeleteTask = (taskId) => {
    dispatch({ type: "DELETE_TASK", payload: { id: taskId } });
  };

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=5")
      .then((response) => response.json())
      .then((data) => {
        const seed = data.map((item) => ({
          id: item.id,
          text: item.title,
          completed: item.completed,
        }));
        dispatch({ type: "SEED_TASKS", payload: seed });
      });
  }, []);

  return (
    <div className="app">
      <h1>Todo List</h1>
      <AddTask onAddTask={handleAddTask} />
      <TaskList
        tasks={tasks}
        onUpdateTask={handleUpdateTask}
        onDeleteTask={handleDeleteTask}
      />
    </div>
  );
}

export default App;
