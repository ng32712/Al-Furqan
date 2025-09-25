
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAudio } from '../contexts/AudioContext';
import { getSurahByNumber } from '../data/quranData';
import { colors } from '../styles/commonStyles';
import Icon from './Icon';
import { router } from 'expo-router';

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    boxShadow: '0px -2px 8px rgba(0, 0, 0, 0.1)',
    elevation: 8,
  },
  trackInfo: {
    flex: 1,
    marginRight: 12,
  },
  trackTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 2,
  },
  trackSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  controlButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  progressBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: colors.border,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
  },
});

const MiniPlayer: React.FC = () => {
  const {
    currentTrack,
    isPlaying,
    position,
    duration,
    play,
    pause,
    nextTrack,
  } = useAudio();

  if (!currentTrack) {
    return null;
  }

  const surah = getSurahByNumber(currentTrack.surahNumber);
  const progressPercentage = duration > 0 ? (position / duration) * 100 : 0;

  const handlePlayPause = async () => {
    if (isPlaying) {
      await pause();
    } else {
      await play();
    }
  };

  const handleTap = () => {
    router.push('/(tabs)/player');
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.trackInfo} onPress={handleTap}>
        <Text style={styles.trackTitle} numberOfLines={1}>
          {surah?.englishName || `Surah ${currentTrack.surahNumber}`}
        </Text>
        <Text style={styles.trackSubtitle} numberOfLines={1}>
          {currentTrack.reciter}
        </Text>
      </TouchableOpacity>

      <View style={styles.controls}>
        <TouchableOpacity style={styles.controlButton} onPress={handlePlayPause}>
          <Icon 
            name={isPlaying ? "pause" : "play"} 
            size={20} 
            color={colors.backgroundAlt} 
          />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.controlButton} onPress={nextTrack}>
          <Icon name="play-skip-forward" size={20} color={colors.backgroundAlt} />
        </TouchableOpacity>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressBar}>
        <View 
          style={[styles.progressFill, { width: `${progressPercentage}%` }]} 
        />
      </View>
    </View>
  );
};

export default MiniPlayer;
