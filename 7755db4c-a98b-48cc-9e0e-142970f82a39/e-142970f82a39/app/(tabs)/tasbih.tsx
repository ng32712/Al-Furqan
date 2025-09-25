
import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Vibration } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { commonStyles, colors } from '../../styles/commonStyles';
import Icon from '../../components/Icon';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import Svg, { Circle } from 'react-native-svg';
import MiniPlayer from '../../components/MiniPlayer';

const TASBIH_STORAGE_KEY = 'tasbih_count';
const TARGET_COUNT = 33;

export default function TasbihScreen() {
  const [count, setCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [currentDhikr, setCurrentDhikr] = useState(0);
  const [isVibrationEnabled, setIsVibrationEnabled] = useState(true);

  const dhikrList = [
    { arabic: 'سُبْحَانَ اللَّهِ', transliteration: 'Subhan Allah', meaning: 'Glory be to Allah' },
    { arabic: 'الْحَمْدُ لِلَّهِ', transliteration: 'Alhamdulillah', meaning: 'Praise be to Allah' },
    { arabic: 'اللَّهُ أَكْبَرُ', transliteration: 'Allahu Akbar', meaning: 'Allah is the Greatest' },
    { arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ', transliteration: 'La ilaha illa Allah', meaning: 'There is no god but Allah' },
  ];

  useEffect(() => {
    loadCount();
  }, []);

  useEffect(() => {
    saveCount();
  }, [count, totalCount]);

  const loadCount = async () => {
    try {
      const savedData = await AsyncStorage.getItem(TASBIH_STORAGE_KEY);
      if (savedData) {
        const { count: savedCount, totalCount: savedTotalCount } = JSON.parse(savedData);
        setCount(savedCount || 0);
        setTotalCount(savedTotalCount || 0);
      }
    } catch (error) {
      console.log('Error loading tasbih count:', error);
    }
  };

  const saveCount = async () => {
    try {
      await AsyncStorage.setItem(TASBIH_STORAGE_KEY, JSON.stringify({ count, totalCount }));
    } catch (error) {
      console.log('Error saving tasbih count:', error);
    }
  };

  const incrementCount = async () => {
    const newCount = count + 1;
    const newTotalCount = totalCount + 1;
    
    setCount(newCount);
    setTotalCount(newTotalCount);

    // Haptic feedback
    if (isVibrationEnabled) {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    // Check if reached target count
    if (newCount === TARGET_COUNT) {
      if (isVibrationEnabled) {
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      }
      // Auto-advance to next dhikr or reset
      setTimeout(() => {
        if (currentDhikr < dhikrList.length - 1) {
          setCurrentDhikr(currentDhikr + 1);
        }
        setCount(0);
      }, 1000);
    }

    console.log('Tasbih count incremented:', newCount);
  };

  const resetCount = () => {
    setCount(0);
    console.log('Tasbih count reset');
  };

  const resetAll = () => {
    setCount(0);
    setTotalCount(0);
    setCurrentDhikr(0);
    console.log('All tasbih counts reset');
  };

  const nextDhikr = () => {
    setCurrentDhikr((prev) => (prev + 1) % dhikrList.length);
    setCount(0);
  };

  const previousDhikr = () => {
    setCurrentDhikr((prev) => (prev - 1 + dhikrList.length) % dhikrList.length);
    setCount(0);
  };

  const progress = (count / TARGET_COUNT) * 100;
  const circumference = 2 * Math.PI * 90;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <SafeAreaView style={commonStyles.container}>
      {/* Header */}
      <View style={commonStyles.header}>
        <Text style={commonStyles.headerTitle}>Digital Tasbih</Text>
        <TouchableOpacity onPress={() => setIsVibrationEnabled(!isVibrationEnabled)}>
          <Icon 
            name={isVibrationEnabled ? "phone-portrait" : "phone-portrait-outline"} 
            size={24} 
            color={colors.backgroundAlt} 
          />
        </TouchableOpacity>
      </View>

      <View style={styles.container}>
        {/* Current Dhikr */}
        <View style={styles.dhikrSection}>
          <View style={styles.dhikrNavigation}>
            <TouchableOpacity onPress={previousDhikr} style={styles.navButton}>
              <Icon name="chevron-back" size={24} color={colors.primary} />
            </TouchableOpacity>
            
            <View style={styles.dhikrContent}>
              <Text style={styles.dhikrArabic}>{dhikrList[currentDhikr].arabic}</Text>
              <Text style={styles.dhikrTransliteration}>{dhikrList[currentDhikr].transliteration}</Text>
              <Text style={styles.dhikrMeaning}>{dhikrList[currentDhikr].meaning}</Text>
            </View>
            
            <TouchableOpacity onPress={nextDhikr} style={styles.navButton}>
              <Icon name="chevron-forward" size={24} color={colors.primary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Progress Circle */}
        <View style={styles.progressSection}>
          <View style={styles.progressCircle}>
            <Svg width={200} height={200}>
              {/* Background circle */}
              <Circle
                cx={100}
                cy={100}
                r={90}
                fill="none"
                stroke={colors.border}
                strokeWidth={8}
              />
              {/* Progress circle */}
              <Circle
                cx={100}
                cy={100}
                r={90}
                fill="none"
                stroke={colors.primary}
                strokeWidth={8}
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                transform="rotate(-90 100 100)"
              />
            </Svg>
            
            <View style={styles.countDisplay}>
              <Text style={styles.currentCount}>{count}</Text>
              <Text style={styles.targetCount}>/ {TARGET_COUNT}</Text>
            </View>
          </View>
        </View>

        {/* Counter Button */}
        <TouchableOpacity style={styles.counterButton} onPress={incrementCount}>
          <Text style={styles.counterButtonText}>TAP TO COUNT</Text>
        </TouchableOpacity>

        {/* Stats */}
        <View style={styles.statsSection}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{totalCount}</Text>
            <Text style={styles.statLabel}>Total Count</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{Math.floor(totalCount / TARGET_COUNT)}</Text>
            <Text style={styles.statLabel}>Completed Rounds</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.actionButton} onPress={resetCount}>
            <Icon name="refresh" size={20} color={colors.primary} />
            <Text style={styles.actionButtonText}>Reset Current</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.actionButton, styles.dangerButton]} onPress={resetAll}>
            <Icon name="trash" size={20} color={colors.backgroundAlt} />
            <Text style={[styles.actionButtonText, styles.dangerButtonText]}>Reset All</Text>
          </TouchableOpacity>
        </View>
      </View>
      
      <MiniPlayer />
    </SafeAreaView>
  );
}

const styles = {
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
  },
  dhikrSection: {
    width: '100%',
    marginBottom: 30,
  },
  dhikrNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  navButton: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: colors.backgroundAlt,
    borderWidth: 1,
    borderColor: colors.border,
  },
  dhikrContent: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 20,
    backgroundColor: colors.backgroundAlt,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  dhikrArabic: {
    fontSize: 28,
    fontWeight: '600',
    color: colors.arabicText,
    textAlign: 'center',
    marginBottom: 12,
  },
  dhikrTransliteration: {
    fontSize: 18,
    fontWeight: '500',
    color: colors.primary,
    textAlign: 'center',
    marginBottom: 8,
  },
  dhikrMeaning: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  progressSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  progressCircle: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  countDisplay: {
    position: 'absolute',
    alignItems: 'center',
  },
  currentCount: {
    fontSize: 48,
    fontWeight: '700',
    color: colors.primary,
  },
  targetCount: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  counterButton: {
    backgroundColor: colors.primary,
    width: 200,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.15)',
    elevation: 6,
  },
  counterButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.backgroundAlt,
  },
  statsSection: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: 30,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.backgroundAlt,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  actionButtons: {
    flexDirection: 'row',
    width: '100%',
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.backgroundAlt,
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  dangerButton: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.primary,
    marginLeft: 8,
  },
  dangerButtonText: {
    color: colors.backgroundAlt,
  },
};
