import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const TutorCard = ({ tutor, onPress }) => {
  // Assurez-vous que tutor.user existe avant d'accéder à ses propriétés
  const username = tutor.user ? tutor.user.username : 'N/A';
  const subjects = tutor.subjects ? tutor.subjects.map(s => s.name).join(', ') : 'No subjects';

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{username}</Text>
        <Text style={styles.subject}>{subjects}</Text>
        <Text style={styles.rating}>⭐ {tutor.rating} / 5</Text>
      </View>
      <View style={styles.rateContainer}>
        <Text style={styles.rate}>{tutor.hourly_rate}€/hr</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 15,
    marginVertical: 8,
    backgroundColor: '#fff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
  },
  infoContainer: {
    flex: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A237E',
  },
  subject: {
    fontSize: 14,
    color: '#FF9800',
    marginVertical: 4,
  },
  rating: {
    fontSize: 14,
    color: '#555',
  },
  rateContainer: {
    flex: 1,
    alignItems: 'flex-end',
  },
  rate: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
});

export default TutorCard;
