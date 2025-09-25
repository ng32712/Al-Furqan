
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { commonStyles, colors } from '../../styles/commonStyles';
import { useAudio } from '../../contexts/AudioContext';
import { getSurahByNumber } from '../../data/quranData';
import { formatDuration } from '../../data/audioData';
import Icon from '../../components/Icon';
import MiniPlayer from '../../components/MiniPlayer';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.backgroundAlt,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyIcon: {
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  playlistStats: {
    backgroundColor: colors.card,
    margin: 20,
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-around',
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    elevation: 2,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    textTransform: 'uppercase',
  },
  controlsRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 12,
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.backgroundAlt,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  playAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  playAllText: {
    color: colors.backgroundAlt,
    fontWeight: '600',
    marginLeft: 8,
  },
  shuffleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundAlt,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  shuffleText: {
    color: colors.text,
    fontWeight: '600',
    marginLeft: 8,
  },
  trackItem: {
    backgroundColor: colors.card,
    marginHorizontal: 20,
    marginVertical: 4,
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.1)',
    elevation: 1,
  },
  currentTrack: {
    backgroundColor: colors.primary,
  },
  trackNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  currentTrackNumber: {
    backgroundColor: colors.backgroundAlt,
  },
  trackNumberText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.backgroundAlt,
  },
  currentTrackNumberText: {
    color: colors.primary,
  },
  trackInfo: {
    flex: 1,
    marginRight: 12,
  },
  trackTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  currentTrackTitle: {
    color: colors.backgroundAlt,
  },
  trackSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  currentTrackSubtitle: {
    color: colors.backgroundAlt,
  },
  trackActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    marginLeft: 12,
  },
  bottomPadding: {
    height: 80,
  },
});

const PlaylistScreen: React.FC = () => {
  const {
    playlist,
    currentTrack,
    isPlaying,
    playTrack,
    removeFromPlaylist,
    clearPlaylist,
    setPlaylist,
    toggleShuffle,
    shuffleMode,
  } = useAudio();

  const [isEditing, setIsEditing] = useState(false);

  const totalDuration = playlist.reduce((total, track) => total + (track.duration || 0), 0);

  const handlePlayAll = async () => {
    if (playlist.length > 0) {
      await playTrack(playlist[0]);
    }
  };

  const handleShufflePlay = async () => {
    if (playlist.length > 0) {
      const shuffledPlaylist = [...playlist].sort(() => Math.random() - 0.5);
      setPlaylist(shuffledPlaylist);
      await playTrack(shuffledPlaylist[0]);
    }
  };

  const handleTrackPress = async (track: any) => {
    await playTrack(track);
  };

  const handleRemoveTrack = (trackId: string) => {
    Alert.alert(
      'Remove Track',
      'Are you sure you want to remove this track from your playlist?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Remove', style: 'destructive', onPress: () => removeFromPlaylist(trackId) },
      ]
    );
  };

  const handleClearPlaylist = () => {
    Alert.alert(
      'Clear Playlist',
      'Are you sure you want to remove all tracks from your playlist?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear All', style: 'destructive', onPress: clearPlaylist },
      ]
    );
  };

  if (playlist.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Playlist</Text>
        </View>
        
        <View style={styles.emptyContainer}>
          <Icon name="musical-notes-outline" size={64} color={colors.grey} style={styles.emptyIcon} />
          <Text style={styles.emptyTitle}>Your playlist is empty</Text>
          <Text style={styles.emptySubtitle}>
            Add Surahs to your playlist from the player or Surah pages to start listening
          </Text>
        </View>
        
        <MiniPlayer />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Playlist</Text>
        <View style={{ flexDirection: 'row' }}>
          <TouchableOpacity onPress={() => setIsEditing(!isEditing)} style={{ marginRight: 16 }}>
            <Icon name={isEditing ? "checkmark" : "create"} size={24} color={colors.backgroundAlt} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleClearPlaylist}>
            <Icon name="trash" size={24} color={colors.backgroundAlt} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Playlist Stats */}
        <View style={styles.playlistStats}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{playlist.length}</Text>
            <Text style={styles.statLabel}>Tracks</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{formatDuration(totalDuration)}</Text>
            <Text style={styles.statLabel}>Duration</Text>
          </View>
        </View>

        {/* Controls */}
        <View style={styles.controlsRow}>
          <TouchableOpacity style={styles.playAllButton} onPress={handlePlayAll}>
            <Icon name="play" size={16} color={colors.backgroundAlt} />
            <Text style={styles.playAllText}>Play All</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.shuffleButton} onPress={handleShufflePlay}>
            <Icon name="shuffle" size={16} color={colors.text} />
            <Text style={styles.shuffleText}>Shuffle</Text>
          </TouchableOpacity>
        </View>

        {/* Playlist Items */}
        {playlist.map((track, index) => {
          const surah = getSurahByNumber(track.surahNumber);
          const isCurrentTrack = currentTrack?.id === track.id;
          
          return (
            <TouchableOpacity
              key={track.id}
              style={[styles.trackItem, isCurrentTrack && styles.currentTrack]}
              onPress={() => handleTrackPress(track)}
            >
              <View style={[styles.trackNumber, isCurrentTrack && styles.currentTrackNumber]}>
                {isCurrentTrack && isPlaying ? (
                  <Icon name="volume-high" size={16} color={colors.primary} />
                ) : (
                  <Text style={[styles.trackNumberText, isCurrentTrack && styles.currentTrackNumberText]}>
                    {index + 1}
                  </Text>
                )}
              </View>
              
              <View style={styles.trackInfo}>
                <Text style={[styles.trackTitle, isCurrentTrack && styles.currentTrackTitle]} numberOfLines={1}>
                  {surah?.englishName || `Surah ${track.surahNumber}`}
                </Text>
                <Text style={[styles.trackSubtitle, isCurrentTrack && styles.currentTrackSubtitle]} numberOfLines={1}>
                  {track.reciter}
                </Text>
              </View>

              <View style={styles.trackActions}>
                {track.duration && (
                  <Text style={[styles.trackSubtitle, isCurrentTrack && styles.currentTrackSubtitle]}>
                    {formatDuration(track.duration)}
                  </Text>
                )}
                
                {isEditing && (
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => handleRemoveTrack(track.id)}
                  >
                    <Icon 
                      name="remove-circle" 
                      size={24} 
                      color={isCurrentTrack ? colors.backgroundAlt : colors.accent} 
                    />
                  </TouchableOpacity>
                )}
              </View>
            </TouchableOpacity>
          );
        })}

        <View style={styles.bottomPadding} />
      </ScrollView>

      <MiniPlayer />
    </SafeAreaView>
  );
};

export default PlaylistScreen;
