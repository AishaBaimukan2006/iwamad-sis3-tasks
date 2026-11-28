import { Pressable, StyleSheet, Text } from 'react-native';
import Animated, { FadeIn, FadeOut, LinearTransition } from 'react-native-reanimated';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import type { Task } from '../data/tasks';

type TaskRowProps = {
  task: Task;
  onPress: () => void;
  onDelete: () => void;
};

export default function TaskRow({ task, onPress, onDelete }: TaskRowProps) {
  return (
    <Animated.View entering={FadeIn} exiting={FadeOut} layout={LinearTransition}>
      <Swipeable
        friction={2}
        rightThreshold={60}
        renderRightActions={() => (
          <Pressable
            onPress={onDelete}
            style={({ pressed }) => [styles.deleteAction, pressed && styles.deleteActionPressed]}
          >
            <Text style={styles.deleteText}>Delete</Text>
          </Pressable>
        )}
      >
        <Pressable
          onPress={onPress}
          style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
        >
          <Text style={[styles.title, task.done && styles.titleDone]}>
            {task.done ? '✓ ' : ''}
            {task.title}
          </Text>
        </Pressable>
      </Swipeable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 56,
    padding: 14,
    marginBottom: 8,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  rowPressed: {
    backgroundColor: '#dbeafe',
    borderColor: '#2563eb',
  },
  title: {
    fontSize: 18,
  },
  titleDone: {
    textDecorationLine: 'line-through',
    color: '#6b7280',
  },
  deleteAction: {
    minHeight: 44,
    width: 96,
    marginLeft: 8,
    marginBottom: 8,
    borderRadius: 8,
    backgroundColor: '#dc2626',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteActionPressed: {
    backgroundColor: '#b91c1c',
  },
  deleteText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});