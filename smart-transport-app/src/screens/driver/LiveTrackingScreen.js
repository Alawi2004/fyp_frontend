import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { COLORS } from '../../utils/constants';

export default function LiveTrackingScreen() {
  const [region, setRegion] = useState({
    latitude: 33.8938,
    longitude: 35.5018,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  });
  const [currentLocation, setCurrentLocation] = useState(null);
  const [tracking, setTracking] = useState(false);
  const [loading, setLoading] = useState(true);
  const [routePath, setRoutePath] = useState([]);
  const [stats, setStats] = useState({
    distance: 0,
    duration: 0,
    speed: 0,
  });

  useEffect(() => {
    requestLocationPermission();
  }, []);

  useEffect(() => {
    let locationSubscription;

    if (tracking) {
      startTracking();
    }

    return () => {
      if (locationSubscription) {
        locationSubscription.remove();
      }
    };
  }, [tracking]);

  const requestLocationPermission = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Location permission is required for GPS tracking');
        setLoading(false);
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const coords = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      };

      setCurrentLocation(coords);
      setRegion({
        ...coords,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
      setLoading(false);
    } catch (error) {
      console.error('Error getting location:', error);
      Alert.alert('Error', 'Failed to get location');
      setLoading(false);
    }
  };

  const startTracking = async () => {
    try {
      const { status: bgStatus } = await Location.requestBackgroundPermissionsAsync();
      
      const subscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          distanceInterval: 10, // Update every 10 meters
          timeInterval: 5000, // Update every 5 seconds
        },
        (location) => {
          const coords = {
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
          };

          setCurrentLocation(coords);
          setRoutePath((prev) => [...prev, coords]);

          // Update stats
          setStats({
            distance: (location.coords.speed * 3.6 || 0).toFixed(1), // km/h
            duration: stats.duration + 5,
            speed: (location.coords.speed * 3.6 || 0).toFixed(0),
          });

          // Send location to backend
          sendLocationToBackend(coords);
        }
      );

      return subscription;
    } catch (error) {
      console.error('Error starting tracking:', error);
      Alert.alert('Error', 'Failed to start GPS tracking');
    }
  };

  const sendLocationToBackend = async (coords) => {
    try {
      // Mock API call - replace with real one
      console.log('Sending location:', coords);

      // Real API call:
      // await driverAPI.updateLocation(coords.latitude, coords.longitude);
    } catch (error) {
      console.error('Error sending location:', error);
    }
  };

  const toggleTracking = () => {
    if (tracking) {
      Alert.alert(
        'Stop Tracking',
        'Are you sure you want to stop GPS tracking?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Stop',
            style: 'destructive',
            onPress: () => setTracking(false),
          },
        ]
      );
    } else {
      setTracking(true);
      Alert.alert('Tracking Started', 'Your location is now being tracked and shared');
    }
  };

  const centerOnLocation = () => {
    if (currentLocation) {
      setRegion({
        latitude: currentLocation.latitude,
        longitude: currentLocation.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Initializing GPS...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        region={region}
        onRegionChangeComplete={setRegion}
        showsUserLocation
        showsMyLocationButton={false}
        followsUserLocation={tracking}
      >
        {/* Current Location Marker */}
        {currentLocation && (
          <Marker coordinate={currentLocation} title="Your Location">
            <View style={styles.driverMarker}>
              <Ionicons name="navigate" size={24} color={COLORS.white} />
            </View>
          </Marker>
        )}

        {/* Route Path */}
        {routePath.length > 1 && (
          <Polyline
            coordinates={routePath}
            strokeColor={COLORS.primary}
            strokeWidth={4}
          />
        )}
      </MapView>

      {/* Stats Card */}
      <View style={styles.statsCard}>
        <View style={styles.statItem}>
          <Ionicons name="speedometer" size={20} color={COLORS.primary} />
          <Text style={styles.statValue}>{stats.speed}</Text>
          <Text style={styles.statLabel}>km/h</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.statItem}>
          <Ionicons name="navigate" size={20} color={COLORS.success} />
          <Text style={styles.statValue}>{stats.distance}</Text>
          <Text style={styles.statLabel}>km</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.statItem}>
          <Ionicons name="time" size={20} color={COLORS.warning} />
          <Text style={styles.statValue}>{Math.floor(stats.duration / 60)}</Text>
          <Text style={styles.statLabel}>min</Text>
        </View>
      </View>

      {/* Tracking Status */}
      <View style={styles.statusCard}>
        <View style={styles.statusHeader}>
          <View style={[styles.statusDot, tracking && styles.statusDotActive]} />
          <Text style={styles.statusText}>
            {tracking ? 'GPS Tracking Active' : 'GPS Tracking Inactive'}
          </Text>
        </View>
        {tracking && (
          <Text style={styles.statusSubtext}>
            Location updated every 5 seconds
          </Text>
        )}
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        <TouchableOpacity style={styles.centerButton} onPress={centerOnLocation}>
          <Ionicons name="locate" size={24} color={COLORS.primary} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.trackingButton,
            tracking ? styles.trackingButtonActive : styles.trackingButtonInactive,
          ]}
          onPress={toggleTracking}
        >
          <Ionicons
            name={tracking ? 'stop-circle' : 'play-circle'}
            size={28}
            color={COLORS.white}
          />
          <Text style={styles.trackingButtonText}>
            {tracking ? 'Stop Tracking' : 'Start Tracking'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: COLORS.gray,
  },
  map: {
    flex: 1,
  },
  driverMarker: {
    backgroundColor: COLORS.success,
    borderRadius: 25,
    padding: 10,
    borderWidth: 3,
    borderColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  statsCard: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.black,
    marginTop: 4,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 2,
  },
  divider: {
    width: 1,
    backgroundColor: COLORS.lightGray,
  },
  statusCard: {
    position: 'absolute',
    top: 110,
    left: 20,
    right: 20,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.gray,
  },
  statusDotActive: {
    backgroundColor: COLORS.success,
  },
  statusText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.black,
  },
  statusSubtext: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 4,
    marginLeft: 18,
  },
  controls: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    gap: 12,
  },
  centerButton: {
    alignSelf: 'flex-end',
    backgroundColor: COLORS.white,
    borderRadius: 25,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  trackingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    padding: 18,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  trackingButtonActive: {
    backgroundColor: COLORS.danger,
  },
  trackingButtonInactive: {
    backgroundColor: COLORS.success,
  },
  trackingButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.white,
  },
});