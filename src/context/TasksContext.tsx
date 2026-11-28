import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { initialTasks } from '../data/tasks';
import type { Task } from '../data/tasks';

type TasksContextValue = {
  tasks: Task[];
  addTask: (title: string) => void;
  deleteTask: (id: number) => void;
  toggleTask: (id: number) => void;
};

const TasksContext = createContext<TasksContextValue | null>(null);

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  function addTask(title: string) {
    setTasks((current) => {
      const nextId = current.reduce((max, task) => Math.max(max, task.id), 0) + 1;
      return [{ id: nextId, title, done: false }, ...current];
    });
  }

  function deleteTask(id: number) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  function toggleTask(id: number) {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
    );
  }

  return (
    <TasksContext.Provider value={{ tasks, addTask, deleteTask, toggleTask }}>
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks(): TasksContextValue {
  const value = useContext(TasksContext);
  if (value === null) {
    throw new Error('useTasks must be used inside TasksProvider');
  }
  return value;
}