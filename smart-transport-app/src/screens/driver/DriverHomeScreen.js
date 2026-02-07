import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { COLORS } from '../../utils/constants';

export default function DriverHomeScreen({ navigation }) {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentTrip, setCurrentTrip] = useState(null);

  // Mock data
  const mockStats = {
    todayTrips: 5,
    totalPassengers: 142,
    totalDistance: '87.5 km',
    earnings: '$245.00',
    rating: 4.8,
    onTimeRate: '95%',
  };

  const mockCurrentTrip = {
    id: 'TRIP-2024-001',
    vehicleName: 'Bus 101',
    route: 'Downtown - Airport',
    startTime: '08:30 AM',
    currentPassengers: 28,
    capacity: 40,
    status: 'active',
  };

  useEffect(() => {
    loadDriverStats();
  }, []);

  const loadDriverStats = async () => {
    setLoading(true);
    try {
      setTimeout(() => {
        setStats(mockStats);
        setCurrentTrip(mockCurrentTrip);
        setLoading(false);
      }, 1000);

      // Real API call:
      // const data = await driverAPI.getStats();
      // setStats(data);
    } catch (error) {
      Alert.alert('Error', 'Failed to load stats');
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading dashboard...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome back,</Text>
          <Text style={styles.driverName}>{user?.name || 'Driver'}!</Text>
        </View>
        <TouchableOpacity onPress={logout} style={styles.logoutButton}>
          <Ionicons name="log-out-outline" size={24} color={COLORS.danger} />
        </TouchableOpacity>
      </View>

      {/* Current Trip Card */}
      {currentTrip && (
        <View style={styles.currentTripCard}>
          <View style={styles.tripHeader}>
            <Ionicons name="bus" size={24} color={COLORS.primary} />
            <Text style={styles.tripTitle}>Current Trip</Text>
            <View style={styles.activeBadge}>
              <View style={styles.activeDot} />
              <Text style={styles.activeText}>Active</Text>
            </View>
          </View>

          <Text style={styles.vehicleName}>{currentTrip.vehicleName}</Text>
          <Text style={styles.routeName}>{currentTrip.route}</Text>

          <View style={styles.tripStats}>
            <View style={styles.tripStat}>
              <Ionicons name="time-outline" size={20} color={COLORS.gray} />
              <Text style={styles.tripStatLabel}>Started</Text>
              <Text style={styles.tripStatValue}>{currentTrip.startTime}</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.tripStat}>
              <Ionicons name="people-outline" size={20} color={COLORS.gray} />
              <Text style={styles.tripStatLabel}>Passengers</Text>
              <Text style={styles.tripStatValue}>
                {currentTrip.currentPassengers}/{currentTrip.capacity}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.manageButton}
            onPress={() => navigation.navigate('Trip')}
          >
            <Text style={styles.manageButtonText}>Manage Trip</Text>
            <Ionicons name="arrow-forward" size={20} color={COLORS.white} />
          </TouchableOpacity>
        </View>
      )}

      {/* Today's Stats */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Today's Performance</Text>
        <Ionicons name="calendar-outline" size={20} color={COLORS.gray} />
      </View>

      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: '#dbeafe' }]}>
            <Ionicons name="repeat" size={24} color="#2563eb" />
          </View>
          <Text style={styles.statValue}>{stats.todayTrips}</Text>
          <Text style={styles.statLabel}>Trips</Text>
        </View>

        <View style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: '#dcfce7' }]}>
            <Ionicons name="people" size={24} color="#16a34a" />
          </View>
          <Text style={styles.statValue}>{stats.totalPassengers}</Text>
          <Text style={styles.statLabel}>Passengers</Text>
        </View>

        <View style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: '#fef3c7' }]}>
            <Ionicons name="navigate" size={24} color="#ca8a04" />
          </View>
          <Text style={styles.statValue}>{stats.totalDistance}</Text>
          <Text style={styles.statLabel}>Distance</Text>
        </View>

        <View style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: '#fce7f3' }]}>
            <Ionicons name="cash" size={24} color="#be185d" />
          </View>
          <Text style={styles.statValue}>{stats.earnings}</Text>
          <Text style={styles.statLabel}>Earnings</Text>
        </View>
      </View>

      {/* Performance Metrics */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Performance Metrics</Text>
      </View>

      <View style={styles.metricsCard}>
        <View style={styles.metricRow}>
          <View style={styles.metricInfo}>
            <Ionicons name="star" size={20} color="#fbbf24" />
            <Text style={styles.metricLabel}>Rating</Text>
          </View>
          <View style={styles.metricValue}>
            <Text style={styles.metricNumber}>{stats.rating}</Text>
            <Text style={styles.metricUnit}>/5.0</Text>
          </View>
        </View>

        <View style={styles.metricDivider} />

        <View style={styles.metricRow}>
          <View style={styles.metricInfo}>
            <Ionicons name="checkmark-circle" size={20} color="#10b981" />
            <Text style={styles.metricLabel}>On-Time Rate</Text>
          </View>
          <Text style={styles.metricNumber}>{stats.onTimeRate}</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
      </View>

      <View style={styles.actionsGrid}>
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate('Trip')}
        >
          <Ionicons name="play-circle" size={32} color={COLORS.primary} />
          <Text style={styles.actionText}>Start Trip</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate('Tracking')}
        >
          <Ionicons name="navigate-circle" size={32} color={COLORS.success} />
          <Text style={styles.actionText}>GPS Tracking</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard}>
          <Ionicons name="document-text" size={32} color={COLORS.warning} />
          <Text style={styles.actionText}>Trip History</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard}>
          <Ionicons name="settings" size={32} color={COLORS.gray} />
          <Text style={styles.actionText}>Settings</Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: 20 }} />
    </ScrollView>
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
  },
  greeting: {
    fontSize: 16,
    color: COLORS.gray,
  },
  driverName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.black,
    marginTop: 2,
  },
  logoutButton: {
    padding: 8,
  },
  currentTripCard: {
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
    marginBottom: 12,
    gap: 8,
  },
  tripTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.gray,
    flex: 1,
  },
  activeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#dcfce7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#16a34a',
  },
  activeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#16a34a',
  },
  vehicleName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 4,
  },
  routeName: {
    fontSize: 16,
    color: COLORS.gray,
    marginBottom: 16,
  },
  tripStats: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  tripStat: {
    flex: 1,
    alignItems: 'center',
  },
  tripStatLabel: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 4,
  },
  tripStatValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.black,
    marginTop: 2,
  },
  divider: {
    width: 1,
    backgroundColor: COLORS.lightGray,
    marginHorizontal: 16,
  },
  manageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    padding: 14,
    gap: 8,
  },
  manageButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.white,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.black,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    gap: 12,
  },
  statCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    width: '47%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: COLORS.gray,
  },
  metricsCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metricInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  metricLabel: {
    fontSize: 16,
    color: COLORS.gray,
  },
  metricValue: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  metricNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.black,
  },
  metricUnit: {
    fontSize: 14,
    color: COLORS.gray,
  },
  metricDivider: {
    height: 1,
    backgroundColor: COLORS.lightGray,
    marginVertical: 12,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    gap: 12,
  },
  actionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    width: '47%',
    height: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.black,
    marginTop: 8,
    textAlign: 'center',
  },
});