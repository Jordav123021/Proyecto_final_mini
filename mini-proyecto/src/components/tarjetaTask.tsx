//Se llama tarjeta (tarjetaTask) porque es el diseño del rectangulo donde aparece la informacion de las tareas/tasks
//no se me viene ningun sinonimo en el momento de escribir esto xd
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Task } from '../types/task.types';

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onToggle, onDelete }) => {
  return (
    <View className="flex-row items-center justify-between bg-white p-4 mb-3 rounded-2xl shadow-sm border border-slate-200">
      {/* marcar como completada */}
      <TouchableOpacity
        onPress={() => onToggle(task.id)}
        activeOpacity={0.7}
        className="flex-row items-center flex-1 mr-3"
      >
        {/* Checkbox personalizado con Tailwind */}
        <View
          className={`w-6 h-6 rounded-full border-2 mr-3 items-center justify-center ${
            task.completed
              ? 'bg-emerald-500 border-emerald-500'
              : 'border-slate-300 bg-transparent'
          }`}
        >
          {task.completed && <Text className="text-white text-xs font-bold">✓</Text>}
        </View>

        {/* Título con estilo condicional */}
        <Text
          className={`text-base flex-1 ${
            task.completed ? 'line-through text-slate-400' : 'text-slate-800 font-medium'
          }`}
        >
          {task.title}
        </Text>
        <Text className="text-xs text-slate-400 mt-1">Entrega: {task.dueDate}</Text>
      </TouchableOpacity>

      {/* Botón de eliminar */}
      <TouchableOpacity
        onPress={() => onDelete(task.id)}
        className="bg-rose-50 px-3 py-1.5 rounded-lg active:bg-rose-100"
      >
        <Text className="text-rose-600 text-xs font-semibold">Eliminar</Text>
      </TouchableOpacity>
    </View>
  );
};