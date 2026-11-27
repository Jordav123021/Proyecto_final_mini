import './global.css';
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import { useTasks } from './src/hooks/usarTask';
import { TaskCard } from './src/components/tarjetaTask';

export default function App() {
  const [inputText, setInputText] = useState('');
  const { tasks, loading, error, addTask, toggleTask, deleteTask } = useTasks();

  const handleCreate = () => {
    if (!inputText.trim()) return;
    addTask(inputText);
    setInputText('');
  };

  return (
    <View
      style={{ paddingTop: StatusBar.currentHeight }}
      className="flex-1 bg-slate-100 px-5"
    >
      <StatusBar barStyle="dark-content" />

      <Text className="text-2xl font-bold text-slate-900 mt-4 mb-6">
        Mis Tareas
      </Text>

      {/* Formulario de entrada */}
      <View className="flex-row mb-6">
        <TextInput
          value={inputText}
          onChangeText={setInputText}
          placeholder="Nueva tarea..."
          placeholderTextColor="#94a3b8"
          className="flex-1 bg-white px-4 py-3 rounded-xl border border-slate-200 text-slate-800 mr-2"
        />
        <TouchableOpacity
          onPress={handleCreate}
          activeOpacity={0.8}
          className="bg-indigo-600 px-5 justify-center rounded-xl active:bg-indigo-700"
        >
          <Text className="text-white font-semibold">Añadir</Text>
        </TouchableOpacity>
      </View>

      {/* Manejo de errores del backend */}
      {error && (
        <View className="bg-rose-100 p-3 rounded-xl mb-4 border border-rose-200">
          <Text className="text-rose-700 text-sm">{error}</Text>
        </View>
      )}

      {/* Lista de tareas*/}
      {loading ? (
        <ActivityIndicator size="large" color="#4f46e5" className="mt-10" />
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TaskCard
              task={item}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          )}
          ListEmptyComponent={
            <Text className="text-center text-slate-400 mt-10">
              No hay tareas pendientes. ¡Añade una arriba!
            </Text>
          }
        />
      )}
    </View>
  );
}