import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../utils/constants';

export default function TripControlScreen({ navigation }) {
  const [tripActive, setTripActive] = useState(false);
  const [tripData, setTripData] = useState({
    vehicleName: '',
    route: '',
    capacity: '',
  });
  const [currentTrip, setCurrentTrip] = useState(null);

  const handleStartTrip = async () => {
    if (!tripData.vehicleName || !tripData.route || !tripData.capacity) {
      Alert.alert('Missing Information', 'Please fill in all fields');
      return;
    }

    Alert.alert(
      'Start Trip',
      `Start trip for ${tripData.vehicleName}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Start',
          onPress: async () => {
            try {
              // Mock start trip
              const trip = {
                id: `TRIP-${Date.now()}`,
                ...tripData,
                startTime: new Date().toLocaleTimeString(),
                status: 'active',
                passengers: 0,
              };

              setCurrentTrip(trip);
              setTripActive(true);

              Alert.alert('Success', 'Trip started successfully!', [
                {
                  text: 'OK',
                  onPress: () => navigation.navigate('Tracking'),
                },
              ]);

              // Real API call:
              // const response = await driverAPI.startTrip(tripData);
              // setCurrentTrip(response);
            } catch (error) {
              Alert.alert('Error', 'Failed to start trip');
            }
          },
        },
      ]
    );
  };

  const handleEndTrip = () => {
    Alert.alert(
      'End Trip',
      'Are you sure you want to end this trip?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'End Trip',
          style: 'destructive',
          onPress: async () => {
            try {
              // Mock end trip
              setTripActive(false);
              setCurrentTrip(null);
              setTripData({ vehicleName: '', route: '', capacity: '' });

              Alert.alert('Success', 'Trip ended successfully!');

              // Real API call:
              // await driverAPI.endTrip(currentTrip.id);
            } catch (error) {
              Alert.alert('Error', 'Failed to end trip');
            }
          },
        },
      ]
    );
  };

  const handlePauseTrip = () => {
    Alert.alert('Pause Trip', 'Trip paused. GPS tracking stopped temporarily.');
  };

  const handleResumeTrip = () => {
    Alert.alert('Resume Trip', 'Trip resumed. GPS tracking active.');
  };

  if (tripActive && currentTrip) {
    return (
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <View style={styles.statusBadge}>
            <View style={styles.activeDot} />
            <Text style={styles.statusText}>Trip Active</Text>
          </View>
        </View>

        <View style={styles.tripCard}>
          <View style={styles.tripHeader}>
            <Ionicons name="bus" size={32} color={COLORS.primary} />
            <View style={styles.tripInfo}>
              <Text style={styles.tripId}>{currentTrip.id}</Text>
              <Text style={styles.vehicleName}>{currentTrip.vehicleName}</Text>
              <Text style={styles.routeName}>{currentTrip.route}</Text>
            </View>
          </View>

          <View style={styles.tripStats}>
            <View style={styles.statItem}>
              <Ionicons name="time" size={24} color={COLORS.primary} />
              <Text style={styles.statLabel}>Started</Text>
              <Text style={styles.statValue}>{currentTrip.startTime}</Text>
            </View>

            <View style={styles.statItem}>
              <Ionicons name="people" size={24} color={COLORS.success} />
              <Text style={styles.statLabel}>Passengers</Text>
              <Text style={styles.statValue}>
                {currentTrip.passengers}/{currentTrip.capacity}
              </Text>
            </View>

            <View style={styles.statItem}>
              <Ionicons name="navigate" size={24} color={COLORS.warning} />
              <Text style={styles.statLabel}>Distance</Text>
              <Text style={styles.statValue}>12.5 km</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trip Controls</Text>

          <TouchableOpacity style={styles.controlButton} onPress={handlePauseTrip}>
            <Ionicons name="pause-circle" size={24} color={COLORS.warning} />
            <Text style={styles.controlButtonText}>Pause Trip</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.controlButton, styles.resumeButton]}
            onPress={handleResumeTrip}
          >
            <Ionicons name="play-circle" size={24} color={COLORS.success} />
            <Text style={styles.controlButtonText}>Resume Trip</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.controlButton, styles.trackingButton]}
            onPress={() => navigation.navigate('Tracking')}
          >
            <Ionicons name="navigate-circle" size={24} color={COLORS.primary} />
            <Text style={styles.controlButtonText}>View GPS Tracking</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.endButton} onPress={handleEndTrip}>
          <Ionicons name="stop-circle" size={24} color={COLORS.white} />
          <Text style={styles.endButtonText}>End Trip</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Start New Trip</Text>
        <Text style={styles.subtitle}>Fill in trip details to begin</Text>
      </View>

      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Vehicle Name</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="bus-outline" size={20} color={COLORS.gray} />
            <TextInput
              style={styles.input}
              placeholder="e.g., Bus 101"
              value={tripData.vehicleName}
              onChangeText={(text) =>
                setTripData({ ...tripData, vehicleName: text })
              }
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Route</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="map-outline" size={20} color={COLORS.gray} />
            <TextInput
              style={styles.input}
              placeholder="e.g., Downtown - Airport"
              value={tripData.route}
              onChangeText={(text) =>
                setTripData({ ...tripData, route: text })
              }
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Vehicle Capacity</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="people-outline" size={20} color={COLORS.gray} />
            <TextInput
              style={styles.input}
              placeholder="e.g., 40"
              keyboardType="numeric"
              value={tripData.capacity}
              onChangeText={(text) =>
                setTripData({ ...tripData, capacity: text })
              }
            />
          </View>
        </View>

        <View style={styles.infoCard}>
          <Ionicons name="information-circle" size={24} color={COLORS.primary} />
          <View style={styles.infoText}>
            <Text style={styles.infoTitle}>Important</Text>
            <Text style={styles.infoDescription}>
              Once you start the trip, your GPS location will be tracked and
              shared with passengers in real-time.
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.startButton} onPress={handleStartTrip}>
          <Ionicons name="play-circle" size={24} color={COLORS.white} />
          <Text style={styles.startButtonText}>Start Trip</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.white,
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.gray,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#dcfce7',
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 8,
  },
  activeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#16a34a',
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#16a34a',
  },
  tripCard: {
    backgroundColor: COLORS.white,
    margin: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  tripHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 16,
  },
  tripInfo: {
    flex: 1,
  },
  tripId: {
    fontSize: 12,
    color: COLORS.gray,
    marginBottom: 4,
  },
  vehicleName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 2,
  },
  routeName: {
    fontSize: 16,
    color: COLORS.gray,
  },
  tripStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.black,
    marginTop: 2,
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 16,
  },
  controlButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  resumeButton: {
    borderWidth: 2,
    borderColor: COLORS.success,
  },
  trackingButton: {
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  controlButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.black,
  },
  endButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.danger,
    borderRadius: 12,
    padding: 16,
    margin: 16,
    gap: 8,
  },
  endButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  form: {
    padding: 16,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.black,
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    gap: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: COLORS.black,
    paddingVertical: 14,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 16,
    gap: 12,
  },
  infoText: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: 4,
  },
  infoDescription: {
    fontSize: 13,
    color: COLORS.gray,
    lineHeight: 18,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.success,
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
    gap: 8,
  },
  startButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.white,
  },
});