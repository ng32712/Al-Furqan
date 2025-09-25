
import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { commonStyles, colors } from '../../styles/commonStyles';
import { useAudio } from '../../contexts/AudioContext';
import { generateAudioTracks, reciters, popularSurahs, formatDuration } from '../../data/audioData';
import { getSurahByNumber } from '../../data/quranData';
import Icon from '../../components/Icon';
import Svg, { Circle } from 'react-native-svg';

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  playerCard: {
    backgroundColor: colors.card,
    margin: 20,
    borderRadius: 20,
    padding: 24,
    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.15)',
    elevation: 8,
  },
  trackInfo: {
    alignItems: 'center',
    marginBottom: 24,
  },
  trackTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
    marginBottom: 8,
  },
  trackSubtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 4,
  },
  reciterName: {
    fontSize: 14,
    color: colors.primary,
    textAlign: 'center',
  },
  progressContainer: {
    marginBottom: 24,
  },
  progressBar: {
    height: 4,
    backgroundColor: colors.border,
    borderRadius: 2,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  controlsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  controlButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.backgroundAlt,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 8,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    elevation: 2,
  },
  playButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.2)',
    elevation: 4,
  },
  secondaryControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 24,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.backgroundAlt,
  },
  secondaryButtonText: {
    fontSize: 12,
    color: colors.text,
    marginLeft: 4,
  },
  activeSecondaryButton: {
    backgroundColor: colors.primary,
  },
  activeSecondaryButtonText: {
    color: colors.backgroundAlt,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 12,
  },
  reciterCard: {
    backgroundColor: colors.card,
    marginHorizontal: 20,
    marginVertical: 6,
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    elevation: 2,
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
  surahCard: {
    backgroundColor: colors.card,
    marginHorizontal: 20,
    marginVertical: 4,
    padding: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  surahNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  surahNumberText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.backgroundAlt,
  },
  surahName: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.text,
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: colors.textSecondary,
    marginTop: 12,
  },
});

const PlayerScreen: React.FC = () => {
  const {
    currentTrack,
    isPlaying,
    isLoading,
    position,
    duration,
    volume,
    repeatMode,
    shuffleMode,
    favorites,
    play,
    pause,
    nextTrack,
    previousTrack,
    playTrack,
    setRepeatMode,
    toggleShuffle,
    toggleFavorite,
    addToPlaylist,
  } = useAudio();

  const [selectedReciter, setSelectedReciter] = useState(reciters[0].id);
  const [availableTracks] = useState(generateAudioTracks());

  const handlePlayPause = async () => {
    if (isPlaying) {
      await pause();
    } else {
      await play();
    }
  };

  const handleReciterSelect = (reciterId: string) => {
    setSelectedReciter(reciterId);
  };

  const handleSurahPlay = async (surahNumber: number) => {
    const track = availableTracks.find(
      t => t.surahNumber === surahNumber && t.id.startsWith(selectedReciter)
    );
    if (track) {
      await playTrack(track);
    }
  };

  const handleRepeatToggle = () => {
    const modes: ('off' | 'one' | 'all')[] = ['off', 'one', 'all'];
    const currentIndex = modes.indexOf(repeatMode);
    const nextIndex = (currentIndex + 1) % modes.length;
    setRepeatMode(modes[nextIndex]);
  };

  const getRepeatIcon = () => {
    switch (repeatMode) {
      case 'one': return 'repeat-one';
      case 'all': return 'repeat';
      default: return 'repeat';
    }
  };

  const progressPercentage = duration > 0 ? (position / duration) * 100 : 0;
  const currentSurah = currentTrack ? getSurahByNumber(currentTrack.surahNumber) : null;

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Icon name="musical-notes" size={48} color={colors.primary} />
          <Text style={styles.loadingText}>Loading audio...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Current Player */}
        {currentTrack && (
          <View style={styles.playerCard}>
            <View style={styles.trackInfo}>
              <Text style={styles.trackTitle}>
                {currentSurah?.englishName || `Surah ${currentTrack.surahNumber}`}
              </Text>
              <Text style={styles.trackSubtitle}>
                {currentSurah?.arabicName}
              </Text>
              <Text style={styles.reciterName}>
                {currentTrack.reciter}
              </Text>
            </View>

            {/* Progress Bar */}
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View 
                  style={[styles.progressFill, { width: `${progressPercentage}%` }]} 
                />
              </View>
              <View style={styles.timeContainer}>
                <Text style={styles.timeText}>{formatDuration(position)}</Text>
                <Text style={styles.timeText}>{formatDuration(duration)}</Text>
              </View>
            </View>

            {/* Main Controls */}
            <View style={styles.controlsContainer}>
              <TouchableOpacity style={styles.controlButton} onPress={previousTrack}>
                <Icon name="play-skip-back" size={24} color={colors.text} />
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.playButton} onPress={handlePlayPause}>
                <Icon 
                  name={isPlaying ? "pause" : "play"} 
                  size={32} 
                  color={colors.backgroundAlt} 
                />
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.controlButton} onPress={nextTrack}>
                <Icon name="play-skip-forward" size={24} color={colors.text} />
              </TouchableOpacity>
            </View>

            {/* Secondary Controls */}
            <View style={styles.secondaryControls}>
              <TouchableOpacity 
                style={[
                  styles.secondaryButton,
                  shuffleMode && styles.activeSecondaryButton
                ]}
                onPress={toggleShuffle}
              >
                <Icon 
                  name="shuffle" 
                  size={16} 
                  color={shuffleMode ? colors.backgroundAlt : colors.text} 
                />
                <Text style={[
                  styles.secondaryButtonText,
                  shuffleMode && styles.activeSecondaryButtonText
                ]}>
                  Shuffle
                </Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[
                  styles.secondaryButton,
                  repeatMode !== 'off' && styles.activeSecondaryButton
                ]}
                onPress={handleRepeatToggle}
              >
                <Icon 
                  name={getRepeatIcon()} 
                  size={16} 
                  color={repeatMode !== 'off' ? colors.backgroundAlt : colors.text} 
                />
                <Text style={[
                  styles.secondaryButtonText,
                  repeatMode !== 'off' && styles.activeSecondaryButtonText
                ]}>
                  Repeat
                </Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[
                  styles.secondaryButton,
                  currentTrack && favorites.includes(currentTrack.id) && styles.activeSecondaryButton
                ]}
                onPress={() => currentTrack && toggleFavorite(currentTrack.id)}
              >
                <Icon 
                  name={currentTrack && favorites.includes(currentTrack.id) ? "heart" : "heart-outline"} 
                  size={16} 
                  color={currentTrack && favorites.includes(currentTrack.id) ? colors.backgroundAlt : colors.text} 
                />
                <Text style={[
                  styles.secondaryButtonText,
                  currentTrack && favorites.includes(currentTrack.id) && styles.activeSecondaryButtonText
                ]}>
                  Favorite
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Reciters */}
        <Text style={styles.sectionTitle}>Select Reciter</Text>
        {reciters.map((reciter) => (
          <TouchableOpacity
            key={reciter.id}
            style={[
              styles.reciterCard,
              selectedReciter === reciter.id && { backgroundColor: colors.primary }
            ]}
            onPress={() => handleReciterSelect(reciter.id)}
          >
            <View style={styles.reciterInfo}>
              <Text style={[
                styles.reciterName,
                selectedReciter === reciter.id && { color: colors.backgroundAlt }
              ]}>
                {reciter.name}
              </Text>
              <Text style={[
                styles.reciterCountry,
                selectedReciter === reciter.id && { color: colors.backgroundAlt }
              ]}>
                {reciter.country}
              </Text>
            </View>
            <Icon 
              name={selectedReciter === reciter.id ? "checkmark-circle" : "radio-button-off"} 
              size={24} 
              color={selectedReciter === reciter.id ? colors.backgroundAlt : colors.textSecondary} 
            />
          </TouchableOpacity>
        ))}

        {/* Popular Surahs */}
        <Text style={styles.sectionTitle}>Popular Surahs</Text>
        {popularSurahs.map((surah) => (
          <TouchableOpacity
            key={surah.number}
            style={styles.surahCard}
            onPress={() => handleSurahPlay(surah.number)}
          >
            <View style={styles.surahNumber}>
              <Text style={styles.surahNumberText}>{surah.number}</Text>
            </View>
            <Text style={styles.surahName}>{surah.name}</Text>
            <TouchableOpacity
              onPress={() => {
                const track = availableTracks.find(
                  t => t.surahNumber === surah.number && t.id.startsWith(selectedReciter)
                );
                if (track) {
                  addToPlaylist(track);
                }
              }}
            >
              <Icon name="add-circle-outline" size={24} color={colors.primary} />
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default PlayerScreen;
