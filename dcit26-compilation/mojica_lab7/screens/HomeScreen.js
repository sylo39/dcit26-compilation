import React, { useEffect, useState } from 'react';
import {View, Text, Image, TouchableOpacity, ActivityIndicator, StyleSheet, } from 'react-native';

const API_URL = 'https://randomuser.me/api';

export default function HomeScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const fetchUser = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const json = await response.json();
      setUser(json.results[0]);
    } catch (e) {
      setError('Could not load a user. Check your connection.');
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color="#4CAF50" />
      ) : error ? (
        <Text style={styles.error}>{error}</Text>
      ) : (
        user && (
          <>
            <TouchableOpacity
              onPress={() => navigation.navigate('Profile', { user })}
            >
              <Image
                source={{ uri: user.picture.large }}
                style={styles.picture}
              />
            </TouchableOpacity>
            <Text style={styles.name}>
              {user.name.first} {user.name.last}
            </Text>
          </>
        )
      )}
      <TouchableOpacity
        style={[styles.greenButton, loading && styles.buttonDisabled]}
        onPress={fetchUser}
        disabled={loading}
      >
        <Text style={styles.greenButtonText}>RANDOM USER</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  picture: {
    width: 190,
    height: 190,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 8,
  },
  greenButton: {
    marginTop: 20,
    backgroundColor: '#4CAF50',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 4,
    elevation: 3, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  greenButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  error: {
    color: '#c62828',
    marginBottom: 12,
    textAlign: 'center',
    paddingHorizontal: 24,
  },
});