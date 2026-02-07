import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { COLORS } from '../../utils/constants';

export default function PassengerHomeScreen({ navigation }) {
  const { user, logout } = useAuth();
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Mock data - replace with real API call later
  const mockVehicles = [
    {
      id: 1,
      name: 'Bus 101',
      route: 'Downtown - Airport',
      status: 'active',
      capacity: 40,
      currentPassengers: 28,
      nextStop: 'Central Station',
      eta: '5 min',
      driver: 'John Doe',
    },
    {
      id: 2,
      name: 'Bus 202',
      route: 'University - Mall',
      status: 'active',
      capacity: 35,
      currentPassengers: 15,
      nextStop: 'University Gate',
      eta: '12 min',
      driver: 'Jane Smith',
    },
    {
      id: 3,
      name: 'Bus 303',
      route: 'Beach - City Center',
      status: 'inactive',
      capacity: 30,
      currentPassengers: 0,
      nextStop: 'Not in service',
      eta: 'N/A',
      driver: 'Mike Johnson',
    },
  ];

  useEffect(() => {
    loadVehicles();
  }, []);

  const loadVehicles = async () => {
    setLoading(true);
    try {
      // Simulate API call
      setTimeout(() => {
        setVehicles(mockVehicles);
        setLoading(false);
      }, 1000);

      // Real API call (use when backend is ready):
      // const data = await passengerAPI.getVehicles();
      // setVehicles(data);
    } catch (error) {
      Alert.alert('Error', 'Failed to load vehicles');
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadVehicles();
    setRefreshing(false);
  };

  const handleVehiclePress = (vehicle) => {
    if (vehicle.status === 'active') {
      navigation.navigate('Map', { vehicle });
    } else {
      Alert.alert('Unavailable', 'This vehicle is not currently in service');
    }
  };

  const renderVehicle = ({ item }) => {
    const isActive = item.status === 'active';
    const occupancyPercent = (item.currentPassengers / item.capacity) * 100;
    const occupancyColor =
      occupancyPercent > 80
        ? COLORS.danger
        : occupancyPercent > 50
        ? COLORS.warning
        : COLORS.success;

    return (
      <TouchableOpacity
        style={[styles.vehicleCard, !isActive && styles.vehicleCardInactive]}
        onPress={() => handleVehiclePress(item)}
        disabled={!isActive}
      >
        <View style={styles.vehicleHeader}>
          <View style={styles.vehicleNameContainer}>
            <Ionicons name="bus" size={24} color={isActive ? COLORS.primary : COLORS.gray} />
            <Text style={[styles.vehicleName, !isActive && styles.textInactive]}>
              {item.name}
            </Text>
          </View>
          <View style={[styles.statusBadge, isActive ? styles.statusActive : styles.statusInactive]}>
            <Text style={styles.statusText}>{isActive ? 'Active' : 'Offline'}</Text>
          </View>
        </View>

        <Text style={[styles.routeText, !isActive && styles.textInactive]}>{item.route}</Text>

        {isActive && (
          <>
            <View style={styles.infoRow}>
              <Ionicons name="location" size={16} color={COLORS.gray} />
              <Text style={styles.infoText}>Next: {item.nextStop}</Text>
            </View>

            <View style={styles.infoRow}>
              <Ionicons name="time" size={16} color={COLORS.gray} />
              <Text style={styles.infoText}>ETA: {item.eta}</Text>
            </View>

            <View style={styles.capacityContainer}>
              <View style={styles.capacityInfo}>
                <Ionicons name="people" size={16} color={COLORS.gray} />
                <Text style={styles.capacityText}>
                  {item.currentPassengers}/{item.capacity} passengers
                </Text>
              </View>
              <View style={styles.capacityBar}>
                <View
                  style={[
                    styles.capacityFill,
                    { width: `${occupancyPercent}%`, backgroundColor: occupancyColor },
                  ]}
                />
              </View>
            </View>
          </>
        )}
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading vehicles...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, {user?.name || 'Passenger'}!</Text>
          <Text style={styles.subtitle}>Track your ride in real-time</Text>
        </View>
        <TouchableOpacity onPress={logout} style={styles.logoutButton}>
          <Ionicons name="log-out-outline" size={24} color={COLORS.danger} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={vehicles}
        renderItem={renderVehicle}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="bus-outline" size={64} color={COLORS.gray} />
            <Text style={styles.emptyText}>No vehicles available</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.black,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.gray,
    marginTop: 4,
  },
  logoutButton: {
    padding: 8,
  },
  listContainer: {
    padding: 16,
  },
  vehicleCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  vehicleCardInactive: {
    opacity: 0.6,
  },
  vehicleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  vehicleNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  vehicleName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.black,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusActive: {
    backgroundColor: '#d1fae5',
  },
  statusInactive: {
    backgroundColor: COLORS.lightGray,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.black,
  },
  routeText: {
    fontSize: 16,
    color: COLORS.gray,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: COLORS.gray,
  },
  capacityContainer: {
    marginTop: 12,
  },
  capacityInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  capacityText: {
    fontSize: 14,
    color: COLORS.gray,
  },
  capacityBar: {
    height: 8,
    backgroundColor: COLORS.lightGray,
    borderRadius: 4,
    overflow: 'hidden',
  },
  capacityFill: {
    height: '100%',
    borderRadius: 4,
  },
  textInactive: {
    color: COLORS.gray,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.gray,
    marginTop: 12,
  },
});