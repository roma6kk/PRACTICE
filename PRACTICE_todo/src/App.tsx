import { useState } from 'react';
import { Task } from './components/Task';
import { NewTask } from './components/NewTask';
import './App.css';

type TaskProps = {
  originalTitle: string;
  title: string;
  description: string;
  completed: boolean;
  onDeleteTask: (title: string) => void;
  onCompleteTask: (title: string) => void;
  onEditTask: (title: string, description: string, completed: boolean) => void;
};

function App() {
  const [tasks, setTasks] = useState<TaskProps[]>([]);
  const handleAddTask = (task: TaskProps) => {
    setTasks([...tasks, task]);
  };
  const handleDeleteTask = (title: string) => {
    setTasks(tasks.filter((task) => task.title !== title));
  };
  const handleCompleteTask = (title: string) => {
    setTasks(
      tasks.map((task) =>
        task.title === title ? { ...task, completed: !task.completed } : task,
      ),
    );
  };
  const handleEditTask = (
    originalTitle: string,
    title: string,
    description: string,
    completed: boolean,
  ) => {
    setTasks(
      tasks.map((task) =>
        task.originalTitle === originalTitle
          ? { ...task, title, description, completed }
          : task,
      ),
    );
  };

  return (
    <>
      <h1>Tasks</h1>
      <NewTask onAddTask={handleAddTask} />
      <div>
        {tasks.map((task) => (
          <Task
            key={task.originalTitle}
            originalTitle={task.originalTitle}
            title={task.title}
            description={task.description}
            completed={task.completed}
            onDeleteTask={handleDeleteTask}
            onCompleteTask={handleCompleteTask}
            onEditTask={handleEditTask}
          />
        ))}
      </div>
    </>
  );
}

export default App;
