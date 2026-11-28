import React, { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, StatusBar } from 'react-native';

export default function App() {
  const [enteredItem, setEnteredItem] = useState('');
  const [items, setItems] = useState([]);

  const itemInputHandler = (text) => {
    setEnteredItem(text);
  };

  const addItemHandler = () => {
    if (enteredItem.trim().length === 0) {
      return;
    }
    setItems((currentItems) => [
      ...currentItems,
      { id: Date.now().toString(), value: enteredItem.trim() },
    ]);
    setEnteredItem('');
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Enter Item"
          style={styles.input}
          value={enteredItem}
          onChangeText={itemInputHandler}
          onSubmitEditing={addItemHandler}
        />
        <Button title="ADD" color="#4CAF50" onPress={addItemHandler} />
      </View>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View style={styles.listItem}>
            <Text style={styles.listNumber}>{index + 1}.</Text>
            <Text style={styles.listText}>{item.value}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingTop: 75,
    paddingHorizontal: 40,
    backgroundColor: '#FFFFFF',
  },
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  input: {
    flex: 1,
    borderColor: '#000000',
    borderWidth: 1,
    padding: 10,
    marginRight: 10,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginVertical: 4,
    backgroundColor: '#808080',
    borderColor: '#000000',
    borderWidth: 1,
    borderRadius: 6,
  },
  listNumber: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginRight: 8,
  },
  listText: {
    color: '#000000',
    fontSize: 16,
  },
});