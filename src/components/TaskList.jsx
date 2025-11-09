import { useState } from "react";
import Input from "./Input";
import Button from "./Button";

function TaskList({ tasks, onUpdateTask, onDeleteTask }) {
  const [editingTask, setEditingTask] = useState(null);
  const [editText, setEditText] = useState("");
  const [originalText, setOriginalText] = useState("");

  const handleEdit = (task) => {
    setEditingTask(task.id);
    setEditText(task.text);
    setOriginalText(task.text);
  };

  const handleSave = (taskId) => {
    if (!editText.trim()) return;
    onUpdateTask(taskId, { text: editText.trim() });
    setEditingTask(null);
    setEditText("");
    setOriginalText("");
  };

  const handleCancel = () => {
    setEditingTask(null);
    setEditText("");
    setOriginalText("");
  };

  const handleCheckboxChange = (taskId, completed) => {
    onUpdateTask(taskId, { completed });
  };

  const hasChanges = editText !== originalText;

  return (
    <div className="taskList">
      {tasks.map((task) => (
        <div className="taskItem" key={task.id}>
          <div className="taskContent">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={(e) => handleCheckboxChange(task.id, e.target.checked)}
              disabled={editingTask === task.id}
            />
            {editingTask === task.id ? (
              <Input
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
            ) : (
              <div className="taskText">{task.text}</div>
            )}
          </div>
          <div className="taskActions">
            {editingTask === task.id ? (
              <>
                {hasChanges ? (
                  <Button btnName="Save" onClick={() => handleSave(task.id)} />
                ) : (
                  <Button btnName="Cancel" onClick={handleCancel} />
                )}
              </>
            ) : (
              <>
                <Button btnName="Edit" onClick={() => handleEdit(task)} />
                <Button
                  btnName="Delete"
                  onClick={() => onDeleteTask(task.id)}
                  disabled={!task.completed}
                />
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
