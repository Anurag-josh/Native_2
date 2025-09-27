import React, { useState, useMemo } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  FlatList, 
  SafeAreaView, 
  Modal, 
  TextInput,
  StyleSheet,
  StatusBar
} from 'react-native';
import { Leaf, MapPin, Store, Calendar, Search, X, ChevronDown } from 'lucide-react-native';

// --- DATA (Unchanged) ---
const crops = [
  'Arecanut(Betelnut/Supari)','Banana','Banana - Green','Bhindi(Ladies Finger)','Bitter gourd','Black pepper','Brinjal','Cabbage','Cardamum','Carrot','Cashewnut','Cauliflower','Coconut','Coffee','Colacasia','Cowpea(Veg)','Cucumber','Elephant Yam (Suran)','Garlic','Ginger(Green)','Green Chilli','Jack Fruit','Mango','Onion','Paddy(Dhan)(Common)','Papaya','Pineapple','Potato','Pumpkin','Rubber','Snakeguard','Tapioca','Tea','Tomato','Turmeric'
];
const districts = [
  'Alappuzha','Ernakulam','Idukki','Kannur','Kasaragod','Kollam','Kottayam','Kozhikode','Malappuram','Palakkad','Pathanamthitta','Thiruvananthapuram','Thrissur','Wayanad'
];
const marketData = [
  { commodity: "Coconut", state: "Kerala", district: "Thrissur", market: "Thrissur Market", arrival_date: "26/09/2025", min_price: "3100", max_price: "3450", modal_price: "3300" },
  { commodity: "Rice", state: "Kerala", district: "Palakkad", market: "Palakkad APMC", arrival_date: "26/09/2025", min_price: "2400", max_price: "2700", modal_price: "2550" },
  { commodity: "Black Pepper", state: "Kerala", district: "Idukki", market: "Kattappana Spice Market", arrival_date: "26/09/2025", min_price: "58000", max_price: "62000", modal_price: "60500" },
  { commodity: "Rubber", state: "Kerala", district: "Kottayam", market: "Kottayam Rubber Board", arrival_date: "26/09/2025", min_price: "16500", max_price: "17200", modal_price: "16900" },
  { commodity: "Banana", state: "Kerala", district: "Ernakulam", market: "Kochi Market", arrival_date: "26/09/2025", min_price: "2800", max_price: "3300", modal_price: "3100" },
  { commodity: "Cardamom", state: "Kerala", district: "Idukki", market: "Vandanmedu Spices Park", arrival_date: "26/09/2025", min_price: "125000", max_price: "140000", modal_price: "133000" },
  { commodity: "Ginger", state: "Kerala", district: "Wayanad", market: "Kalpetta Market", arrival_date: "26/09/2025", min_price: "6500", max_price: "7800", modal_price: "7100" },
  { commodity: "Cashew Nut", state: "Kerala", district: "Kannur", market: "Kannur Market", arrival_date: "26/09/2025", min_price: "8500", max_price: "9800", modal_price: "9200" },
  { commodity: "Tapioca", state: "Kerala", district: "Thiruvananthapuram", market: "Chalai Market", arrival_date: "26/09/2025", min_price: "1600", max_price: "1900", modal_price: "1750" },
  { commodity: "Arecanut", state: "Kerala", district: "Kozhikode", market: "Kozhikode Valiya Angadi", arrival_date: "26/09/2025", min_price: "32000", max_price: "35000", modal_price: "33500" },
  { commodity: "Pineapple", state: "Kerala", district: "Ernakulam", market: "Vazhakulam Market", arrival_date: "25/09/2025", min_price: "2900", max_price: "3400", modal_price: "3200" },
  { commodity: "Coffee", state: "Kerala", district: "Wayanad", market: "Sulthan Bathery", arrival_date: "25/09/2025", min_price: "7500", max_price: "8200", modal_price: "7900" },
  { commodity: "Tea (Green Leaf)", state: "Kerala", district: "Idukki", market: "Munnar Tea Auction", arrival_date: "25/09/2025", min_price: "1100", max_price: "1400", modal_price: "1250" },
  { commodity: "Jackfruit", state: "Kerala", district: "Pathanamthitta", market: "Ranni Market", arrival_date: "25/09/2025", min_price: "1500", max_price: "1800", modal_price: "1650" },
  { commodity: "Tomato", state: "Kerala", district: "Palakkad", market: "Chittur Market", arrival_date: "26/09/2025", min_price: "2100", max_price: "2500", modal_price: "2300" },
  { commodity: "Okra (Ladies Finger)", state: "Kerala", district: "Malappuram", market: "Manjeri Market", arrival_date: "26/09/2025", min_price: "2400", max_price: "2800", modal_price: "2600" },
  { commodity: "Bitter Gourd", state: "Kerala", district: "Kollam", market: "Kollam Market", arrival_date: "26/09/2025", min_price: "2800", max_price: "3200", modal_price: "3000" },
  { commodity: "Coconut", state: "Kerala", district: "Kozhikode", market: "Kozhikode Market", arrival_date: "25/09/2025", min_price: "3050", max_price: "3400", modal_price: "3250" },
  { commodity: "Rice", state: "Kerala", district: "Alappuzha", market: "Kuttanad Market", arrival_date: "25/09/2025", min_price: "2450", max_price: "2750", modal_price: "2600" },
  { commodity: "Turmeric", state: "Kerala", district: "Idukki", market: "Adimali Market", arrival_date: "24/09/2025", min_price: "7200", max_price: "8000", modal_price: "7600" },
];

// --- Reusable Searchable Dropdown Component ---
const DropdownPicker = ({ options, selectedValue, onValueChange, placeholder }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredOptions = useMemo(() =>
    options.filter(option =>
      option.toLowerCase().includes(searchQuery.toLowerCase())
    ), [options, searchQuery]
  );

  return (
    <>
      <TouchableOpacity
        style={styles.dropdownButton}
        onPress={() => setModalVisible(true)}
      >
        <Text style={selectedValue ? styles.dropdownButtonTextSelected : styles.dropdownButtonText}>
          {selectedValue || placeholder}
        </Text>
        <ChevronDown color="#608560" size={20} />
      </TouchableOpacity>

      <Modal
        transparent={true}
        visible={modalVisible}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity style={styles.modalOverlay} onPress={() => setModalVisible(false)}>
          <View style={styles.modalContent}>
            <View style={styles.searchContainer}>
              <Search color="#9e9e9e" size={20} />
              <TextInput
                style={styles.searchInput}
                placeholder={`Search ${placeholder.toLowerCase()}...`}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>
            <FlatList
              data={filteredOptions}
              keyExtractor={item => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.optionItem}
                  onPress={() => {
                    onValueChange(item);
                    setModalVisible(false);
                    setSearchQuery('');
                  }}
                >
                  <Text style={styles.optionText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
};

// --- Main Marketplace Screen Component ---
export default function MarketplaceScreen() {
  const [selectedCrop, setSelectedCrop] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');

  const filteredData = useMemo(() => {
    return marketData.filter(item => {
      const cropMatch = !selectedCrop || item.commodity.toLowerCase().includes(selectedCrop.toLowerCase());
      const districtMatch = !selectedDistrict || item.district === selectedDistrict;
      return cropMatch && districtMatch;
    });
  }, [selectedCrop, selectedDistrict]);
  
  const ListHeader = () => (
    <>
      <View style={styles.heroSection}>
        <Text style={styles.heroTitle}>🌱 Marketplace</Text>
        <Text style={styles.heroSubtitle}>Track Daily Crop Prices Across Kerala Markets</Text>
        <View style={styles.dateBadge}>
          <Text style={styles.dateBadgeText}>Showing data for: 26/09/2025</Text>
        </View>
      </View>

      <View style={styles.filterCard}>
        <Text style={styles.filterTitle}>Filter Products</Text>
        <DropdownPicker
          options={crops}
          selectedValue={selectedCrop}
          onValueChange={setSelectedCrop}
          placeholder="Select Crop"
        />
        <DropdownPicker
          options={districts}
          selectedValue={selectedDistrict}
          onValueChange={setSelectedDistrict}
          placeholder="Select District"
        />
        <TouchableOpacity
          style={styles.resetButton}
          onPress={() => { setSelectedCrop(''); setSelectedDistrict(''); }}
        >
          <Text style={styles.resetButtonText}>Reset Filters</Text>
        </TouchableOpacity>
      </View>
    </>
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card} activeOpacity={0.8}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>{item.commodity}</Text>
        <Leaf color="#17cf1d" size={24} />
      </View>
      
      <View style={styles.infoRow}>
        <MapPin color="#608560" size={16} />
        <Text style={styles.infoText}>{item.district}, {item.state}</Text>
      </View>
      <View style={styles.infoRow}>
        <Store color="#608560" size={16} />
        <Text style={styles.infoText}>{item.market}</Text>
      </View>
      
      <View style={styles.arrivalBadge}>
        <Calendar color="#0e1b0e" size={12} />
        <Text style={styles.arrivalText}>Arrival: {item.arrival_date}</Text>
      </View>
      
      <View style={styles.priceBadge}>
        <View style={styles.priceSection}>
          <Text style={styles.priceLabel}>Price Range</Text>
          <Text style={styles.priceValue}>₹{item.min_price} - ₹{item.max_price}</Text>
        </View>
        <View style={[styles.priceSection, { alignItems: 'flex-end' }]}>
          <Text style={styles.priceLabel}>Modal Price</Text>
          <Text style={styles.modalPriceValue}>₹{item.modal_price}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const EmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>🌱</Text>
      <Text style={styles.emptyTitle}>No Products Found</Text>
      <Text style={styles.emptySubtitle}>Try adjusting your filters to find more products.</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Krishi Sakhi</Text>
      </View>
      <FlatList
        data={filteredData}
        renderItem={renderItem}
        keyExtractor={(_, idx) => idx.toString()}
        ListHeaderComponent={<ListHeader />}
        ListEmptyComponent={<EmptyState />}
        contentContainerStyle={styles.listContainer}
      />
    </SafeAreaView>
  );
}

// --- Stylesheet ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fbf9' },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eaf0ea',
    backgroundColor: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0e1b0e',
    fontFamily: 'Poppins_600SemiBold', // Assuming you have fonts loaded
  },
  listContainer: { paddingHorizontal: 16, paddingBottom: 32 },
  heroSection: { marginVertical: 24, alignItems: 'center' },
  heroTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#0e1b0e',
    marginBottom: 8,
  },
  heroSubtitle: { color: '#608560', fontSize: 16, marginBottom: 12 },
  dateBadge: {
    backgroundColor: 'rgba(23, 207, 29, 0.1)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  dateBadgeText: { color: '#0e1b0e', fontWeight: '500' },
  filterCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  filterTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0e1b0e',
    marginBottom: 16,
  },
  dropdownButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f9fbf9',
    borderWidth: 1,
    borderColor: '#eaf0ea',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  dropdownButtonText: { color: '#608560', fontSize: 16 },
  dropdownButtonTextSelected: { color: '#0e1b0e', fontSize: 16, fontWeight: '500' },
  resetButton: {
    backgroundColor: 'rgba(23, 207, 29, 0.1)',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  resetButtonText: { color: '#14b714', fontWeight: '600', fontSize: 16 },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0e1b0e',
    flex: 1,
  },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  infoText: { color: '#608560', fontSize: 14 },
  arrivalBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(23, 207, 29, 0.1)',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    marginVertical: 12,
  },
  arrivalText: { color: '#0e1b0e', fontSize: 12, fontWeight: '500' },
  priceBadge: {
    backgroundColor: '#17cf1d',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  priceSection: { flex: 1 },
  priceLabel: { color: 'rgba(255, 255, 255, 0.9)', fontSize: 12, marginBottom: 4 },
  priceValue: { color: 'white', fontSize: 20, fontWeight: 'bold' },
  modalPriceValue: { color: 'white', fontSize: 18, fontWeight: '600' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 },
  emptyIcon: { fontSize: 64, marginBottom: 16 },
  emptyTitle: { fontSize: 22, fontWeight: '600', color: '#0e1b0e', marginBottom: 8 },
  emptySubtitle: { color: '#608560', fontSize: 16, textAlign: 'center' },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 16,
    width: '90%',
    maxHeight: '70%',
    padding: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9fbf9',
    borderRadius: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#eaf0ea',
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    height: 44,
    marginLeft: 8,
    fontSize: 16,
  },
  optionItem: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
});