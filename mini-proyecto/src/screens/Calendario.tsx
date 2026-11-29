import React, { useState, useMemo } from 'react';
import { View, Text, FlatList, StatusBar } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useTasksContext } from '../context/TaskContext';
import { TaskCard } from '../components/tarjetaTask';

export const CalendarioScreen = () => {
  const today = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(today);
  const { tasks, toggleTask, deleteTask } = useTasksContext();

  // Marca con un punto en el calendario los días que tienen tareas
  const markedDates = useMemo(() => {
    const marks: Record<string, any> = {};
    tasks.forEach((task) => {
      marks[task.dueDate] = {
        marked: true,
        dotColor: task.completed ? '#10b981' : '#ffa812',
      };
    });
    marks[selectedDate] = {
      ...marks[selectedDate],
      selected: true,
      selectedColor: '#c28d32',
    };
    return marks;
  }, [tasks, selectedDate]);

  const filteredTasks = tasks.filter((t) => t.dueDate === selectedDate);

  return (
    <View style={{ paddingTop: StatusBar.currentHeight }} className="flex-1 bg-slate-100 px-5">
      <Text className="text-2xl font-bold text-slate-900 mt-4 mb-4">Calendario</Text>

      <View className="rounded-2xl overflow-hidden shadow-sm mb-4 border border-slate-200">
        <Calendar
          onDayPress={(day) => setSelectedDate(day.dateString)}
          markedDates={markedDates}
          theme={{
            todayTextColor: '#c28d32',
            arrowColor: '#c28d32',
          }}
        />
      </View>

      <Text className="text-sm font-semibold text-slate-500 mb-3">
        Tareas para el {selectedDate}:
      </Text>

      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskCard task={item} onToggle={toggleTask} onDelete={deleteTask} />
        )}
        ListEmptyComponent={
          <Text className="text-center text-slate-400 mt-6">
            No hay tareas programadas para este día.
          </Text>
        }
      />
    </View>
  );
};