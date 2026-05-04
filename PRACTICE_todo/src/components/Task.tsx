import { Input, Button, useState } from './index.ts';

type TaskProps = {
  originalTitle: string;
  title: string;
  description: string;
  completed: boolean;
  onDeleteTask: (title: string) => void;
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
  onEditTask,
}: TaskProps) {
  const [editedTitle, setEditedData] = useState({
    title: title,
    description: description,
    completed: completed,
    editMode: false,
  });

  const handleDeleteTask = () => {
    onDeleteTask(originalTitle);
  };
  const [editMode, setEditMode] = useState(false);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setEditedData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };
  const handleSave = () => {
    onEditTask(
      originalTitle,
      editedTitle.title,
      editedTitle.description,
      editedTitle.completed,
    );
    setEditMode(false);
  };

  return (
    <>
      {editMode ? (
        <div>
          <Input
            type="text"
            name="title"
            value={editedTitle.title}
            onChange={handleChange}
          />
          <Input
            type="text"
            name="description"
            value={editedTitle.description}
            onChange={handleChange}
          />
          <Input
            type="checkbox"
            name="completed"
            checked={editedTitle.completed}
            onChange={handleChange}
          />
          <Button onClick={handleSave} content="Save" />
        </div>
      ) : (
        <div>
          <div
            style={{
              border: '1px solid #fff',
              padding: '10px',
              borderRadius: '10px',
            }}
          >
            <h1>{title}</h1>
            <p>{description}</p>
            <p>{completed ? 'Completed' : 'Not completed'}</p>
            <div>
              <Button onClick={handleDeleteTask} content="Delete" />
              <Button
                onClick={() => onEditTask(originalTitle, title, description, !completed)}
                content="Completed"
              />
              <Button onClick={() => setEditMode(true)} content="Edit" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
