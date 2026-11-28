import { FlatList, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import AppButton from '../src/components/AppButton';
import TaskRow from '../src/components/TaskRow';
import { useTasks } from '../src/context/TasksContext';

export default function TaskListScreen() {
  const { tasks, deleteTask } = useTasks();

  return (
    <FlatList
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.content}
      data={tasks}
      keyExtractor={(task) => String(task.id)}
      ListHeaderComponent={
        <View style={styles.header}>
          <AppButton label="New task" onPress={() => router.push('/new')} />
          <Text style={styles.hint}>Swipe a task left to delete it</Text>
        </View>
      }
      renderItem={({ item }) => (
        <TaskRow
          task={item}
          onPress={() => router.push(`/tasks/${item.id}`)}
          onDelete={() => deleteTask(item.id)}
        />
      )}
      ListEmptyComponent={<Text style={styles.empty}>No tasks yet. Tap New task to add one.</Text>}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
  },
  header: {
    gap: 12,
    marginBottom: 16,
  },
  hint: {
    color: '#4b5563',
  },
  empty: {
    textAlign: 'center',
    marginTop: 24,
    fontSize: 16,
  },
});
