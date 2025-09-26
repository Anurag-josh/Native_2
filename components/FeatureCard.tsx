import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

interface Feature {
  title: string;
  description: string;
  image: string;
  delay: number;
}

interface FeatureCardProps {
  feature: Feature;
  isVisible: boolean;
}

export function FeatureCard({ feature, isVisible }: FeatureCardProps) {
  const [cardVisible, setCardVisible] = useState(false);

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => setCardVisible(true), feature.delay);
      return () => clearTimeout(timer);
    }
  }, [isVisible, feature.delay]);

  return (
    <View style={[styles.card, cardVisible && styles.visible]}>
      <Image source={{ uri: feature.image }} style={styles.cardImage} />
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{feature.title}</Text>
        <Text style={styles.cardDescription}>{feature.description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#f8fcf8',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#d0e7d1',
    opacity: 0,
    transform: [{ translateY: 20 }],
  },
  visible: {
    opacity: 1,
    transform: [{ translateY: 0 }],
  },
  cardImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 16,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: '#0e1b0e',
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#4e9750',
    lineHeight: 20,
  },
});