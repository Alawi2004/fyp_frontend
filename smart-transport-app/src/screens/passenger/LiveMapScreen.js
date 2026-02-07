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

export default function LiveMapScreen({ route }) {
  const vehicle = route?.params?.vehicle;
  const [region, setRegion] = useState({
    latitude: 33.8938, // Beirut coordinates
    longitude: 35.5018,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  });
  const [userLocation, setUserLocation] = useState(null);
  const [vehicleLocation, setVehicleLocation] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock vehicle location (simulate real-time updates)
  const mockVehicleLocation = {
    latitude: 33.8938,
    longitude: 35.5018,
  };

  // Mock route points
  const routeCoordinates = [
    { latitude: 33.8938, longitude: 35.5018 },
    { latitude: 33.8958, longitude: 35.5038 },
    { latitude: 33.8978, longitude: 35.5058 },
    { latitude: 33.8998, longitude: 35.5078 },
  ];

  useEffect(() => {
    getUserLocation();
    startVehicleTracking();
  }, []);

  const getUserLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Location permission is required');
        setLoading(false);
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      setUserLocation({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });
      setLoading(false);
    } catch (error) {
      console.error('Error getting location:', error);
      setLoading(false);
    }
  };

  const startVehicleTracking = () => {
    // Simulate real-time vehicle updates
    setVehicleLocation(mockVehicleLocation);

    // Update vehicle location every 5 seconds (mock)
    const interval = setInterval(() => {
      setVehicleLocation((prev) => ({
        latitude: prev.latitude + 0.0001,
        longitude: prev.longitude + 0.0001,
      }));
    }, 5000);

    return () => clearInterval(interval);
  };

  const centerOnVehicle = () => {
    if (vehicleLocation) {
      setRegion({
        latitude: vehicleLocation.latitude,
        longitude: vehicleLocation.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    }
  };

  const centerOnUser = () => {
    if (userLocation) {
      setRegion({
        latitude: userLocation.latitude,
        longitude: userLocation.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading map...</Text>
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
      >
        {/* Vehicle Marker */}
        {vehicleLocation && (
          <Marker
            coordinate={vehicleLocation}
            title={vehicle?.name || 'Vehicle'}
            description={`ETA: ${vehicle?.eta || 'N/A'}`}
          >
            <View style={styles.vehicleMarker}>
              <Ionicons name="bus" size={24} color={COLORS.white} />
            </View>
          </Marker>
        )}

        {/* Route Line */}
        <Polyline
          coordinates={routeCoordinates}
          strokeColor={COLORS.primary}
          strokeWidth={4}
        />

        {/* Stop Markers */}
        {routeCoordinates.map((coord, index) => (
          <Marker
            key={index}
            coordinate={coord}
            title={`Stop ${index + 1}`}
          >
            <View style={styles.stopMarker}>
              <Text style={styles.stopNumber}>{index + 1}</Text>
            </View>
          </Marker>
        ))}
      </MapView>

      {/* Vehicle Info Card */}
      {vehicle && (
        <View style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <View>
              <Text style={styles.vehicleName}>{vehicle.name}</Text>
              <Text style={styles.routeName}>{vehicle.route}</Text>
            </View>
            <View style={styles.etaBadge}>
              <Ionicons name="time-outline" size={16} color={COLORS.white} />
              <Text style={styles.etaText}>{vehicle.eta}</Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="location" size={16} color={COLORS.gray} />
            <Text style={styles.infoText}>Next: {vehicle.nextStop}</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="people" size={16} color={COLORS.gray} />
            <Text style={styles.infoText}>
              {vehicle.currentPassengers}/{vehicle.capacity} passengers
            </Text>
          </View>
        </View>
      )}

      {/* Control Buttons */}
      <View style={styles.controls}>
        <TouchableOpacity style={styles.controlButton} onPress={centerOnVehicle}>
          <Ionicons name="bus" size={24} color={COLORS.primary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.controlButton} onPress={centerOnUser}>
          <Ionicons name="locate" size={24} color={COLORS.primary} />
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
  vehicleMarker: {
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    padding: 8,
    borderWidth: 3,
    borderColor: COLORS.white,
  },
  stopMarker: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  stopNumber: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  infoCard: {
    position: 'absolute',
    bottom: 20,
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
  infoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  vehicleName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.black,
  },
  routeName: {
    fontSize: 14,
    color: COLORS.gray,
    marginTop: 2,
  },
  etaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 4,
  },
  etaText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  infoText: {
    fontSize: 14,
    color: COLORS.gray,
  },
  controls: {
    position: 'absolute',
    right: 20,
    top: 20,
    gap: 12,
  },
  controlButton: {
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
});