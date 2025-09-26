import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ActivityIndicator, Alert, ScrollView } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { Camera, Image as ImageIcon, Sparkles, AlertCircle, Leaf } from 'lucide-react-native';

const API_URL = 'http://192.168.29.26:5001/predict'; 

export default function DiagnoseScreen() {
  const [image, setImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const requestPermissions = async () => {
    const cameraPermission = await ImagePicker.requestCameraPermissionsAsync();
    const mediaLibraryPermission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (cameraPermission.status !== 'granted' || mediaLibraryPermission.status !== 'granted') {
      Alert.alert('Permissions Required', 'You need to grant camera and media library permissions to use this feature.');
      return false;
    }
    return true;
  };

  const pickImage = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
      setError('');
    }
  };

  const takePhoto = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;
  
    let result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
  
    if (!result.canceled) {
      setImage(result.assets[0]);
      setError('');
    }
  };

  const handleDiagnose = async () => {
    if (!image) {
      setError('Please select an image first.');
      return;
    }

    setIsLoading(true);
    setError('');

    const formData = new FormData();
    const filename = image.uri.split('/').pop();
    const match = /\.(\w+)$/.exec(filename);
    const type = match ? `image/${match[1]}` : `image`;

    formData.append('image', { uri: image.uri, name: filename, type });
    formData.append('lang', 'en');
    formData.append('plantPart', 'leaf');

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        body: formData,
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const responseData = await response.json();
      if (!response.ok) throw new Error(responseData.error || 'Something went wrong');

      router.push({
        pathname: '/results',
        params: {
          diagnosis: responseData.diagnosis,
          explanation: responseData.explanation,
          imageUri: image.uri
        }
      });

    } catch (err) {
      setError(err.message || 'Failed to connect to the server.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <View style={styles.headerContent}>
          <View style={styles.titleRow}>
            <Leaf size={32} color="#17cf1d" />
            <Text style={styles.title}>Plant Doctor</Text>
          </View>
          <Text style={styles.subtitle}>AI-powered plant health analysis</Text>
        </View>
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Instructions */}
        <View style={styles.instructionsCard}>
          <Text style={styles.instructionsTitle}>How it works</Text>
          <Text style={styles.instructionsText}>
            Take a clear photo of the affected plant part. Focus on leaves, stems, or visible symptoms for the most accurate diagnosis.
          </Text>
        </View>
        
        {/* Upload Section */}
        <View style={styles.uploadSection}>
          <View style={styles.imageContainer}>
            {image ? (
              <View style={styles.imageWrapper}>
                <Image source={{ uri: image.uri }} style={styles.image} />
                <View style={styles.imageOverlay}>
                  <TouchableOpacity 
                    style={styles.changeImageButton}
                    onPress={pickImage}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.changeImageText}>Change</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <View style={styles.placeholder}>
                <View style={styles.placeholderIcon}>
                  <ImageIcon color="#17cf1d" size={48} />
                </View>
                <Text style={styles.placeholderTitle}>Upload Plant Image</Text>
                <Text style={styles.placeholderText}>Choose from gallery or take a new photo</Text>
              </View>
            )}
          </View>

          {/* Camera & Gallery */}
          <View style={styles.buttonGroup}>
            <TouchableOpacity style={[styles.button, styles.cameraButton]} onPress={takePhoto}>
              <View style={styles.buttonIcon}>
                <Camera size={22} color="#17cf1d" />
              </View>
              <View style={styles.buttonContent}>
                <Text style={styles.buttonTitle}>Camera</Text>
                <Text style={styles.buttonSubtitle}>Take photo</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.button, styles.galleryButton]} onPress={pickImage}>
              <View style={styles.buttonIcon}>
                <ImageIcon size={22} color="#17cf1d" />
              </View>
              <View style={styles.buttonContent}>
                <Text style={styles.buttonTitle}>Gallery</Text>
                <Text style={styles.buttonSubtitle}>Choose image</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Error */}
        {error && (
          <View style={styles.errorContainer}>
            <AlertCircle size={20} color="#f87171" />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {/* Diagnose Button */}
        <TouchableOpacity
          style={[
            styles.diagnoseButton, 
            !image && styles.disabledButton,
            isLoading && styles.loadingButton
          ]}
          onPress={handleDiagnose}
          disabled={!image || isLoading}
          activeOpacity={0.9}
        >
          <View style={styles.diagnoseButtonContent}>
            {isLoading ? (
              <>
                <ActivityIndicator size="small" color="#fff" />
                <Text style={styles.diagnoseButtonText}>Analyzing...</Text>
              </>
            ) : (
              <>
                <View style={styles.diagnoseIcon}>
                  <Sparkles size={24} color="#fff" />
                </View>
                <Text style={styles.diagnoseButtonText}>Diagnose Plant</Text>
              </>
            )}
          </View>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0e1b0e' },
  headerContainer: {
    backgroundColor: '#1a2a1a',
    paddingTop: 60,
    paddingBottom: 24,
    paddingHorizontal: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#2e4630',
  },
  headerContent: { alignItems: 'center' },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 8 },
  title: { fontSize: 32, fontFamily: 'Inter-Bold', color: '#e5ffe6' },
  subtitle: { fontSize: 16, fontFamily: 'Inter-Regular', color: '#93dba1' },
  scrollContent: { padding: 24, paddingBottom: 40 },
  instructionsCard: {
    backgroundColor: '#162516',
    padding: 20,
    borderRadius: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#274027',
  },
  instructionsTitle: { fontSize: 18, fontFamily: 'Inter-Bold', color: '#e5ffe6', marginBottom: 8 },
  instructionsText: { fontSize: 15, fontFamily: 'Inter-Regular', color: '#93dba1', lineHeight: 22 },
  uploadSection: { marginBottom: 24 },
  imageContainer: {
    width: '100%',
    height: 320,
    borderRadius: 20,
    backgroundColor: '#162516',
    marginBottom: 24,
    borderWidth: 2,
    borderColor: '#274027',
    overflow: 'hidden',
  },
  imageWrapper: { width: '100%', height: '100%', position: 'relative' },
  image: { width: '100%', height: '100%', resizeMode: 'cover' },
  imageOverlay: { position: 'absolute', top: 16, right: 16 },
  changeImageButton: {
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  changeImageText: { color: '#fff', fontSize: 14, fontFamily: 'Inter-Bold' },
  placeholder: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  placeholderIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#1f3d1f',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  placeholderTitle: { fontSize: 20, fontFamily: 'Inter-Bold', color: '#e5ffe6', marginBottom: 8, textAlign: 'center' },
  placeholderText: { fontSize: 15, fontFamily: 'Inter-Regular', color: '#93dba1', textAlign: 'center', lineHeight: 22 },
  buttonGroup: { flexDirection: 'row', gap: 16 },
  button: {
    flex: 1,
    backgroundColor: '#162516',
    padding: 20,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#274027',
  },
  buttonIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#1f3d1f',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  buttonContent: { flex: 1 },
  buttonTitle: { fontSize: 16, fontFamily: 'Inter-Bold', color: '#e5ffe6', marginBottom: 2 },
  buttonSubtitle: { fontSize: 13, fontFamily: 'Inter-Regular', color: '#93dba1' },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3b1f1f',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    gap: 12,
    borderWidth: 1,
    borderColor: '#f87171',
  },
  errorText: { color: '#f87171', fontFamily: 'Inter-Regular', fontSize: 15, flex: 1 },
  diagnoseButton: {
    backgroundColor: '#17cf1d',
    borderRadius: 20,
  },
  diagnoseButtonContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 20, gap: 12 },
  diagnoseIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  diagnoseButtonText: { color: '#fff', fontSize: 18, fontFamily: 'Inter-Bold' },
  disabledButton: { backgroundColor: '#2d3a2d' },
  loadingButton: { backgroundColor: '#0a8a0f' },
});
