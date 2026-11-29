/*Por cuestiones de tiempo el Backend fue creado con una "API REST minimalista en Node.js + Express + TypeScript" con una gran asistencia de IA Gemini
Los endpoints son los mismos que en hooks/usarTask

Iniciar Backend con el comando: npx tsx watch index.ts
en gitbash ubicado en la carpeta backend*/

import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

interface Task {
  id: string;
  title: string;
  completed: boolean;
  dueDate: string;
  createdAt: string;
}

// Base de datos en memoria para baja escala
let tasks: Task[] = [
  {
    id: '1',
    title: 'Configurar React Native con NativeWind',
    dueDate: new Date().toISOString().split('T')[0],
    completed: true,
    createdAt: new Date().toISOString(),
  },
];

// GET /api/tasks
app.get('/api/tasks', (_req: Request, res: Response) => {
  res.json(tasks);
});

// POST /api/tasks
app.post('/api/tasks', (req: Request, res: Response) => {
  const { title, dueDate } = req.body;
  if (!title || typeof title !== 'string') {
    res.status(400).json({ error: 'El título es obligatorio' });
    return;
  }

  const newTask: Task = {
    id: Date.now().toString(),
    title: title.trim(),
    completed: false,
    dueDate: dueDate || new Date().toISOString().split('T')[0],
    createdAt: new Date().toISOString(),
  };

  tasks = [newTask, ...tasks];
  res.status(201).json(newTask);
});

// PATCH /api/tasks/:id
app.patch('/api/tasks/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const { completed } = req.body;

  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) {
    res.status(404).json({ error: 'Tarea no encontrada' });
    return;
  }

  tasks[index] = { ...tasks[index], completed: Boolean(completed) };
  res.json(tasks[index]);
});

// DELETE /api/tasks/:id
app.delete('/api/tasks/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  tasks = tasks.filter((t) => t.id !== id);
  res.status(204).send();
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor corriendo en http://0.0.0.0:${PORT}`);
});