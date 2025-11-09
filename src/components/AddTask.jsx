import { useState } from "react";
import Input from "./Input";
import Button from "./Button";

function AddTask({onAddTask}) {
  const [task, setTask] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.trim()) return;

    onAddTask({})
  };

  const handleInputChange = (e) => {
    setTask(e.target.value);
  };

  return (
    <form className="addTask" onSubmit={handleSubmit}>
      <Input value={task} onChange={handleInputChange} />
      <Button btnName="Add" type="submit" />
    </form>
  );
}

export default AddTask;
