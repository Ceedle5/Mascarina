import { useEffect, useState } from 'react';
import { getTasks } from './services/task.service';

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getTasks()
      .then(setTasks)
      .catch(() => setError('Failed to load tasks'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!tasks.length) return <p>No tasks yet</p>;

  return (
    <ul>
      {tasks.map(task => (
        <li key={task.id}>
          {task.title ?? 'Untitled'} {task.isDone ? '✅' : '❌'}
        </li>
      ))}
    </ul>
  );
}

export default Tasks;
