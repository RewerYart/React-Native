/**
 * TODO App
 * @format
 */

import React, { useState } from 'react';
import {
  Alert,
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  ToastAndroid,
  useColorScheme,
} from 'react-native';
import TaskInput from './src/components/TaskInput';
import TaskItem from './src/components/TaskItem';

type Task = {
  id: string;
  text: string;
};

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [tasks, setTasks] = useState<Task[]>([]);

  const handleAddTask = (rawText: string) => {
    const text = rawText.trim();

    if (!text) {
      Alert.alert('Помилка', 'Введіть текст задачі');
      return;
    }

    setTasks(prev => [...prev, { id: Date.now().toString(), text }]);
    ToastAndroid.show('Задача додана успішно', ToastAndroid.SHORT);
  };

  const handleDeleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <Text style={styles.title}>Мої задачі</Text>
      <TaskInput onAdd={handleAddTask} />
      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TaskItem
            text={item.text}
            onDelete={() => handleDeleteTask(item.id)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Задач поки немає</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 16,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 32,
    color: '#999',
    fontSize: 16,
  },
});

export default App;
