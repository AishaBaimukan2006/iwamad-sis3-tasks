import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
} from 'react-native';
import AppButton from '../src/components/AppButton';
import { useTasks } from '../src/context/TasksContext';
import { goBackToList } from '../src/lib/goBackToList';

export default function NewTaskScreen() {
  const { addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  function save() {
    const trimmed = title.trim();
    if (trimmed === '') {
      setError('Please enter a title for the task');
      return;
    }
    addTask(trimmed);
    goBackToList();
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
      >
        <Text style={styles.label}>Title</Text>
        <TextInput
          style={styles.input}
          value={title}
          onChangeText={(text) => {
            setTitle(text);
            if (error !== '') {
              setError('');
            }
          }}
          placeholder="What needs to be done?"
          returnKeyType="done"
          onSubmitEditing={save}
        />
        {error !== '' && <Text style={styles.error}>{error}</Text>}
        <AppButton label="Save task" onPress={save} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 12,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
  },
  input: {
    minHeight: 44,
    borderWidth: 1,
    borderColor: '#9ca3af',
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
  },
  error: {
    color: '#dc2626',
  },
});