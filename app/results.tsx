import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
//results
export default function ResultsScreen() {
  const { diagnosis, explanation, imageUri } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <ArrowLeft size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Diagnosis Result</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {imageUri && <Image source={{ uri: imageUri }} style={styles.image} />}
        
        <View style={styles.card}>
            <Text style={styles.diagnosisTitleLabel}>Diagnosis:</Text>
            <Text style={styles.diagnosisTitle}>{diagnosis || 'No Diagnosis Found'}</Text>

            <View style={styles.divider} />
            
            <Text style={styles.explanationLabel}>Analysis & Recommendations:</Text>
            <Text style={styles.explanationText}>{explanation || 'Could not retrieve explanation.'}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 16,
    backgroundColor: '#f9fafb',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: '#111827',
    marginLeft: 16,
  },
  scrollContent: {
    padding: 20,
  },
  image: {
    width: '100%',
    height: 300,
    borderRadius: 16,
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#f7fee7',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#dcfce7',
  },
  diagnosisTitleLabel: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#4d7c0f',
    marginBottom: 4,
  },
  diagnosisTitle: {
    fontSize: 26,
    fontFamily: 'Inter-ExtraBold',
    color: '#3f6212',
    textTransform: 'capitalize',
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#dcfce7',
    marginVertical: 16,
  },
  explanationLabel: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    color: '#1f2937',
    marginBottom: 12,
  },
  explanationText: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#374151',
    lineHeight: 26,
  },
});