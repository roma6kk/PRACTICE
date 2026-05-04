import {
  Task as TaskComponent,
  NewTask as NewTaskComponent,
  useState,
} from './components/index.ts';
import './App.css';

type Task = {
  originalTitle: string;
  title: string;
  description: string;
  completed: boolean;
};

type NewTaskInput = {
  title: string;
  description: string;
  completed: boolean;
};

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const handleAddTask = (task: NewTaskInput) => {
    const newTask: Task = {
      originalTitle: task.title,
      title: task.title,
      description: task.description,
      completed: task.completed,
    };
    setTasks([...tasks, newTask]);
  };
  const handleDeleteTask = (originalTitle: string) => {
    setTasks(tasks.filter((task) => task.originalTitle !== originalTitle));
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
      <NewTaskComponent onAddTask={handleAddTask} />
      <div>
        {tasks.map((task) => (
          <TaskComponent
            key={task.originalTitle}
            originalTitle={task.originalTitle}
            title={task.title}
            description={task.description}
            completed={task.completed}
            onDeleteTask={handleDeleteTask}
            onEditTask={handleEditTask}
          />
        ))}
      </div>
    </>
  );
}

export default App;
