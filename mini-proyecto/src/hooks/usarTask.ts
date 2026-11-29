import { useState, useEffect, useCallback } from 'react';
import { Task } from '../types/task.types';

//Por cuestiones de tiempo el Backend fue creado con una "API REST minimalista en Node.js + Express + TypeScript" con una gran asistencia de IA Gemini
//Si pruebas en el navegador web (localhost:8081): usa http://localhost:3000/api/tasks
//Si pruebas en un teléfono Android físico (con Expo Go): usa la IP local de tu computadora en la red Wi-Fi (Ipv4): http://TU_IP:3000/api/tasks
const API_URL = 'http://localhost:3000/api/tasks';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Obtener tareas (GET)
  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Error al cargar las tareas');
      const data: Task[] = await response.json();
      setTasks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setLoading(false);
    }
  }, []);

  // Crear tarea (POST)
 const addTask = async (title: string, dueDate?: string) => {
  try {
    setError(null);
    const today = new Date().toISOString().split('T')[0];
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        dueDate: dueDate?.trim() || today,
      }),
    });

    if (!response.ok) throw new Error('Error al guardar la tarea');

    const newTask: Task = await response.json();
    setTasks((prev) => [newTask, ...prev]);
  } catch (err) {
    setError(err instanceof Error ? err.message : 'Error desconocido');
  }
};

  // Cambiar estado completado (PATCH) - Con actualización optimista
  const toggleTask = async (id: string) => {
    const taskToToggle = tasks.find((t) => t.id === id);
    if (!taskToToggle) return;

    // Actualiza la la UI inmediatamente para que se sienta rápida
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );

    try {
      await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !taskToToggle.completed }),
      });
    } catch {
      // Si falla el backend, revertir el cambio
      fetchTasks();
    }
  };

  // Eliminar tarea (DELETE)
  const deleteTask = async (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    } catch {
      fetchTasks();
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  return {
    tasks,
    loading,
    error,
    addTask,
    toggleTask,
    deleteTask,
    refreshTasks: fetchTasks,
  };
};