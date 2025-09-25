
import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { commonStyles, colors } from '../../styles/commonStyles';
import { calculatePrayerTimes, getNextPrayer, PrayerTime, DailyPrayerTimes } from '../../data/prayerTimes';
import { useLocation } from '../../hooks/useLocation';
import Icon from '../../components/Icon';
import { Audio } from 'expo-av';
import * as Notifications from 'expo-notifications';
import MiniPlayer from '../../components/MiniPlayer';

export default function PrayerScreen() {
  const { location, loading, error } = useLocation();
  const [prayerTimes, setPrayerTimes] = useState<DailyPrayerTimes | null>(null);
  const [nextPrayer, setNextPrayer] = useState<PrayerTime | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (location) {
      const times = calculatePrayerTimes(location.latitude, location.longitude, new Date());
      setPrayerTimes(times);
      setNextPrayer(getNextPrayer(times.prayers));
    }
  }, [location]);

  useEffect(() => {
    setupNotifications();
  }, []);

  const setupNotifications = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    setNotificationsEnabled(status === 'granted');
  };

  const playAdhan = async () => {
    try {
      // In a real app, you'd have an actual Adhan audio file
      Alert.alert('Adhan', 'Playing Adhan call to prayer...');
      console.log('Playing Adhan audio');
    } catch (error) {
      console.log('Error playing Adhan:', error);
    }
  };

  const getTimeUntilNextPrayer = (): string => {
    if (!nextPrayer) return '';
    
    const [hours, minutes] = nextPrayer.time.split(':').map(Number);
    const prayerTime = new Date();
    prayerTime.setHours(hours, minutes, 0, 0);
    
    const now = new Date();
    const diff = prayerTime.getTime() - now.getTime();
    
    if (diff < 0) {
      // Next prayer is tomorrow
      prayerTime.setDate(prayerTime.getDate() + 1);
      const newDiff = prayerTime.getTime() - now.getTime();
      const hoursLeft = Math.floor(newDiff / (1000 * 60 * 60));
      const minutesLeft = Math.floor((newDiff % (1000 * 60 * 60)) / (1000 * 60));
      return `${hoursLeft}h ${minutesLeft}m`;
    }
    
    const hoursLeft = Math.floor(diff / (1000 * 60 * 60));
    const minutesLeft = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hoursLeft}h ${minutesLeft}m`;
  };

  if (loading) {
    return (
      <SafeAreaView style={commonStyles.container}>
        <View style={[commonStyles.container, { justifyContent: 'center', alignItems: 'center' }]}>
          <Text style={commonStyles.text}>Getting your location...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={commonStyles.container}>
        <View style={[commonStyles.container, { justifyContent: 'center', alignItems: 'center' }]}>
          <Text style={commonStyles.text}>Error: {error}</Text>
          <Text style={[commonStyles.text, { marginTop: 10 }]}>Please enable location services</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={commonStyles.container}>
      {/* Header */}
      <View style={commonStyles.header}>
        <Text style={commonStyles.headerTitle}>Prayer Times</Text>
        <TouchableOpacity onPress={playAdhan}>
          <Icon name="volume-high" size={24} color={colors.backgroundAlt} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Current Time */}
        <View style={styles.currentTimeSection}>
          <Text style={styles.currentTime}>
            {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </Text>
          <Text style={styles.currentDate}>
            {currentTime.toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </Text>
        </View>

        {/* Next Prayer */}
        {nextPrayer && (
          <View style={styles.nextPrayerCard}>
            <Text style={styles.nextPrayerLabel}>Next Prayer</Text>
            <Text style={styles.nextPrayerName}>{nextPrayer.name}</Text>
            <Text style={styles.nextPrayerArabic}>{nextPrayer.arabicName}</Text>
            <Text style={styles.nextPrayerTime}>{nextPrayer.time}</Text>
            <Text style={styles.timeRemaining}>in {getTimeUntilNextPrayer()}</Text>
          </View>
        )}

        {/* Prayer Times List */}
        {prayerTimes && (
          <View style={styles.prayerTimesSection}>
            <Text style={styles.sectionTitle}>Today's Prayer Times</Text>
            {prayerTimes.prayers.map((prayer, index) => (
              <View key={index} style={styles.prayerTimeCard}>
                <View style={styles.prayerInfo}>
                  <Text style={styles.prayerName}>{prayer.name}</Text>
                  <Text style={styles.prayerArabic}>{prayer.arabicName}</Text>
                </View>
                <Text style={styles.prayerTime}>{prayer.time}</Text>
              </View>
            ))}
          </View>
        )}

        <View style={styles.bottomPadding} />
      </ScrollView>
      
      <MiniPlayer />
    </SafeAreaView>
  );
}

const styles = {
  scrollView: {
    flex: 1,
  },
  currentTimeSection: {
    backgroundColor: colors.backgroundAlt,
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  currentTime: {
    fontSize: 36,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 8,
  },
  currentDate: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  nextPrayerCard: {
    backgroundColor: colors.primary,
    margin: 20,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.15)',
    elevation: 6,
  },
  nextPrayerLabel: {
    fontSize: 14,
    color: colors.backgroundAlt,
    opacity: 0.8,
    marginBottom: 8,
  },
  nextPrayerName: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.backgroundAlt,
    marginBottom: 4,
  },
  nextPrayerArabic: {
    fontSize: 20,
    color: colors.backgroundAlt,
    marginBottom: 12,
  },
  nextPrayerTime: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.backgroundAlt,
    marginBottom: 8,
  },
  timeRemaining: {
    fontSize: 16,
    color: colors.backgroundAlt,
    opacity: 0.9,
  },
  prayerTimesSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 16,
  },
  prayerTimeCard: {
    backgroundColor: colors.backgroundAlt,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.1)',
    elevation: 3,
  },
  prayerInfo: {
    flex: 1,
  },
  prayerName: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  prayerArabic: {
    fontSize: 16,
    color: colors.arabicText,
  },
  prayerTime: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.primary,
  },
  bottomPadding: {
    height: 80,
  },
};
