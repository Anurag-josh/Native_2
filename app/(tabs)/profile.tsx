import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { User, Settings, History, CircleHelp as HelpCircle, Shield, Globe, Moon, Bell } from 'lucide-react-native';
import { Header } from '@/components/Header';
import { router } from 'expo-router';

export default function ProfileScreen() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false); // This would come from auth context

  const profileSections = [
    {
      title: 'Account',
      items: [
        { icon: User, label: 'Personal Information', action: () => router.push('/auth/profile') },
        { icon: History, label: 'Diagnosis History', action: () => console.log('History') },
        { icon: Shield, label: 'Privacy & Security', action: () => console.log('Privacy') },
      ],
    },
    {
      title: 'Preferences',
      items: [
        { icon: Globe, label: 'Language', action: () => console.log('Language') },
        { 
          icon: Bell, 
          label: 'Notifications', 
          action: () => setNotifications(!notifications),
          hasSwitch: true,
          switchValue: notifications,
        },
        { 
          icon: Moon, 
          label: 'Dark Mode', 
          action: () => setIsDarkMode(!isDarkMode),
          hasSwitch: true,
          switchValue: isDarkMode,
        },
      ],
    },
    {
      title: 'Support',
      items: [
        { icon: HelpCircle, label: 'Help & FAQ', action: () => console.log('Help') },
        { icon: Settings, label: 'About GardenGenius', action: () => console.log('About') },
      ],
    },
  ];

  const handleAuth = () => {
    if (isAuthenticated) {
      Alert.alert(
        'Log out',
        'Are you sure you want to log out?',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Log out', style: 'destructive', onPress: () => setIsAuthenticated(false) }
        ]
      );
    } else {
      router.push('/auth/login');
    }
  };

  return (
    <View style={styles.container}>
      <Header />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Profile</Text>

        {/* User Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <User size={32} color="#17cf1d" />
            </View>
          </View>
          
          {isAuthenticated ? (
            <View style={styles.userInfo}>
              <Text style={styles.userName}>John Gardner</Text>
              <Text style={styles.userEmail}>john@example.com</Text>
              <Text style={styles.memberSince}>Member since January 2024</Text>
            </View>
          ) : (
            <View style={styles.guestInfo}>
              <Text style={styles.guestTitle}>Welcome to GardenGenius</Text>
              <Text style={styles.guestSubtitle}>Sign up to save your diagnoses and get personalized tips</Text>
            </View>
          )}
        </View>

        {/* Profile Sections */}
        {profileSections.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.sectionItems}>
              {section.items.map((item, itemIndex) => (
                <TouchableOpacity
                  key={itemIndex}
                  style={styles.settingItem}
                  onPress={item.action}
                  activeOpacity={0.7}
                >
                  <View style={styles.settingLeft}>
                    <View style={styles.settingIcon}>
                      <item.icon size={20} color="#4e9750" />
                    </View>
                    <Text style={styles.settingLabel}>{item.label}</Text>
                  </View>
                  
                  {item.hasSwitch ? (
                    <Switch
                      value={item.switchValue}
                      onValueChange={item.action}
                      trackColor={{ false: '#374151', true: '#17cf1d' }}
                      thumbColor={item.switchValue ? 'white' : '#6b7280'}
                    />
                  ) : (
                    <Text style={styles.settingArrow}>›</Text>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        {/* Auth Button */}
        <TouchableOpacity
          style={[styles.authButton, !isAuthenticated && styles.signUpButton]}
          onPress={handleAuth}
          activeOpacity={0.8}
        >
          <Text style={[styles.authButtonText, !isAuthenticated && styles.signUpButtonText]}>
            {isAuthenticated ? 'Log out' : 'Sign up / Log in'}
          </Text>
        </TouchableOpacity>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0e1b0e', // dark green bg
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    color: '#ffffff', // white text
    marginBottom: 24,
  },
  profileHeader: {
    backgroundColor: '#1b2d1b', // darker green card
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#2d3f2d',
    alignItems: 'center',
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#264d26',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#17cf1d',
  },
  userInfo: {
    alignItems: 'center',
  },
  userName: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#a7f3a7',
    marginBottom: 8,
  },
  memberSince: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#9ca3af',
  },
  guestInfo: {
    alignItems: 'center',
  },
  guestTitle: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  guestSubtitle: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#a7f3a7',
    textAlign: 'center',
    lineHeight: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: '#ffffff',
    marginBottom: 12,
    marginLeft: 4,
  },
  sectionItems: {
    backgroundColor: '#1b2d1b',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#2d3f2d',
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2d3f2d',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#264d26',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingLabel: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: '#e5e7eb',
  },
  settingArrow: {
    fontSize: 20,
    color: '#9ca3af',
    fontFamily: 'Inter-Regular',
  },
  authButton: {
    backgroundColor: '#ef4444',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  signUpButton: {
    backgroundColor: '#17cf1d',
  },
  authButtonText: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: 'white',
  },
  signUpButtonText: {
    color: 'white',
  },
  bottomSpacing: {
    height: 100,
  },
});
