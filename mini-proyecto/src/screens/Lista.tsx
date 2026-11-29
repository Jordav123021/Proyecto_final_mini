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
import { TaskCard } from '../components/tarjetaTask';
import { useTasksContext } from '../context/TaskContext';

export const TasksScreen = () => {
  const now = new Date();
  const defaultYear = String(now.getFullYear());
  const defaultMonth = String(now.getMonth() + 1).padStart(2, '0');
  const defaultDay = String(now.getDate()).padStart(2, '0');

  const [inputText, setInputText] = useState('');
  const [year, setYear] = useState(defaultYear);
  const [month, setMonth] = useState(defaultMonth);
  const [day, setDay] = useState(defaultDay);

  const { tasks, loading, error, addTask, toggleTask, deleteTask } = useTasksContext();

  const [dateError, setDateError] = useState<string | null>(null);

  const handleCreate = () => {
  if (!inputText.trim()) return;

  const y = Number(year.trim() || defaultYear);
  const m = Number(month.trim() || defaultMonth);
  const d = Number(day.trim() || defaultDay);

  if (y < 2000 || y > 2100) {
    setDateError('El año debe estar entre 2000 y 2100.');
    return;
  }

  if (m < 1 || m > 12) {
    setDateError('El mes debe estar entre 01 y 12.');
    return;
  }

  const maxDayInMonth = new Date(y, m, 0).getDate();
  if (d < 1 || d > maxDayInMonth) {
    setDateError(`Ese mes solo tiene hasta ${maxDayInMonth} días.`);
    return;
  }

  setDateError(null);

  const finalDate = `${String(y).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

  addTask(inputText, finalDate);
  setInputText('');
  setYear(defaultYear);
  setMonth(defaultMonth);
  setDay(defaultDay);
};

  return (
    <View
      style={{ paddingTop: StatusBar.currentHeight }}
      className="flex-1 bg-slate-100 px-5"
    >
      <Text className="text-2xl font-bold text-slate-900 mt-4 mb-6">
        Mis Tareas
      </Text>

      {/* Formulario de entrada */}
      <View className="mb-6">
        <View className="flex-row items-center mb-2">
          <TextInput
            value={inputText}
            onChangeText={setInputText}
            placeholder="Nueva tarea..."
            placeholderTextColor="#94a3b8"
            className="flex-1 bg-white px-4 py-3 rounded-xl border border-slate-400 text-slate-800 mr-2"
          />

          <TouchableOpacity
            onPress={handleCreate}
            activeOpacity={0.8}
            className="bg-yellow-600 px-5 py-3 justify-center rounded-xl active:bg-yellow-700"
          >
            <Text className="text-white font-semibold">Añadir</Text>
          </TouchableOpacity>
        </View>

        {/* Selector de fecha de entrega: AAAA / MM / DD */}
        <View className="flex-row items-center bg-white px-3 py-2 rounded-xl border border-slate-200">
          <Text className="text-xs font-semibold text-slate-500 mr-3">
            Fecha de entrega:
          </Text>

          <TextInput
            value={year}
            onChangeText={(text) => setYear(text.replace(/[^0-9]/g, ''))}
            keyboardType="numeric"
            maxLength={4}
            placeholder="AAAA"
            placeholderTextColor="#94a3b8"
            className="w-16 bg-slate-50 px-2 py-1.5 rounded-lg border border-slate-200 text-center text-slate-800"
          />
          <Text className="mx-1.5 text-slate-400 font-bold">/</Text>

          <TextInput
            value={month}
            onChangeText={(text) => setMonth(text.replace(/[^0-9]/g, ''))}
            keyboardType="numeric"
            maxLength={2}
            placeholder="MM"
            placeholderTextColor="#94a3b8"
            className="w-12 bg-slate-50 px-2 py-1.5 rounded-lg border border-slate-200 text-center text-slate-800"
          />
          <Text className="mx-1.5 text-slate-400 font-bold">/</Text>

          <TextInput
            value={day}
            onChangeText={(text) => setDay(text.replace(/[^0-9]/g, ''))}
            keyboardType="numeric"
            maxLength={2}
            placeholder="DD"
            placeholderTextColor="#94a3b8"
            className="w-12 bg-slate-50 px-2 py-1.5 rounded-lg border border-slate-200 text-center text-slate-800"
          />
        </View>

        {dateError && (
          <Text className="text-xs text-rose-600 mt-1.5 ml-1">
            {dateError}
          </Text>
        )}
      </View>

      {/* Manejo de errores del backend */}
      {error && (
        <View className="bg-rose-100 p-3 rounded-xl mb-4 border border-rose-200">
          <Text className="text-rose-700 text-sm">{error}</Text>
        </View>
      )}

      {/* Lista de tareas */}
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
              No hay tareas pendientes. Añade una arriba!
            </Text>
          }
        />
      )}
    </View>
  );
};