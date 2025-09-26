import React, { useState, useEffect, useRef } from 'react';
import SmartCalendar from '../components/SmartCalendar';
import { StatusBar } from 'expo-status-bar';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  SafeAreaView,
  Modal,
  Dimensions,
  Alert,
  Linking,
  ActivityIndicator // Added import
} from 'react-native';
import {
  Menu,
  Search,
  User,
  ArrowLeft,
  Chrome as Home,
  ChartBar as BarChart3,
  Settings,
  Bell,
  CircleHelp as HelpCircle,
  LogOut,
  MessageCircle,
  Mic,
  MicOff,
  Camera,
  Play,
  Pause,
  X,
  Send
} from 'lucide-react-native';
import { router } from 'expo-router';
import * as Speech from 'expo-speech';
// import * as SpeechRecognition from 'expo-speech-recognition';

const { width, height } = Dimensions.get('window');

interface SidebarItem {
  id: string;
  title: string;
  icon: any;
  route?: string;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  message: string;
  timestamp: Date;
  imageUrl?: string;
}

export default function DashboardScreen() {
  const isSpeakingRef = useRef(false);
  const [showLeftSidebar, setShowLeftSidebar] = useState(false);
  const [showRightSidebar, setShowRightSidebar] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [currentMessage, setCurrentMessage] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en-IN');
  const [farmerData, setFarmerData] = useState<any>({});
  const [weatherData, setWeatherData] = useState<any>(null);
  const [forecastData, setForecastData] = useState<any[]>([]);
  const [alerts, setAlerts] = useState<string[]>([]);

  const leftSidebarItems: SidebarItem[] = [
    { id: 'home', title: 'Dashboard', icon: Home, route: '/dashboard' },
    { id: 'diagnose', title: 'Diagnosis', icon: BarChart3, route: '/diagnose' },
    { id: 'labs', title: 'Labs', icon: BarChart3, route: '/labs' },
    { id: 'weather', title: 'Weather', icon: BarChart3, route: '/weather' },
    { id: 'marketplace', title: 'Marketplace', icon: BarChart3, route: '/marketplace' },
    { id: 'chatbot', title: 'Chatbot', icon: MessageCircle, route: '/chatbot' },
  ];

  const rightSidebarItems: SidebarItem[] = [
    { id: 'notifications', title: 'Notifications', icon: Bell },
    { id: 'profile', title: 'Profile', icon: User, route: '/profile' },
    { id: 'logout', title: 'Log Out', icon: LogOut },
  ];

  const languages = [
    { value: 'en-IN', label: 'English' },
    { value: 'hi-IN', label: 'हिन्दी (Hindi)' },
    { value: 'mr-IN', label: 'मराठी (Marathi)' },
    { value: 'ml-IN', label: 'മലയാളം (Malayalam)' },
  ];

  // API Keys (keep these for chatbot functionality)
  const GEMINI_API_KEY = 'AIzaSyDoHXvcdtwIRRfzRpWnHjE78MuZg9pqMWI';
  const WEATHER_API_KEY = 'f7ab0c5af859e719711aab5796738fa1';
  const AGMARKNET_API_KEY = '579b464db66ec23bdd000001cdd3946e44ce4aad7209ff7b23ac571b';

  useEffect(() => {
    initializeDashboard();
    // Removed broken speech recognition listeners and setup
  }, []);

  const initializeDashboard = async () => {
    try {
      // Simulate farmer data loading
      const mockFarmerData = {
        name: 'John Doe',
        location: 'Solapur',
        farmDetails: [{
          landSize: '5 acres',
          mainCrop: 'Rice',
          irrigationMethod: 'Drip',
          sowingDate: new Date().toISOString()
        }]
      };
      setFarmerData(mockFarmerData);

      // Fetch weather data
      await fetchWeatherData('Solapur');
      await fetchForecastData('Solapur');

      setIsLoading(false);
    } catch (error) {
      console.error('Error initializing dashboard:', error);
      setIsLoading(false);
    }
  };

  const fetchWeatherData = async (location: string) => {
    try {
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(location)}&appid=${WEATHER_API_KEY}&units=metric`);
      const data = await response.json();
      if (data.cod === 200) {
        setWeatherData(data);
      }
    } catch (error) {
      console.error('Weather fetch error:', error);
    }
  };

  const fetchForecastData = async (location: string) => {
    try {
      const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(location)}&appid=${WEATHER_API_KEY}&units=metric`);
      const data = await response.json();
      if (data.cod === '200') {
        // Get next 4 days
        const forecast = data.list.slice(0, 4);
        setForecastData(forecast);
      }
    } catch (error) {
      console.error('Forecast fetch error:', error);
    }
  };

  const handleSidebarItemPress = (item: SidebarItem) => {
    if (item.route) {
      router.push(item.route as any);
    } else if (item.id === 'logout') {
      Alert.alert('Logout', 'Are you sure you want to logout?', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: () => router.replace('/') }
      ]);
    }
    setShowLeftSidebar(false);
    setShowRightSidebar(false);
  };

  // Removed broken handleMicPress and all SpeechRecognition usage

  const sendChatMessage = async (message: string) => {
    if (!message.trim()) return;

    const trimmedMessage = message.trim();
    console.log('trimmedMessage:', trimmedMessage); // Debug log
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      message: trimmedMessage,
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, newMessage]);
    setCurrentMessage(''); // Clear the input immediately

    try {
      // Call your Python backend for chatbot functionality
      const response = await fetch('http://192.168.29.26:5001/file-chat', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: trimmedMessage,
          language: selectedLanguage.split('-')[0]
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const replyMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        message: data.reply || 'Sorry, I could not generate a reply.',
        timestamp: new Date()
      };

      setChatMessages(prev => {
        // Play voice automatically for the new assistant message
        setTimeout(() => {
          Speech.stop();
          Speech.speak(replyMessage.message, {
            language: selectedLanguage,
            onDone: () => {},
            onStopped: () => {},
            onError: () => {},
          });
        }, 100); // slight delay to ensure UI updates
        return [...prev, replyMessage];
      });
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        message: 'There was an error connecting to the assistant service. Please make sure your Python backend is running on localhost:5001.',
        timestamp: new Date()
      };
      setChatMessages(prev => [...prev, errorMessage]);
    }
  };

  const renderSidebarItem = (item: SidebarItem, isRight = false) => (
    <TouchableOpacity
      key={item.id}
      style={[styles.sidebarItem, isRight && styles.rightSidebarItem]}
      onPress={() => handleSidebarItemPress(item)}
      activeOpacity={0.7}
    >
      <item.icon size={22} color={isRight ? "#4e9750" : "white"} />
      <Text style={[styles.sidebarItemText, isRight && styles.rightSidebarItemText]}>
        {item.title}
      </Text>
    </TouchableOpacity>
  );

  const renderChatMessage = (message: ChatMessage) => {
    // Only one speech at a time
    const handlePlay = () => {
      Speech.stop();
      isSpeakingRef.current = true;
      Speech.speak(message.message, {
        language: selectedLanguage,
        onDone: () => { isSpeakingRef.current = false; },
        onStopped: () => { isSpeakingRef.current = false; },
        onError: () => { isSpeakingRef.current = false; },
      });
    };
    const handlePause = () => {
      Speech.stop();
      isSpeakingRef.current = false;
    };
    return (
      <View key={message.id} style={[
        styles.chatMessage,
        message.sender === 'user' ? styles.userMessage : styles.assistantMessage
      ]}>
        <Text style={[
          styles.chatMessageText,
          message.sender === 'user' ? styles.userMessageText : styles.assistantMessageText
        ]}>
          {message.message}
        </Text>
        {message.sender === 'assistant' && (
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 4 }}>
            <TouchableOpacity
              style={styles.playButton}
              onPress={handlePlay}
            >
              <Text style={{ color: '#3b82f6', fontWeight: 'bold' }}>Play</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.playButton}
              onPress={handlePause}
            >
              <Text style={{ color: '#ef4444', fontWeight: 'bold' }}>Pause</Text>
            </TouchableOpacity>
          </View>
        )}
        {message.imageUrl && (
          <Image source={{ uri: message.imageUrl }} style={styles.chatImage} />
        )}
      </View>
    );
  };

  const renderWeatherCard = () => {
    if (!weatherData) {
      return (
        <View style={styles.weatherCardContent}>
          <Text style={styles.weatherLoading}>Loading weather...</Text>
        </View>
      );
    }

    const temp = Math.round(weatherData.main.temp);
    const description = weatherData.weather[0].description;
    const iconUrl = `http://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`;

    return (
      <View style={styles.weatherCardContent}>
        <View style={styles.weatherInfo}>
          <Text style={styles.weatherLocation}>{farmerData.location}</Text>
          <Text style={styles.weatherDescription}>{description}</Text>
        </View>
        <View style={styles.weatherTempSection}>
          <Text style={styles.weatherTemp}>{temp}°C</Text>
          <Image source={{ uri: iconUrl }} style={styles.weatherIcon} />
        </View>
      </View>
    );
  };

  const renderForecastCards = () => {
    if (forecastData.length === 0) {
      return (
        <View style={styles.forecastLoadingContainer}>
          <Text style={styles.forecastLoading}>Loading forecast...</Text>
        </View>
      );
    }

    return (
      <View style={styles.forecastGrid}>
        {forecastData.map((day, index) => {
          const date = new Date(day.dt * 1000);
          const dayName = date.toLocaleDateString('en', { weekday: 'short' });
          const temp = Math.round(day.main.temp);
          const iconUrl = `http://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`;

          return (
            <View key={index} style={styles.forecastCard}>
              <Text style={styles.forecastDay}>{dayName}</Text>
              <Image source={{ uri: iconUrl }} style={styles.forecastIcon} />
              <Text style={styles.forecastTemp}>{temp}°</Text>
            </View>
          );
        })}
      </View>
    );
  };

  return (
    <>
      <StatusBar hidden={true} />
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity
              style={styles.menuButton}
              onPress={() => setShowLeftSidebar(true)}
              activeOpacity={0.7}
            >
              <Menu size={24} color="#6b7280" />
            </TouchableOpacity>

            <View style={styles.searchContainer}>
              <Search size={18} color="#9ca3af" />
              <TextInput
                style={styles.searchInput}
                placeholder="Search..."
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholderTextColor="#9ca3af"
              />
            </View>
          </View>

          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.notificationButton}>
              <Bell size={22} color="#6b7280" />
              <View style={styles.notificationBadge}>
                <Text style={styles.notificationBadgeText}>3</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.avatarContainer}
              onPress={() => setShowRightSidebar(true)}
              activeOpacity={0.7}
            >
              <Image
                source={{ uri: 'https://placehold.co/40x40/28A745/FFFFFF?text=J' }}
                style={styles.userAvatar}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Main Content */}
        <ScrollView
          style={styles.mainContent}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="small" color="#3b82f6" style={{ marginVertical: 8 }} />
              <Text style={styles.loadingText}>Loading dashboard...</Text>
            </View>
          ) : (
            <>
              {/* Welcome Section */}
              <View style={styles.welcomeSection}>
                <Text style={styles.welcomeText}>Good morning, {farmerData.name}</Text>
                <Text style={styles.welcomeSubtext}>Here's what's happening on your farm today</Text>
              </View>

              {/* Alerts */}
              {alerts.length > 0 && (
                <View style={styles.alertContainer}>
                  {alerts.map((alert, index) => (
                    <View key={index} style={styles.alertCard}>
                      <Text style={styles.alertText}>{alert}</Text>
                    </View>
                  ))}
                </View>
              )}

              {/* Summary Stats */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Farm Overview</Text>
                <View style={styles.statsContainer}>
                  <View style={styles.statCard}>
                    <View style={styles.statHeader}>
                      <Text style={styles.statLabel}>Total Production</Text>
                      <Text style={styles.statValue}>125 Tons</Text>
                    </View>
                    <Text style={styles.statSubtext}>{farmerData.farmDetails?.[0]?.mainCrop || 'Main Crop'}</Text>
                  </View>

                  <View style={styles.statCard}>
                    <View style={styles.statHeader}>
                      <Text style={styles.statLabel}>Target Profit</Text>
                      <Text style={styles.statValue}>₹2,50,000</Text>
                    </View>
                    <Text style={styles.statSubtext}>This Season</Text>
                  </View>
                </View>
              </View>

              {/* Weather Section */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Today's Weather</Text>
                <View style={styles.weatherCard}>
                  {renderWeatherCard()}
                </View>
              </View>

              {/* Farm Management */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Farm Management</Text>

                {/* Farm Image */}
                <View style={styles.farmImageCard}>
                  <Image
                    source={{ uri: 'https://images.pexels.com/photos/18720483/pexels-photo-18720483.jpeg' }}
                    style={styles.farmImage}
                  />
                  <View style={styles.farmImageOverlay}>
                    <Text style={styles.farmImageText}>Your Farm</Text>
                    <Text style={styles.farmImageSubtext}>{farmerData.farmDetails?.[0]?.landSize || '5 acres'}</Text>
                  </View>
                </View>

                {/* Weather Forecast */}
                <View style={styles.forecastSection}>
                  <Text style={styles.forecastTitle}>4-Day Forecast</Text>
                  {renderForecastCards()}
                </View>
              </View>

              {/* Smart Calendar Section */}
              <SmartCalendar />

              {/* Quick Actions */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Quick Actions</Text>
                <View style={styles.quickActionsGrid}>
                  <TouchableOpacity style={styles.quickActionCard}>
                    <BarChart3 size={24} color="#3b82f6" />
                    <Text style={styles.quickActionText}>Crop Diagnosis</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.quickActionCard}>
                    <BarChart3 size={24} color="#10b981" />
                    <Text style={styles.quickActionText}>Market Prices</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.quickActionCard}>
                    <BarChart3 size={24} color="#f59e0b" />
                    <Text style={styles.quickActionText}>Soil Analysis</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.quickActionCard}>
                    <MessageCircle size={24} color="#8b5cf6" />
                    <Text style={styles.quickActionText}>Ask Assistant</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </>
          )}
        </ScrollView>

        {/* Floating Chat Button */}
        <TouchableOpacity
          style={styles.chatFab}
          onPress={() => setShowChat(true)}
          activeOpacity={0.8}
        >
          <MessageCircle size={28} color="white" />
        </TouchableOpacity>

        {/* Chat Modal */}
        <Modal
          visible={showChat}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setShowChat(false)}
        >
          <View style={styles.chatModalOverlay}>
            <View style={styles.chatContainer}>
              {/* Chat Header */}
              <View style={styles.chatHeader}>
                <View style={styles.chatHeaderLeft}>
                  <Text style={styles.chatTitle}>Smart Assistant</Text>
                  <View style={styles.languageSelector}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                      {languages.map((lang) => (
                        <TouchableOpacity
                          key={lang.value}
                          style={[
                            styles.languageOption,
                            selectedLanguage === lang.value && styles.selectedLanguageOption
                          ]}
                          onPress={() => setSelectedLanguage(lang.value)}
                        >
                          <Text style={[
                            styles.languageOptionText,
                            selectedLanguage === lang.value && styles.selectedLanguageOptionText
                          ]}>
                            {lang.label}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                </View>
                <TouchableOpacity
                  onPress={() => setShowChat(false)}
                  style={styles.closeChatButton}
                >
                  <X size={24} color="#6b7280" />
                </TouchableOpacity>
              </View>

              {/* Chat Messages */}
              <ScrollView style={styles.chatMessages} showsVerticalScrollIndicator={false}>
                {chatMessages.length === 0 ? (
                  <View style={styles.welcomeMessage}>
                    <View style={styles.welcomeIcon}>
                      <MessageCircle size={32} color="white" />
                    </View>
                    <Text style={styles.welcomeTitle}>How can I help you today?</Text>
                    <Text style={styles.welcomeSubtitle}>Ask me anything about farming, weather, or crops</Text>
                  </View>
                ) : (
                  chatMessages.map(renderChatMessage)
                )}
              </ScrollView>

              {/* Chat Input */}
              <View style={styles.chatInputContainer}>
                <View style={styles.chatInput}>
                  <TouchableOpacity style={styles.uploadButton}>
                    <Camera size={22} color="#6b7280" />
                  </TouchableOpacity>
                  <TextInput
                    style={styles.chatTextInput}
                    placeholder="Type your message..."
                    value={currentMessage}
                    onChangeText={setCurrentMessage}
                    multiline
                    maxLength={500}
                  />
                  <TouchableOpacity
                    style={[styles.sendButton, !currentMessage.trim() && styles.sendButtonDisabled]}
                    onPress={() => {
                      if (currentMessage.trim()) {
                        sendChatMessage(currentMessage);
                      }
                    }}
                    disabled={!currentMessage.trim()}
                  >
                    <Send size={18} color={currentMessage.trim() ? "white" : "#9ca3af"} />
                  </TouchableOpacity>
                  {/* Mic button temporarily disabled due to broken speech recognition code */}
                </View>
              </View>
            </View>
          </View>
        </Modal>

        {/* Left Sidebar Modal */}
        <Modal
          visible={showLeftSidebar}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setShowLeftSidebar(false)}
        >
          <View style={styles.modalOverlay}>
            <TouchableOpacity
              style={styles.modalBackground}
              activeOpacity={1}
              onPress={() => setShowLeftSidebar(false)}
            />
            <View style={styles.leftSidebar}>
              <View style={styles.sidebarHeader}>
                <Text style={styles.sidebarTitle}>agri cultur</Text>
                <TouchableOpacity
                  onPress={() => setShowLeftSidebar(false)}
                  activeOpacity={0.7}
                >
                  <ArrowLeft size={24} color="white" />
                </TouchableOpacity>
              </View>
              <ScrollView style={styles.sidebarContent}>
                {leftSidebarItems.map(item => renderSidebarItem(item))}
              </ScrollView>
              <View style={styles.sidebarFooter}>
                <TouchableOpacity
                  style={styles.logoutButton}
                  onPress={() => {
                    setShowLeftSidebar(false);
                    Alert.alert('Logout', 'Are you sure you want to logout?', [
                      { text: 'Cancel', style: 'cancel' },
                      { text: 'Logout', style: 'destructive', onPress: () => router.replace('/') }
                    ]);
                  }}
                >
                  <LogOut size={20} color="white" />
                  <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* Right Sidebar Modal */}
        <Modal
          visible={showRightSidebar}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setShowRightSidebar(false)}
        >
          <View style={styles.modalOverlay}>
            <TouchableOpacity
              style={styles.modalBackground}
              activeOpacity={1}
              onPress={() => setShowRightSidebar(false)}
            />
            <View style={styles.rightSidebar}>
              <View style={styles.rightSidebarHeader}>
                <Text style={styles.rightSidebarTitle}>Profile</Text>
                <TouchableOpacity
                  onPress={() => setShowRightSidebar(false)}
                  activeOpacity={0.7}
                >
                  <X size={24} color="#0e1b0e" />
                </TouchableOpacity>
              </View>
              <ScrollView style={styles.sidebarContent}>
                <View style={styles.profileSection}>
                  <Image
                    source={{ uri: 'https://placehold.co/80x80/28A745/FFFFFF?text=J' }}
                    style={styles.profileAvatar}
                  />
                  <Text style={styles.profileName}>{farmerData.name}</Text>
                  <Text style={styles.profileLocation}>{farmerData.location}</Text>
                </View>

                <View style={styles.farmDetailsSection}>
                  <Text style={styles.farmDetailsTitle}>Farm Details</Text>
                  <View style={styles.farmDetailsList}>
                    <View style={styles.farmDetailItem}>
                      <Text style={styles.farmDetailLabel}>Land Size</Text>
                      <Text style={styles.farmDetailValue}>{farmerData.farmDetails?.[0]?.landSize || 'N/A'}</Text>
                    </View>
                    <View style={styles.farmDetailItem}>
                      <Text style={styles.farmDetailLabel}>Main Crop</Text>
                      <Text style={styles.farmDetailValue}>{farmerData.farmDetails?.[0]?.mainCrop || 'N/A'}</Text>
                    </View>
                    <View style={styles.farmDetailItem}>
                      <Text style={styles.farmDetailLabel}>Irrigation</Text>
                      <Text style={styles.farmDetailValue}>{farmerData.farmDetails?.[0]?.irrigationMethod || 'N/A'}</Text>
                    </View>
                  </View>
                </View>

                <View style={styles.profileActions}>
                  {rightSidebarItems.map(item => renderSidebarItem(item, true))}
                </View>
              </ScrollView>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F2F5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 16,
  },
  menuButton: {
    padding: 8,
    borderRadius: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flex: 1,
    maxWidth: 280,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#374151',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  notificationButton: {
    position: 'relative',
    padding: 8,
  },
  notificationBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#ef4444',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationBadgeText: {
    color: 'white',
    fontSize: 11,
    fontWeight: '600',
  },
  avatarContainer: {
    padding: 2,
  },
  userAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  mainContent: {
    flex: 1,
    backgroundColor: '#F0F2F5',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  welcomeSection: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    backgroundColor: 'white',
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0e1b0e',
    marginBottom: 4,
  },
  welcomeSubtext: {
    fontSize: 16,
    color: '#6b7280',
  },
  alertContainer: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  alertCard: {
    backgroundColor: '#fef2f2',
    borderLeftWidth: 4,
    borderLeftColor: '#ef4444',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
  },
  alertText: {
    color: '#dc2626',
    fontSize: 14,
    fontWeight: '500',
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0e1b0e',
    marginBottom: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statHeader: {
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0e1b0e',
  },
  statSubtext: {
    fontSize: 12,
    color: '#9ca3af',
  },
  weatherCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  weatherCardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  weatherInfo: {
    flex: 1,
  },
  weatherLocation: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0e1b0e',
    marginBottom: 4,
  },
  weatherDescription: {
    fontSize: 14,
    color: '#6b7280',
    textTransform: 'capitalize',
  },
  weatherTempSection: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  weatherTemp: {
    fontSize: 32,
    fontWeight: '700',
    color: '#0e1b0e',
  },
  weatherIcon: {
    width: 64,
    height: 64,
  },
  weatherLoading: {
    color: '#6b7280',
    textAlign: 'center',
    fontSize: 16,
  },
  farmImageCard: {
    position: 'relative',
    height: 200,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  farmImage: {
    width: '100%',
    height: '100%',
  },
  farmImageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 20,
  },
  farmImageText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  farmImageSubtext: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
  },
  forecastSection: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  forecastTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0e1b0e',
    marginBottom: 16,
  },
  forecastGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  forecastCard: {
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
    flex: 1,
    marginHorizontal: 4,
  },
  forecastDay: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '500',
    marginBottom: 8,
  },
  forecastIcon: {
    width: 40,
    height: 40,
    marginBottom: 8,
  },
  forecastTemp: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0e1b0e',
  },
  forecastLoadingContainer: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 40,
    alignItems: 'center',
  },
  forecastLoading: {
    color: '#6b7280',
    fontSize: 14,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  quickActionCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    width: (width - 60) / 2,
    height: 100,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  quickActionText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginTop: 8,
    textAlign: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  loadingText: {
    fontSize: 16,
    color: '#6b7280',
    marginTop: 12, // Added margin for spacing from indicator
  },
  chatFab: {
    position: 'absolute',
    bottom: 32,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#3b82f6',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  chatModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  chatContainer: {
    height: height * 0.75,
    backgroundColor: 'white',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  chatHeaderLeft: {
    flex: 1,
  },
  chatTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0e1b0e',
    marginBottom: 8,
  },
  languageSelector: {
    marginTop: 8,
  },
  languageOption: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    backgroundColor: '#f3f4f6',
  },
  selectedLanguageOption: {
    backgroundColor: '#3b82f6',
  },
  languageOptionText: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '500',
  },
  selectedLanguageOptionText: {
    color: 'white',
  },
  closeChatButton: {
    padding: 8,
    borderRadius: 20,
  },
  chatMessages: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  welcomeMessage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  welcomeIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#3b82f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  welcomeTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#374151',
    textAlign: 'center',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
  },
  chatMessage: {
    marginBottom: 16,
    maxWidth: '85%',
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#3b82f6',
    borderRadius: 20,
    borderBottomRightRadius: 6,
    padding: 16,
  },
  assistantMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#f3f4f6',
    borderRadius: 20,
    borderBottomLeftRadius: 6,
    padding: 16,
  },
  chatMessageText: {
    fontSize: 14,
    lineHeight: 20,
  },
  userMessageText: {
    color: 'white',
  },
  assistantMessageText: {
    color: '#374151',
  },
  chatImage: {
    width: 200,
    height: 200,
    borderRadius: 12,
    marginTop: 8,
  },
  playButton: {
    marginTop: 12,
    alignSelf: 'flex-start',
    backgroundColor: '#eef2ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  chatInputContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#f9fafb',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  chatInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 24,
    paddingHorizontal: 4,
    paddingVertical: 4,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  uploadButton: {
    padding: 10,
    marginLeft: 8,
  },
  chatTextInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: '#3b82f6',
    borderRadius: 20,
    padding: 10,
    marginRight: 4,
  },
  sendButtonDisabled: {
    backgroundColor: '#e5e7eb',
  },
  micButton: {
    backgroundColor: '#3b82f6',
    borderRadius: 20,
    padding: 10,
    marginRight: 8,
  },
  micButtonActive: {
    backgroundColor: '#dc2626',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-start',
  },
  modalBackground: {
    flex: 1,
  },
  leftSidebar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 280,
    backgroundColor: '#1E1E1E',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
  rightSidebar: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 320,
    backgroundColor: 'white',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: -2, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
  sidebarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
  },
  rightSidebarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  sidebarTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: 'white',
  },
  rightSidebarTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0e1b0e',
  },
  sidebarContent: {
    flex: 1,
    padding: 16,
  },
  sidebarFooter: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#374151',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 12,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
  },
  logoutText: {
    fontSize: 16,
    color: 'white',
    fontWeight: '500',
  },
  sidebarItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    gap: 12,
  },
  rightSidebarItem: {
    backgroundColor: '#f8fcf8',
    borderWidth: 1,
    borderColor: '#d0e7d1',
  },
  sidebarItemText: {
    fontSize: 16,
    color: 'white',
    fontWeight: '500',
  },
  rightSidebarItemText: {
    color: '#0e1b0e',
    fontWeight: '500',
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: 32,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    marginBottom: 24,
  },
  profileAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 16,
  },
  profileName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0e1b0e',
    marginBottom: 4,
  },
  profileLocation: {
    fontSize: 14,
    color: '#6b7280',
  },
  farmDetailsSection: {
    marginBottom: 32,
  },
  farmDetailsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0e1b0e',
    marginBottom: 16,
  },
  farmDetailsList: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
  },
  farmDetailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  farmDetailLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  farmDetailValue: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  profileActions: {
    gap: 8,
  },
});