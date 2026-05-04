import { Input, Button, useState } from './index.ts';

type TaskProps = {
  title: string;
  description: string;
  completed: boolean;
};

type NewTaskProps = {
  onAddTask: (task: TaskProps) => void;
};

export function NewTask({ onAddTask }: NewTaskProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [completed, setCompleted] = useState(false);

  const handleAddTask = () => {
    onAddTask({ title, description, completed });
  };

  return (
    <form>
      <div>
        <Input
          type="text"
          placeholder="Task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div>
        <Input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <div>
        <Input
          type="checkbox"
          checked={completed}
          onChange={(e) => setCompleted(e.target.checked)}
        />
      </div>
      <Button onClick={handleAddTask} content="Add Task" />
    </form>
  );
}
