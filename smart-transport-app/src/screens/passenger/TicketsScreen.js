import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
  Alert,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../utils/constants';

export default function TicketsScreen() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [showQR, setShowQR] = useState(false);

  // Mock tickets data
  const mockTickets = [
    {
      id: 'TKT-2024-001',
      vehicleName: 'Bus 101',
      route: 'Downtown - Airport',
      date: '2024-01-28',
      time: '10:30 AM',
      seat: 'A12',
      price: '$5.00',
      status: 'active',
      boardingPoint: 'Central Station',
      destination: 'Airport Terminal 1',
    },
    {
      id: 'TKT-2024-002',
      vehicleName: 'Bus 202',
      route: 'University - Mall',
      date: '2024-01-27',
      time: '02:15 PM',
      seat: 'B08',
      price: '$3.50',
      status: 'used',
      boardingPoint: 'University Gate',
      destination: 'City Mall',
    },
    {
      id: 'TKT-2024-003',
      vehicleName: 'Bus 303',
      route: 'Beach - City Center',
      date: '2024-01-29',
      time: '08:00 AM',
      seat: 'C15',
      price: '$4.00',
      status: 'active',
      boardingPoint: 'Beach Resort',
      destination: 'City Center Plaza',
    },
  ];

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = async () => {
    setLoading(true);
    try {
      setTimeout(() => {
        setTickets(mockTickets);
        setLoading(false);
      }, 1000);

      // Real API call (use when backend is ready):
      // const data = await passengerAPI.getTickets();
      // setTickets(data);
    } catch (error) {
      Alert.alert('Error', 'Failed to load tickets');
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadTickets();
    setRefreshing(false);
  };

  const handleShowQR = (ticket) => {
    if (ticket.status === 'active') {
      setSelectedTicket(ticket);
      setShowQR(true);
    } else {
      Alert.alert('Ticket Used', 'This ticket has already been used');
    }
  };

  const renderTicket = ({ item }) => {
    const isActive = item.status === 'active';

    return (
      <TouchableOpacity
        style={[styles.ticketCard, !isActive && styles.ticketCardUsed]}
        onPress={() => handleShowQR(item)}
      >
        <View style={styles.ticketHeader}>
          <View style={styles.ticketIcon}>
            <Ionicons name="ticket" size={24} color={isActive ? COLORS.primary : COLORS.gray} />
          </View>
          <View style={styles.ticketInfo}>
            <Text style={[styles.ticketId, !isActive && styles.textMuted]}>{item.id}</Text>
            <Text style={[styles.vehicleName, !isActive && styles.textMuted]}>
              {item.vehicleName}
            </Text>
          </View>
          <View style={[styles.statusBadge, isActive ? styles.statusActive : styles.statusUsed]}>
            <Text style={styles.statusText}>{isActive ? 'Active' : 'Used'}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.ticketDetails}>
          <View style={styles.detailRow}>
            <Ionicons name="location" size={16} color={COLORS.gray} />
            <Text style={styles.detailLabel}>Route:</Text>
            <Text style={styles.detailValue}>{item.route}</Text>
          </View>

          <View style={styles.detailRow}>
            <Ionicons name="calendar" size={16} color={COLORS.gray} />
            <Text style={styles.detailLabel}>Date:</Text>
            <Text style={styles.detailValue}>{item.date}</Text>
          </View>

          <View style={styles.detailRow}>
            <Ionicons name="time" size={16} color={COLORS.gray} />
            <Text style={styles.detailLabel}>Time:</Text>
            <Text style={styles.detailValue}>{item.time}</Text>
          </View>

          <View style={styles.detailRow}>
            <Ionicons name="person" size={16} color={COLORS.gray} />
            <Text style={styles.detailLabel}>Seat:</Text>
            <Text style={styles.detailValue}>{item.seat}</Text>
          </View>

          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Price:</Text>
            <Text style={styles.priceValue}>{item.price}</Text>
          </View>
        </View>

        {isActive && (
          <TouchableOpacity style={styles.qrButton} onPress={() => handleShowQR(item)}>
            <Ionicons name="qr-code" size={20} color={COLORS.white} />
            <Text style={styles.qrButtonText}>Show QR Code</Text>
          </TouchableOpacity>
        )}
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading tickets...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={tickets}
        renderItem={renderTicket}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="ticket-outline" size={64} color={COLORS.gray} />
            <Text style={styles.emptyText}>No tickets found</Text>
            <Text style={styles.emptySubtext}>Book a ride to get started</Text>
          </View>
        }
      />

      {/* QR Code Modal */}
      <Modal visible={showQR} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.qrModal}>
            <TouchableOpacity style={styles.closeButton} onPress={() => setShowQR(false)}>
              <Ionicons name="close" size={28} color={COLORS.black} />
            </TouchableOpacity>

            <Text style={styles.modalTitle}>Scan Ticket</Text>
            <Text style={styles.modalSubtitle}>{selectedTicket?.id}</Text>

            <View style={styles.qrContainer}>
              <QRCode
                value={JSON.stringify({
                  ticketId: selectedTicket?.id,
                  vehicleName: selectedTicket?.vehicleName,
                  date: selectedTicket?.date,
                  seat: selectedTicket?.seat,
                })}
                size={220}
                backgroundColor={COLORS.white}
                color={COLORS.black}
              />
            </View>

            <View style={styles.ticketSummary}>
              <Text style={styles.summaryText}>
                <Text style={styles.summaryLabel}>Vehicle: </Text>
                {selectedTicket?.vehicleName}
              </Text>
              <Text style={styles.summaryText}>
                <Text style={styles.summaryLabel}>Date: </Text>
                {selectedTicket?.date} at {selectedTicket?.time}
              </Text>
              <Text style={styles.summaryText}>
                <Text style={styles.summaryLabel}>Seat: </Text>
                {selectedTicket?.seat}
              </Text>
            </View>

            <Text style={styles.instructionText}>
              Show this QR code to the driver when boarding
            </Text>
          </View>
        </View>
      </Modal>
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
  listContainer: {
    padding: 16,
  },
  ticketCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  ticketCardUsed: {
    opacity: 0.7,
  },
  ticketHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  ticketIcon: {
    marginRight: 12,
  },
  ticketInfo: {
    flex: 1,
  },
  ticketId: {
    fontSize: 12,
    color: COLORS.gray,
    marginBottom: 2,
  },
  vehicleName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.black,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusActive: {
    backgroundColor: '#d1fae5',
  },
  statusUsed: {
    backgroundColor: COLORS.lightGray,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.black,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.lightGray,
    marginVertical: 12,
  },
  ticketDetails: {
    gap: 10,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailLabel: {
    fontSize: 14,
    color: COLORS.gray,
    marginLeft: 4,
  },
  detailValue: {
    fontSize: 14,
    color: COLORS.black,
    flex: 1,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
  },
  priceLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.gray,
  },
  priceValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  qrButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    padding: 12,
    marginTop: 12,
    gap: 8,
  },
  qrButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.white,
  },
  textMuted: {
    color: COLORS.gray,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.gray,
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: COLORS.gray,
    marginTop: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  qrModal: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 24,
    width: '85%',
    maxWidth: 400,
    alignItems: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 1,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 4,
  },
  modalSubtitle: {
    fontSize: 14,
    color: COLORS.gray,
    marginBottom: 24,
  },
  qrContainer: {
    padding: 20,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    marginBottom: 20,
  },
  ticketSummary: {
    width: '100%',
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    gap: 8,
  },
  summaryText: {
    fontSize: 14,
    color: COLORS.black,
  },
  summaryLabel: {
    fontWeight: '600',
    color: COLORS.gray,
  },
  instructionText: {
    fontSize: 12,
    color: COLORS.gray,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});