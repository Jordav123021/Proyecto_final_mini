export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

// Útil para crear tareas nuevas donde el ID y la fecha los genera el backend (Segun Gemini)
export type CreateTaskDTO = Pick<Task, 'title'>;