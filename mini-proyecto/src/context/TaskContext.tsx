import React, { createContext, useContext } from 'react';
import { useTasks } from '../hooks/usarTask';

type TasksContextType = ReturnType<typeof useTasks>;

const TasksContext = createContext<TasksContextType | null>(null);

export const TasksProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const tasksData = useTasks();
  return <TasksContext.Provider value={tasksData}>{children}</TasksContext.Provider>;
};

export const useTasksContext = () => {
  const context = useContext(TasksContext);
  if (!context) throw new Error('useTasksContext debe usarse dentro de TasksProvider');
  return context;
};