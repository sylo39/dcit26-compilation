import React from 'react';
import { ScrollView, View, Text, Image, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

function Section({ icon, title, children }) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <FontAwesome name={icon} size={18} color="#757575" />
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

function Row({ label, value }) {
  return (
    <Text style={styles.row}>
      <Text style={styles.label}>{label}: </Text>
      {value}
    </Text>
  );
}

export default function ProfileScreen({ route }) {
  const { user } = route.params;
  const { name, location, dob, registered, login, id } = user;

  const fullName = `${name.title} ${name.first} ${name.last}`;
  const address =
    `${location.street.number} ${location.street.name}, ` +
    `${location.city}, ${location.state}, ${location.country} ${location.postcode}`;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.header}>
        <Image source={{ uri: user.picture.large }} style={styles.picture} />
        <Text style={styles.name}>{fullName}</Text>
        <Text style={styles.username}>@{login.username}</Text>
      </View>

      <Section icon="user" title="About">
        <Row label="Age" value={dob.age} />
        <Row label="Birthday" value={new Date(dob.date).toDateString()} />
        <Row label="Gender" value={user.gender} />
        <Row label="Nationality" value={user.nat} />
        <Row label="Address" value={address} />
        <Row
          label="Coordinates"
          value={`${location.coordinates.latitude}, ${location.coordinates.longitude}`}
        />
        <Row
          label="Timezone"
          value={`${location.timezone.offset} (${location.timezone.description})`}
        />
      </Section>

      <Section icon="envelope" title="Contact">
        <Row label="Email" value={user.email} />
        <Row label="Phone" value={user.phone} />
        <Row label="Cell" value={user.cell} />
      </Section>

      <Section icon="ellipsis-h" title="Other">
        <Row label="Username" value={login.username} />
        <Row label="UUID" value={login.uuid} />
        <Row
          label="ID"
          value={id.value ? `${id.name} ${id.value}` : 'N/A'}
        />
        <Row
          label="Date registered"
          value={new Date(registered.date).toDateString()}
        />
        <Row label="Years registered" value={registered.age} />
      </Section>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 16,
  },
  picture: {
    width: 140,
    height: 140,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 8,
  },
  username: {
    fontSize: 14,
    color: '#757575',
    marginTop: 2,
  },
  section: {
    marginTop: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#d6d6d6',
    paddingBottom: 4,
    marginBottom: 6,
  },
  sectionTitle: {
    fontSize: 18,
    color: '#757575',
    marginLeft: 8,
  },
  row: {
    fontSize: 15,
    lineHeight: 22,
    color: '#212121',
  },
  label: {
    fontWeight: '600',
  },
});
