import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Cloud, Sun, CloudRain, Wind, Droplets, Thermometer, Eye } from 'lucide-react-native';
import { Header } from '@/components/Header';
import { LinearGradient } from 'expo-linear-gradient';

interface WeatherData {
  current: {
    temperature: number;
    condition: string;
    humidity: number;
    windSpeed: number;
    visibility: number;
    uvIndex: number;
  };
  forecast: Array<{
    day: string;
    high: number;
    low: number;
    condition: string;
    precipitation: number;
  }>;
  gardeningTips: string[];
}

export default function WeatherScreen() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate weather API call
    setTimeout(() => {
      setWeatherData({
        current: {
          temperature: 24,
          condition: 'Partly Cloudy',
          humidity: 65,
          windSpeed: 12,
          visibility: 8,
          uvIndex: 6,
        },
        forecast: [
          { day: 'Today', high: 26, low: 18, condition: 'Sunny', precipitation: 0 },
          { day: 'Tomorrow', high: 24, low: 16, condition: 'Cloudy', precipitation: 10 },
          { day: 'Thursday', high: 22, low: 15, condition: 'Rain', precipitation: 80 },
          { day: 'Friday', high: 25, low: 17, condition: 'Sunny', precipitation: 5 },
          { day: 'Saturday', high: 27, low: 19, condition: 'Sunny', precipitation: 0 },
        ],
        gardeningTips: [
          'Perfect weather for outdoor planting today!',
          'Consider watering in the early morning',
          'UV levels are moderate - protect sensitive plants',
          'Good day for pruning and garden maintenance',
        ],
      });
      setIsLoading(false);
    }, 1500);
  }, []);

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'sunny':
        return <Sun size={24} color="#fbbf24" />;
      case 'cloudy':
      case 'partly cloudy':
        return <Cloud size={24} color="#6b7280" />;
      case 'rain':
        return <CloudRain size={24} color="#3b82f6" />;
      default:
        return <Sun size={24} color="#fbbf24" />;
    }
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Header />
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading weather data...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Weather & Garden Care</Text>
        
        {/* Current Weather Card */}
        <LinearGradient
          colors={['#17cf1d', '#0eab13']}
          style={styles.currentWeatherCard}
        >
          <View style={styles.currentWeatherHeader}>
            <Text style={styles.currentTemp}>{weatherData?.current.temperature}°C</Text>
            {getWeatherIcon(weatherData?.current.condition || '')}
          </View>
          <Text style={styles.currentCondition}>{weatherData?.current.condition}</Text>
          <Text style={styles.locationText}>Current Location</Text>
        </LinearGradient>

        {/* Weather Details */}
        <View style={styles.detailsGrid}>
          <View style={styles.detailCard}>
            <Droplets size={20} color="#3b82f6" />
            <Text style={styles.detailValue}>{weatherData?.current.humidity}%</Text>
            <Text style={styles.detailLabel}>Humidity</Text>
          </View>
          
          <View style={styles.detailCard}>
            <Wind size={20} color="#6b7280" />
            <Text style={styles.detailValue}>{weatherData?.current.windSpeed} km/h</Text>
            <Text style={styles.detailLabel}>Wind</Text>
          </View>
          
          <View style={styles.detailCard}>
            <Eye size={20} color="#8b5cf6" />
            <Text style={styles.detailValue}>{weatherData?.current.visibility} km</Text>
            <Text style={styles.detailLabel}>Visibility</Text>
          </View>
          
          <View style={styles.detailCard}>
            <Sun size={20} color="#f59e0b" />
            <Text style={styles.detailValue}>{weatherData?.current.uvIndex}</Text>
            <Text style={styles.detailLabel}>UV Index</Text>
          </View>
        </View>

        {/* 5-Day Forecast */}
        <View style={styles.forecastSection}>
          <Text style={styles.sectionTitle}>5-Day Forecast</Text>
          <View style={styles.forecastContainer}>
            {weatherData?.forecast.map((day, index) => (
              <View key={index} style={styles.forecastCard}>
                <Text style={styles.forecastDay}>{day.day}</Text>
                <View style={styles.forecastIcon}>
                  {getWeatherIcon(day.condition)}
                </View>
                <Text style={styles.forecastHigh}>{day.high}°</Text>
                <Text style={styles.forecastLow}>{day.low}°</Text>
                <View style={styles.precipitationContainer}>
                  <Droplets size={12} color="#3b82f6" />
                  <Text style={styles.precipitationText}>{day.precipitation}%</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Gardening Tips */}
        <View style={styles.tipsSection}>
          <Text style={styles.sectionTitle}>Today's Gardening Tips</Text>
          <View style={styles.tipsContainer}>
            {weatherData?.gardeningTips.map((tip, index) => (
              <View key={index} style={styles.tipCard}>
                <View style={styles.tipIcon}>
                  <Text style={styles.tipNumber}>{index + 1}</Text>
                </View>
                <Text style={styles.tipText}>{tip}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0e1b0e', // 🌑 dark green background
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    color: 'white', // contrast on dark bg
    marginBottom: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: '#4e9750',
  },
  currentWeatherCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  currentWeatherHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  currentTemp: {
    fontSize: 48,
    fontFamily: 'Inter-ExtraBold',
    color: 'white',
  },
  currentCondition: {
    fontSize: 18,
    fontFamily: 'Inter-Medium',
    color: 'white',
    marginBottom: 4,
  },
  locationText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: 'rgba(255,255,255,0.8)',
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
    gap: 12,
  },
  detailCard: {
    backgroundColor: '#1a2a1a', // darker card
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    width: '47%',
    borderWidth: 1,
    borderColor: '#2f4f2f',
  },
  detailValue: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    color: 'white',
    marginTop: 8,
    marginBottom: 4,
  },
  detailLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    color: '#86efac', // light green text
  },
  forecastSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: 'white',
    marginBottom: 16,
  },
  forecastContainer: {
    backgroundColor: '#1a2a1a',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#2f4f2f',
  },
  forecastCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#334d33',
  },
  forecastDay: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: 'white',
    width: 80,
  },
  forecastIcon: {
    width: 40,
    alignItems: 'center',
  },
  forecastHigh: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: 'white',
    width: 40,
    textAlign: 'center',
  },
  forecastLow: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#9ca3af',
    width: 40,
    textAlign: 'center',
  },
  precipitationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flex: 1,
    justifyContent: 'flex-end',
  },
  precipitationText: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    color: '#3b82f6',
  },
  tipsSection: {
    marginBottom: 24,
  },
  tipsContainer: {
    gap: 12,
  },
  tipCard: {
    flexDirection: 'row',
    backgroundColor: '#1a2a1a',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: '#2f4f2f',
  },
  tipIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#17cf1d',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tipNumber: {
    fontSize: 12,
    fontFamily: 'Inter-Bold',
    color: 'white',
  },
  tipText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#d1fae5',
    flex: 1,
    lineHeight: 20,
  },
  bottomSpacing: {
    height: 100,
  },
});
