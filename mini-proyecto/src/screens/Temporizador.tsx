import React, { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, FlatList, StatusBar, Alert } from 'react-native';
import { useTasksContext } from '../context/TaskContext';
import { useTemporizador } from '../hooks/usarTemporizador';

export const TemporizadorScreen = () => {
  const { tasks, toggleTask } = useTasksContext();
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  const pendingTasks = tasks.filter((t) => !t.completed);
  const activeTask = pendingTasks.find((t) => t.id === selectedTaskId);

  const handleSessionFinish = useCallback(() => {
    if (selectedTaskId) {
      toggleTask(selectedTaskId);
      Alert.alert('¡Sesión completada!', 'La tarea seleccionada se marcó como terminada.');
      setSelectedTaskId(null);
    } else {
      Alert.alert('¡Tiempo terminado!', 'Tómate un descanso de 5 minutos.');
    }
  }, [selectedTaskId, toggleTask]);

  const { formattedTime, isRunning, toggleTimer, resetTimer } = useTemporizador(handleSessionFinish);

  return (
    <View style={{ paddingTop: StatusBar.currentHeight }} className="flex-1 bg-slate-100 px-5">
      <Text className="text-2xl font-bold text-slate-900 mt-4 mb-6">Modo Enfoque</Text>

      {/* Tarjeta del Temporizador */}
      <View className="bg-white p-8 rounded-3xl items-center shadow-sm border border-slate-200 mb-6">
        <Text className="text-xs uppercase tracking-widest text-indigo-600 font-bold mb-2">
          {activeTask ? `Enfocando en: ${activeTask.title}` : 'Sesión libre de 25 min'}
        </Text>

        <Text className="text-6xl font-extrabold text-slate-900 my-4">
          {formattedTime}
        </Text>

        <View className="flex-row gap-3 mt-2">
          <TouchableOpacity
            onPress={toggleTimer}
            className={`px-6 py-3 rounded-xl ${isRunning ? 'bg-amber-500' : 'bg-indigo-600'}`}
          >
            <Text className="text-white font-bold text-base">
              {isRunning ? 'Pausar' : 'Iniciar'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={resetTimer}
            className="bg-slate-200 px-5 py-3 rounded-xl"
          >
            <Text className="text-slate-700 font-semibold text-base">Reiniciar</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Selector de tarea pendiente */}
      <Text className="text-sm font-semibold text-slate-600 mb-3">
        Selecciona una tarea pendiente para vincular (opcional):
      </Text>

      <FlatList
        data={pendingTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const isSelected = item.id === selectedTaskId;
          return (
            <TouchableOpacity
              onPress={() => setSelectedTaskId(isSelected ? null : item.id)}
              className={`p-4 mb-2 rounded-xl border ${
                isSelected ? 'bg-indigo-50 border-indigo-500' : 'bg-white border-slate-200'
              }`}
            >
              <Text className={isSelected ? 'text-indigo-700 font-bold' : 'text-slate-700'}>
                {isSelected ? '🎯 ' : '○ '} {item.title}
              </Text>
            </TouchableOpacity>
          );
        }}
        ListEmptyComponent={
          <Text className="text-center text-slate-400 mt-4">
            ¡No tienes tareas pendientes!
          </Text>
        }
      />
    </View>
  );
};