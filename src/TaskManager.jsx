import { useState, useEffect } from 'react';

function TaskManager() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!title.trim()) return;
    const newTask = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      completed: false,
    };
    setTasks(prev => [newTask, ...prev]);
    setTitle('');
    setDescription('');
  };

  const toggleComplete = (id) => {
    setTasks(prev => prev.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'All') return true;
    if (filter === 'Completed') return task.completed;
    if (filter === 'Pending') return !task.completed;
    return true;
  });

  return (
    <div className='Task-manager-wrapper'>
      <h2>Task Manager</h2>

      <form className='Task-form'>
        <input
          type="text"
          placeholder="Enter Title here..."
          className='form-input'
          value={title}
          onChange={e => setTitle(e.target.value)}
          style={{ marginBottom: 20}}
        />
        <textarea
          placeholder="Enter Description here..."
          value={description}
          className='form-textarea'
          onChange={e => setDescription(e.target.value)}
          rows={3}
        />
        <button onClick={addTask} className='form-button' >
          Add Task
        </button>
      </form>
       
       <div className='task-list-wrapper'>
        <h3>Tasks</h3>
        <div className='filter-buttons'>
            <button onClick={() => setFilter('All')} disabled={filter === 'All'}>
            All
            </button>
            <button onClick={() => setFilter('Completed')} disabled={filter === 'Completed'} style={{ marginLeft: 8 }}>
            Completed
            </button>
            <button onClick={() => setFilter('Pending')} disabled={filter === 'Pending'} style={{ marginLeft: 8 }}>
            Pending
            </button>
        </div>

        <ul style={{ listStyle: 'none', padding: 0 }}>
            {filteredTasks.length === 0 && <li>No tasks</li>}
            {filteredTasks.map(task => (
            <li key={task.id} style={{ marginBottom: 12, border: '1px solid #ccc', padding: 8, borderRadius: 4 }}>
                <h3 style={{ textDecoration: task.completed ? 'line-through' : 'none', margin: 0 }}>{task.title}</h3>
                <p style={{ margin: '4px 0' }}>{task.description}</p>
                <label>
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleComplete(task.id)}
                />
                &nbsp;Completed
                </label>
            </li>
            ))}
        </ul>
      </div>
    </div>
  );
}

export default TaskManager;
