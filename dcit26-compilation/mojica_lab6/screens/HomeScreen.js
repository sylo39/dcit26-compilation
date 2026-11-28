import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

const products = [
  {title: 'Xbox', description: 'lorem ipsum', rating: '5/5' },
  {title: 'PS5', description: 'dolor sit amet', rating: '4/5' },
  {title: 'Nintendo Switch', description: 'consectetur adipiscing', rating: '3/5' },
];

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate('Product', item)}>
            <View style={styles.item}>
              <Text style={styles.itemText}>{item.title}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f2f2f2',
  },
  item: {
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#333',
    backgroundColor: '#f2f2f2',
  },
  itemText: {
    fontSize: 16,
  },
});
