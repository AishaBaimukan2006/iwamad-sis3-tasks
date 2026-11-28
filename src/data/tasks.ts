export type Task = {
  id: number;
  title: string;
  done: boolean;
};

export const initialTasks: Task[] = [
  { id: 1, title: 'Finish the SIS 3 task manager', done: false },
  { id: 2, title: 'Practice French vocabulary', done: false },
  { id: 3, title: 'Prepare the weekly study plan', done: false },
  { id: 4, title: 'Buy groceries', done: true },
];