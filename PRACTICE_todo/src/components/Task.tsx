import { useState } from 'react';

type TaskProps = {
  originalTitle: string;
  title: string;
  description: string;
  completed: boolean;
  onDeleteTask: (title: string) => void;
  onCompleteTask: (title: string) => void;
  onEditTask: (
    originalTitle: string,
    title: string,
    description: string,
    completed: boolean,
  ) => void;
};

export function Task({
  originalTitle,
  title,
  description,
  completed,
  onDeleteTask,
  onCompleteTask,
  onEditTask,
}: TaskProps) {
  const [editedTitle, setEditedTitle] = useState(title);
  const [editedDescription, setEditedDescription] = useState(description);
  const [editedCompleted, setEditedCompleted] = useState(completed);
  const [editMode, setEditMode] = useState(false);
  const handleDeleteTask = () => {
    onDeleteTask(title);
  };
  const handleCompleteTask = () => {
    onCompleteTask(title);
  };
  const handleSaveEditTask = () => {
    setEditMode(false);
    onEditTask(originalTitle, editedTitle, editedDescription, editedCompleted);
  };

  const EditTask = () => {
    return (
      <div>
        <input
          type="text"
          value={editedTitle}
          onChange={(e) => setEditedTitle(e.target.value)}
        />
        <input
          type="text"
          value={editedDescription}
          onChange={(e) => setEditedDescription(e.target.value)}
        />
        <input
          type="checkbox"
          checked={editedCompleted}
          onChange={(e) => setEditedCompleted(e.target.checked)}
        />
        <button onClick={handleSaveEditTask}>Save</button>
      </div>
    );
  };

  return (
    <>
      {editMode ? (
        <EditTask />
      ) : (
        <div>
          <div
            style={{
              border: '1px solid white',
              padding: '10px',
              borderRadius: '10px',
            }}
          >
            <h1>{title}</h1>
            <p>{description}</p>
            <p>{completed ? 'Completed' : 'Not completed'}</p>
            <div>
              <button onClick={handleDeleteTask}>Delete</button>
              <button onClick={handleCompleteTask}>Complete</button>
              <button onClick={() => setEditMode(true)}>Edit</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
