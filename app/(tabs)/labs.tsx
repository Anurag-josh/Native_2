import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, Dimensions } from 'react-native';
import { MapPin, Phone, Clock, Star, Search } from 'lucide-react-native';
import * as Location from 'expo-location';
import { WebView } from 'react-native-webview';
import { Header } from '@/components/Header';

interface Lab {
  id: string;
  name: string;
  address: string;
  phone: string;
  rating: number;
  distance: string;
  hours: string;
  services: string[];
  lat?: number;
  lng?: number;
}

export default function LabsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [labs, setLabs] = useState<Lab[]>([]);

  const sampleLabs: Lab[] = [
    {
      id: '1',
      name: 'GreenTech Soil Analysis',
      address: '123 Garden Street, Green Valley',
      phone: '+1 (555) 123-4567',
      rating: 4.8,
      distance: '2.3 km',
      hours: 'Mon-Fri 9AM-6PM',
      services: ['NPK Testing', 'pH Analysis', 'Organic Matter'],
      lat: 37.78825,
      lng: -122.4324,
    },
    {
      id: '2',
      name: 'Plant Health Laboratory',
      address: '456 Farm Road, Botanical District',
      phone: '+1 (555) 987-6543',
      rating: 4.6,
      distance: '3.7 km',
      hours: 'Mon-Sat 8AM-7PM',
      services: ['Full Soil Panel', 'Micronutrient Analysis', 'Contamination Check'],
      lat: 37.78925,
      lng: -122.4224,
    },
    {
      id: '3',
      name: 'EcoSoil Testing Center',
      address: '789 Organic Lane, Nature Park',
      phone: '+1 (555) 456-7890',
      rating: 4.9,
      distance: '5.1 km',
      hours: 'Tue-Sun 10AM-5PM',
      services: ['Organic Certification', 'Heavy Metal Testing', 'Fertility Assessment'],
      lat: 37.79025,
      lng: -122.4124,
    },
  ];

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Location permission is needed to find nearby labs');
        return;
      }

      let currentLoc = await Location.getCurrentPositionAsync({});
      setLocation(currentLoc);
      setLabs(sampleLabs); // In real app, fetch/filter labs using currentLoc
    })();
  }, []);

  const filteredLabs = labs.filter(
    (lab) =>
      lab.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lab.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Build Google Maps embed URL
  const mapUrl =
    location
      ? `https://www.google.com/maps/@${location.coords.latitude},${location.coords.longitude},14z`
      : 'https://www.google.com/maps';

  return (
    <View style={styles.container}>
      <Header />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Find Soil Testing Labs</Text>
        <Text style={styles.subtitle}>
          Connect with certified labs near you for comprehensive soil analysis
        </Text>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Search size={20} color="#4e9750" />
            <TextInput
              style={styles.searchInput}
              placeholder="Enter your address or search labs"
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholderTextColor="#4e9750"
            />
          </View>
        </View>

        {/* Map Section */}
        <WebView
          source={{ uri: mapUrl }}
          style={styles.map}
        />

        {/* Labs List */}
        <View style={styles.labsList}>
          {filteredLabs.map((lab) => (
            <TouchableOpacity
              key={lab.id}
              style={styles.labCard}
              activeOpacity={0.8}
              onPress={() =>
                Alert.alert('Contact Lab', `Call ${lab.name}?`, [
                  { text: 'Cancel', style: 'cancel' },
                  { text: 'Call', onPress: () => console.log('Calling lab...') },
                ])
              }
            >
              <View style={styles.labHeader}>
                <Text style={styles.labName}>{lab.name}</Text>
                <View style={styles.ratingContainer}>
                  <Star size={16} color="#fbbf24" fill="#fbbf24" />
                  <Text style={styles.ratingText}>{lab.rating}</Text>
                </View>
              </View>

              <View style={styles.labInfo}>
                <View style={styles.infoRow}>
                  <MapPin size={16} color="#4e9750" />
                  <Text style={styles.infoText}>{lab.address}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Phone size={16} color="#4e9750" />
                  <Text style={styles.infoText}>{lab.phone}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Clock size={16} color="#4e9750" />
                  <Text style={styles.infoText}>{lab.hours}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0e1b0e' }, // changed to dark green
  content: { flex: 1, padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#ffffff', marginBottom: 8 }, // text white for contrast
  subtitle: { fontSize: 16, color: '#d1d5db', marginBottom: 24, lineHeight: 24 }, // light gray text
  searchContainer: { marginBottom: 24 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#566555',
    gap: 12,
  },
  searchInput: { flex: 1, fontSize: 16, color: '#0e1b0e' },
  map: {
    width: Dimensions.get('window').width - 40,
    height: 250,
    borderRadius: 16,
    marginBottom: 24,
    alignSelf: 'center',
  },
  labsList: { gap: 16 },
  labCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#566555',
    elevation: 2,
  },
  labHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  labName: { fontSize: 18, fontWeight: 'bold', color: '#0e1b0e', flex: 1 },
  ratingContainer: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  ratingText: { fontSize: 14, color: '#0e1b0e' },
  labInfo: { gap: 8, marginBottom: 12 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  infoText: { fontSize: 14, color: '#4e9750', flex: 1 },
  bottomSpacing: { height: 100 },
});
