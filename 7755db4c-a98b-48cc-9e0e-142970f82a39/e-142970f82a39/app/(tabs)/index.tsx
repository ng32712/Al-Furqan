
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { commonStyles, colors } from '../../styles/commonStyles';
import { getAllSurahs } from '../../data/quranData';
import SurahCard from '../../components/SurahCard';
import Icon from '../../components/Icon';
import MiniPlayer from '../../components/MiniPlayer';

export default function HomeScreen() {
  const [searchVisible, setSearchVisible] = useState(false);
  const surahs = getAllSurahs();

  const handleSurahPress = (surahNumber: number) => {
    console.log('Navigating to surah:', surahNumber);
    router.push(`/surah/${surahNumber}`);
  };

  return (
    <SafeAreaView style={commonStyles.container}>
      {/* Header */}
      <View style={commonStyles.header}>
        <Text style={commonStyles.headerTitle}>Al-Furqan</Text>
        <TouchableOpacity onPress={() => setSearchVisible(!searchVisible)}>
          <Icon name="search" size={24} color={colors.backgroundAlt} />
        </TouchableOpacity>
      </View>

      {/* Welcome Section */}
      <View style={styles.welcomeSection}>
        <Text style={styles.welcomeText}>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</Text>
        <Text style={styles.welcomeSubtext}>In the name of Allah, the Most Gracious, the Most Merciful</Text>
      </View>

      {/* Surahs List */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Surahs</Text>
          <Text style={styles.sectionSubtitle}>{surahs.length} chapters</Text>
        </View>

        {surahs.map((surah) => (
          <SurahCard
            key={surah.number}
            surah={surah}
            onPress={() => handleSurahPress(surah.number)}
          />
        ))}

        <View style={styles.bottomPadding} />
      </ScrollView>
      
      {/* Mini Player */}
      <MiniPlayer />
    </SafeAreaView>
  );
}

const styles = {
  welcomeSection: {
    backgroundColor: colors.backgroundAlt,
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.arabicText,
    textAlign: 'center',
    marginBottom: 8,
  },
  welcomeSubtext: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
  },
  sectionHeader: {
    padding: 20,
    paddingBottom: 10,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  bottomPadding: {
    height: 80,
  },
};
