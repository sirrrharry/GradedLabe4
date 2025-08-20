import React, { useState } from 'react';
import {View,Text,TextInput,TouchableOpacity,FlatList,StyleSheet,Alert,SafeAreaView} from 'react-native';

export default function App() {
  const [Todos, setTodos] = useState([]);
  const [Input, setInput] = useState('');

  const addTask = () => {
    const trimmed = Input.trim();
    if (trimmed === '') {
      Alert.alert('Task is empty', 'Please enter a task.');
      return;
    }

    const newTask = {
      id: Date.now().toString(),
      text: trimmed,
      done: false,
    };

    setTodos([...Todos, newTask]);
    setInput('');
  };

  const toggleTask = (id) => {
    setTodos(
      Todos.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTodos(Todos.filter((task) => task.id !== id));
  };

  const renderItem = ({ item }) => (
    <View style={styles.taskItem}>
      <TouchableOpacity onPress={() => toggleTask(item.id)}>
        <Text style={styles.checkbox}>{item.done ? '☑️' : '⬜'}</Text>
      </TouchableOpacity>
      <Text
        style={[styles.Input, item.done && styles.InputDone]}
        onPress={() => toggleTask(item.id)}
      >
        {item.text}
      </Text>
      <TouchableOpacity onPress={() => deleteTask(item.id)}>
        <Text style={styles.deleteButton}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter new task"
          value={Input}
          onChangeText={setInput}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={Todos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  input: {
    flex: 1,
    borderColor: '#ccc',
    borderWidth: 1,
    padding: 8,
    borderRadius: 5,
    backgroundColor: 'white',
  },
  addButton: {
    marginLeft: 5,
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 5,
    elevation: 1,
  },
  Input: {
    flex: 1,
    fontSize: 16,
  },
  InputDone: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
  checkbox: {
    marginRight: 10,
    fontSize: 18,
  },
  deleteButton: {
    marginLeft: 10,
    fontSize: 18,
  },
});
