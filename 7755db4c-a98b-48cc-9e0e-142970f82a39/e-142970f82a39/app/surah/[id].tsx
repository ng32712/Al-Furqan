
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, router } from 'expo-router';
import { commonStyles, colors } from '../../styles/commonStyles';
import { getSurahByNumber } from '../../data/quranData';
import VerseCard from '../../components/VerseCard';
import SimpleBottomSheet from '../../components/BottomSheet';
import Icon from '../../components/Icon';
import { useAudio } from '../../contexts/AudioContext';
import { getTracksBySurah, reciters } from '../../data/audioData';
import MiniPlayer from '../../components/MiniPlayer';

export default function SurahScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [showTranslation, setShowTranslation] = useState(true);
  const [showBottomSheet, setShowBottomSheet] = useState(false);
  const [showAudioSheet, setShowAudioSheet] = useState(false);
  
  const { playTrack, currentTrack } = useAudio();

  const surahNumber = parseInt(id || '1', 10);
  const surah = getSurahByNumber(surahNumber);

  if (!surah) {
    return (
      <SafeAreaView style={commonStyles.container}>
        <View style={[commonStyles.container, { justifyContent: 'center', alignItems: 'center' }]}>
          <Text style={commonStyles.text}>Surah not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  const handleSettingsPress = () => {
    setShowBottomSheet(true);
    console.log('Settings pressed');
  };

  return (
    <SafeAreaView style={commonStyles.container}>
      {/* Header */}
      <View style={commonStyles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Icon name="arrow-back" size={24} color={colors.backgroundAlt} />
        </TouchableOpacity>
        <Text style={commonStyles.headerTitle}>{surah.englishName}</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity onPress={() => setShowAudioSheet(true)} style={styles.headerButton}>
            <Icon name="musical-notes" size={24} color={colors.backgroundAlt} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleSettingsPress} style={styles.headerButton}>
            <Icon name="settings" size={24} color={colors.backgroundAlt} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Surah Info */}
      <View style={styles.surahInfo}>
        <Text style={styles.surahNameArabic}>{surah.arabicName}</Text>
        <Text style={styles.surahNameEnglish}>{surah.englishName}</Text>
        <Text style={styles.surahDetails}>
          {surah.numberOfVerses} verses • {surah.revelationType}
        </Text>
      </View>

      {/* Verses */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Bismillah (except for Surah At-Tawbah) */}
        {surahNumber !== 9 && (
          <View style={styles.bismillahContainer}>
            <Text style={styles.bismillah}>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</Text>
          </View>
        )}

        {surah.verses.map((verse) => (
          <VerseCard
            key={verse.number}
            verse={verse}
            showTranslation={showTranslation}
          />
        ))}

        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Audio Bottom Sheet */}
      <SimpleBottomSheet
        isVisible={showAudioSheet}
        onClose={() => setShowAudioSheet(false)}
      >
        <View style={styles.bottomSheetContent}>
          <Text style={styles.bottomSheetTitle}>Select Reciter</Text>
          {reciters.map((reciter) => (
            <TouchableOpacity
              key={reciter.id}
              style={styles.reciterOption}
              onPress={async () => {
                const tracks = getTracksBySurah(surahNumber);
                const track = tracks.find(t => t.id.startsWith(reciter.id));
                if (track) {
                  await playTrack(track);
                  setShowAudioSheet(false);
                }
              }}
            >
              <View style={styles.reciterInfo}>
                <Text style={styles.reciterName}>{reciter.name}</Text>
                <Text style={styles.reciterCountry}>{reciter.country}</Text>
              </View>
              <Icon name="play-circle" size={24} color={colors.primary} />
            </TouchableOpacity>
          ))}
        </View>
      </SimpleBottomSheet>

      {/* Settings Bottom Sheet */}
      <SimpleBottomSheet
        isVisible={showBottomSheet}
        onClose={() => setShowBottomSheet(false)}
      >
        <View style={styles.bottomSheetContent}>
          <Text style={styles.bottomSheetTitle}>Reading Settings</Text>
          
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Show Translation</Text>
            <TouchableOpacity
              style={[styles.toggle, showTranslation && styles.toggleActive]}
              onPress={() => setShowTranslation(!showTranslation)}
            >
              <Text style={[styles.toggleText, showTranslation && styles.toggleTextActive]}>
                {showTranslation ? 'ON' : 'OFF'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </SimpleBottomSheet>

      {/* Mini Player */}
      <MiniPlayer />
    </SafeAreaView>
  );
}

const styles = {
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerButton: {
    marginLeft: 16,
  },
  surahInfo: {
    backgroundColor: colors.backgroundAlt,
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  surahNameArabic: {
    fontSize: 28,
    fontWeight: '600',
    color: colors.arabicText,
    marginBottom: 8,
  },
  surahNameEnglish: {
    fontSize: 20,
    fontWeight: '500',
    color: colors.text,
    marginBottom: 8,
  },
  surahDetails: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  scrollView: {
    flex: 1,
  },
  bismillahContainer: {
    backgroundColor: colors.backgroundAlt,
    padding: 20,
    alignItems: 'center',
    marginBottom: 10,
  },
  bismillah: {
    fontSize: 24,
    color: colors.arabicText,
    textAlign: 'center',
  },
  bottomPadding: {
    height: 80,
  },
  bottomSheetContent: {
    padding: 20,
  },
  bottomSheetTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 20,
    textAlign: 'center',
  },
  reciterOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  reciterInfo: {
    flex: 1,
  },
  reciterName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  reciterCountry: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  settingLabel: {
    fontSize: 16,
    color: colors.text,
  },
  toggle: {
    backgroundColor: colors.grey,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    minWidth: 60,
    alignItems: 'center',
  },
  toggleActive: {
    backgroundColor: colors.primary,
  },
  toggleText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.backgroundAlt,
  },
  toggleTextActive: {
    color: colors.backgroundAlt,
  },
};
