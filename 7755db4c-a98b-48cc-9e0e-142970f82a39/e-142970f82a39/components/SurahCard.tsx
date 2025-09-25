
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../styles/commonStyles';
import { Surah } from '../data/quranData';
import { useAudio } from '../contexts/AudioContext';
import { getTracksBySurah, reciters } from '../data/audioData';
import Icon from './Icon';

interface SurahCardProps {
  surah: Surah;
  onPress: () => void;
}

export default function SurahCard({ surah, onPress }: SurahCardProps) {
  const { playTrack, addToPlaylist } = useAudio();
  const [showActions, setShowActions] = useState(false);

  const handlePlayPress = async (e: any) => {
    e.stopPropagation();
    const tracks = getTracksBySurah(surah.number);
    const defaultTrack = tracks.find(t => t.id.startsWith('mishary')); // Default to Mishary
    if (defaultTrack) {
      await playTrack(defaultTrack);
    }
  };

  const handleAddToPlaylist = (e: any) => {
    e.stopPropagation();
    const tracks = getTracksBySurah(surah.number);
    const defaultTrack = tracks.find(t => t.id.startsWith('mishary'));
    if (defaultTrack) {
      addToPlaylist(defaultTrack);
    }
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.numberContainer}>
        <Text style={styles.number}>{surah.number}</Text>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.arabicName}>{surah.arabicName}</Text>
        <Text style={styles.englishName}>{surah.englishName}</Text>
        <View style={styles.info}>
          <Text style={styles.infoText}>{surah.numberOfVerses} verses</Text>
          <Text style={styles.dot}>•</Text>
          <Text style={styles.infoText}>{surah.revelationType}</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionButton} onPress={handlePlayPress}>
          <Icon name="play-circle" size={24} color={colors.primary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={handleAddToPlaylist}>
          <Icon name="add-circle-outline" size={24} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    marginVertical: 6,
    marginHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.1)',
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  numberContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  number: {
    color: colors.backgroundAlt,
    fontSize: 16,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  arabicName: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'right',
    marginBottom: 4,
  },
  englishName: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.textSecondary,
    marginBottom: 4,
  },
  info: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  dot: {
    fontSize: 12,
    color: colors.textSecondary,
    marginHorizontal: 8,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    marginLeft: 8,
    padding: 4,
  },
});
