import * as React from 'react';
import { View, Pressable, Text, StyleSheet } from 'react-native';
import styles from './styles';

export default function AboutScreen({ navigation }) {
  return (
    <View style={styles.center}>
      <Pressable
        style={({ pressed }) => [
          buttonStyles.button,
          pressed && { opacity: 0.7 },
        ]}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={buttonStyles.text}>GO BACK</Text>
      </Pressable>
    </View>
  );
}

const buttonStyles = StyleSheet.create({
  button: {
    backgroundColor: '#4CAF50', 
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 4,
  },
  text: {
    color: 'white',
    fontWeight: '500',
  },
});