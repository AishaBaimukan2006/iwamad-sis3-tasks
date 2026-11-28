import { ScrollView, StyleSheet, Text } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import AppButton from '../../src/components/AppButton';
import { useTasks } from '../../src/context/TasksContext';
import { goBackToList } from '../../src/lib/goBackToList';

export default function TaskScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tasks, deleteTask, toggleTask } = useTasks();
  const task = tasks.find((item) => item.id === Number(id));

  if (!task) {
    return (
      <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.container}>
        <Stack.Screen options={{ title: 'Task' }} />
        <Text style={styles.title}>Task not found</Text>
        <Text>No task with id {id}.</Text>
        <AppButton label="Back to tasks" onPress={() => router.replace('/')} variant="secondary" />
      </ScrollView>
    );
  }

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.container}>
      <Stack.Screen options={{ title: task.title }} />
      <Text style={styles.title}>{task.title}</Text>
      <Text>Status: {task.done ? 'Done' : 'Open'}</Text>
      <AppButton
        label={task.done ? 'Mark as open' : 'Mark as done'}
        onPress={() => toggleTask(task.id)}
        variant="secondary"
      />
      <AppButton
        label="Delete task"
        onPress={() => {
          goBackToList();
          deleteTask(task.id);
        }}
        variant="danger"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});