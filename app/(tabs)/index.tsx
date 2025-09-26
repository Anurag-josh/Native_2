import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ImageBackground, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { MessageCircle, Camera, MapPin, BrainCircuit, ShieldCheck, Handshake, Microscope } from 'lucide-react-native';
import { MotiView } from 'moti'; // Import MotiView for animations
import { Header } from '@/components/Header'; // Assuming you have this component
//container
//tabBarStyle
//GardenGenius
// Constants for consistent styling
const COLORS = {
  primary: '#43f943ff',
  white: '#FFFFFF',
  darkGreen: '#0e1b0e',
  lightGray: '#f8fcf8',
  black: '#000000',
  black_transparent_1: 'rgba(245, 140, 140, 0.1)',
  black_transparent_4: 'rgba(0,0,0,0.4)',
};

const SIZES = {
  padding: 16,
  radius: 16,
  h1: 32,
  h2: 24,
  body: 16,
};

const FONTS = {
  h1: { fontFamily: 'Inter-ExtraBold', fontSize: SIZES.h1, lineHeight: 38 },
  h2: { fontFamily: 'Inter-Bold', fontSize: SIZES.h2 },
  body: { fontFamily: 'Inter-Regular', fontSize: SIZES.body, lineHeight: 22 },
  button: { fontFamily: 'Inter-Bold', fontSize: SIZES.body },
};


// Reusable Hero Card Component
const HeroCard = ({ imageUri, title, subtitle, children, delay = 0 }) => {
  const { height } = useWindowDimensions();

  return (
    <MotiView
      from={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 500, delay }}
      style={[styles.heroContainer, { minHeight: height * 0.35 }]}
    >
      <ImageBackground
        source={{ uri: imageUri }}
        style={styles.heroBackground}
        imageStyle={styles.heroImageStyle}
      >
        <LinearGradient
          colors={[COLORS.black_transparent_1, COLORS.black_transparent_4]}
          style={styles.gradientOverlay}
        >
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>{title}</Text>
            <Text style={styles.heroSubtitle}>{subtitle}</Text>
            {children}
          </View>
        </LinearGradient>
      </ImageBackground>
    </MotiView>
  );
};

// Reusable Feature Card Component (with animation)
const FeatureCard = ({ feature, index }) => {
  const { width } = useWindowDimensions();
  const isLargeScreen = width > 768; // Example breakpoint for tablets

  return (
    <MotiView
      from={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 500, delay: 100 * index }}
      style={[styles.featureCard, isLargeScreen && styles.featureCardLarge]}
    >
      <View style={styles.featureIconContainer}>
        {feature.icon}
      </View>
      <View style={styles.featureTextContainer}>
        <Text style={styles.featureTitle}>{feature.title}</Text>
        <Text style={styles.featureDescription}>{feature.description}</Text>
      </View>
    </MotiView>
  );
};


// Main HomeScreen Component
export default function HomeScreen() {
  const features = [
    {
      title: 'Expert advice',
      description: 'Our team of horticulturists and plant pathologists provide experienced guidance.',
      icon: <BrainCircuit size={28} color={COLORS.primary} />,
    },
    {
      title: 'Accurate results',
      description: 'Our AI is trained on thousands of images, identifying diseases with 98% accuracy.',
      icon: <Microscope size={28} color={COLORS.primary} />,
    },
    {
      title: 'Safe and private',
      description: 'Your privacy and data security are our top priority. Your data is never shared.',
      icon: <ShieldCheck size={28} color={COLORS.primary} />,
    },
    {
      title: 'Supporting local businesses',
      description: 'We partner with local soil testing labs to provide you with the most accurate results.',
      icon: <Handshake size={28} color={COLORS.primary} />,
    },
  ];

  return (
    <View style={styles.container}>
      <Header />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>

        <HeroCard
          title="Instantly diagnose plant diseases"
          subtitle="Upload a photo of a plant to get started"
          imageUri="https://cdn.usegalileo.ai/sdxl10/e720a5f5-12ab-4930-9e77-07b7d7f353a1.png"
          delay={100}
        >
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => router.push('/diagnose')}
            activeOpacity={0.8}
          >
            <Camera size={24} color={COLORS.darkGreen} />
            <Text style={styles.buttonText}>Diagnose Plant</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.outlineButton}
            onPress={() => router.push('/dashboard')}
            activeOpacity={0.8}
          >
            <Text style={styles.outlineButtonText}>View Dashboard</Text>
          </TouchableOpacity>
        </HeroCard>

        <HeroCard
          title="Find a Soil Lab"
          subtitle="Get your soil tested to find out what nutrients your plants need."
          imageUri="https://cdn.usegalileo.ai/sdxl10/48050649-15bf-46cd-a224-83be3fad81c5.png"
          delay={200}
        >
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => router.push('/labs')}
            activeOpacity={0.8}
          >
            <MapPin size={24} color={COLORS.darkGreen} />
            <Text style={styles.buttonText}>Find Soil Lab</Text>
          </TouchableOpacity>
        </HeroCard>

        {/* Why Use GardenGenius Section */}
        <View style={styles.featuresSection}>
          <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 500, delay: 300 }}
          >
            <Text style={styles.sectionTitle}>Why use GardenGenius?</Text>
          </MotiView>
          <View style={styles.featuresGrid}>
            {features.map((feature, index) => (
              <FeatureCard key={index} feature={feature} index={index} />
            ))}
          </View>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Floating Chat Button */}
      <MotiView
        from={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'timing', duration: 400, delay: 500 }}
        style={styles.chatButtonContainer}
      >
        <TouchableOpacity
          style={styles.chatButton}
          onPress={() => router.push('/chat')}
          activeOpacity={0.8}
        >
          <MessageCircle size={28} color={COLORS.white} />
        </TouchableOpacity>
      </MotiView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.darkGreen,
    
  },
  scrollView: {
    flex: 1,
  },
  // Hero Card Styles
  heroContainer: {
    marginHorizontal: SIZES.padding,
    marginTop: SIZES.padding,
    borderRadius: SIZES.radius,
    overflow: 'hidden',
    elevation: 4,
    backgroundColor: COLORS.darkGreen,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  heroBackground: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  heroImageStyle: {
    borderRadius: SIZES.radius,
  },
  gradientOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: SIZES.padding * 1.5,
  },
  heroContent: {
    // Content within the gradient
  },
  heroTitle: {
    ...FONTS.h1,
    color: COLORS.white,
    marginBottom: 8,
  },
  heroSubtitle: {
    ...FONTS.body,
    color: COLORS.white,
    marginBottom: 20,
    opacity: 0.9,
  },
  // Button Styles
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 28,
    gap: 8,
  },
  buttonText: {
    ...FONTS.button,
    color: COLORS.darkGreen,
  },
  outlineButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: COLORS.white,
    marginTop: 12,
  },
  outlineButtonText: {
    ...FONTS.button,
    color: COLORS.white,
    textAlign: 'center',
  },
  // Features Section
  featuresSection: {
    padding: SIZES.padding,
  },
  sectionTitle: {
    ...FONTS.h2,
    color: COLORS.darkGreen,
    marginBottom: 20,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  // Feature Card Styles
  featureCard: {
    flexDirection: 'row',
    backgroundColor: '#1a2a1a',
    padding: SIZES.padding,
    borderRadius: SIZES.radius,
    marginBottom: SIZES.padding,
    width: '100%', // Full width on small screens
    elevation: 2,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  featureCardLarge: {
    width: '48%', // Two columns on larger screens
  },
  featureIconContainer: {
    marginRight: SIZES.padding,
    justifyContent: 'center',
  },
  featureTextContainer: {
    flex: 1,
  },
  featureTitle: {
    ...FONTS.button,
    color: COLORS.white,
    marginBottom: 4,
  },
  featureDescription: {
    ...FONTS.body,
    fontSize: 14,
    color: COLORS.white,
    opacity: 0.7,
  },
  // Floating Action Button (FAB)
  chatButtonContainer: {
    position: 'absolute',
    bottom: 100,
    right: 24,
  },
  chatButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  bottomSpacing: {
    height: 100,
  },
});