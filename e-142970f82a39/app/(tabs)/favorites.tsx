
import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { commonStyles, colors } from '../../styles/commonStyles';
import { useAudio } from '../../contexts/AudioContext';
import { getSurahByNumber } from '../../data/quranData';
import { generateAudioTracks, formatDuration, getReciterById } from '../../data/audioData';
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
  favoriteItem: {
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
  currentFavorite: {
    backgroundColor: colors.primary,
  },
  favoriteNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  currentFavoriteNumber: {
    backgroundColor: colors.backgroundAlt,
  },
  favoriteNumberText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.backgroundAlt,
  },
  currentFavoriteNumberText: {
    color: colors.primary,
  },
  favoriteInfo: {
    flex: 1,
    marginRight: 12,
  },
  favoriteTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  currentFavoriteTitle: {
    color: colors.backgroundAlt,
  },
  favoriteSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  currentFavoriteSubtitle: {
    color: colors.backgroundAlt,
  },
  favoriteActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    marginLeft: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 12,
  },
  statsCard: {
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
  bottomPadding: {
    height: 80,
  },
});

const FavoritesScreen: React.FC = () => {
  const {
    favorites,
    currentTrack,
    isPlaying,
    playTrack,
    toggleFavorite,
    addToPlaylist,
  } = useAudio();

  const [favoritesTracks, setFavoritesTracks] = useState<any[]>([]);
  const [allTracks] = useState(generateAudioTracks());

  useEffect(() => {
    // Get full track data for favorites
    const tracks = favorites.map(favoriteId => 
      allTracks.find(track => track.id === favoriteId)
    ).filter(Boolean);
    setFavoritesTracks(tracks);
  }, [favorites, allTracks]);

  const handleTrackPress = async (track: any) => {
    await playTrack(track);
  };

  const handleRemoveFavorite = (trackId: string) => {
    Alert.alert(
      'Remove Favorite',
      'Are you sure you want to remove this from your favorites?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Remove', style: 'destructive', onPress: () => toggleFavorite(trackId) },
      ]
    );
  };

  const handleAddToPlaylist = (track: any) => {
    addToPlaylist(track);
    Alert.alert('Added to Playlist', `${getSurahByNumber(track.surahNumber)?.englishName} has been added to your playlist.`);
  };

  if (favoritesTracks.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Favorites</Text>
        </View>
        
        <View style={styles.emptyContainer}>
          <Icon name="heart-outline" size={64} color={colors.grey} style={styles.emptyIcon} />
          <Text style={styles.emptyTitle}>No favorites yet</Text>
          <Text style={styles.emptySubtitle}>
            Tap the heart icon on any recitation to add it to your favorites
          </Text>
        </View>
        
        <MiniPlayer />
      </SafeAreaView>
    );
  }

  // Group favorites by reciter
  const favoritesByReciter = favoritesTracks.reduce((acc, track) => {
    const reciterId = track.id.split('_')[0];
    if (!acc[reciterId]) {
      acc[reciterId] = [];
    }
    acc[reciterId].push(track);
    return acc;
  }, {} as Record<string, any[]>);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Favorites</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Stats */}
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{favoritesTracks.length}</Text>
            <Text style={styles.statLabel}>Favorites</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{Object.keys(favoritesByReciter).length}</Text>
            <Text style={styles.statLabel}>Reciters</Text>
          </View>
        </View>

        {/* Favorites by Reciter */}
        {Object.entries(favoritesByReciter).map(([reciterId, tracks]) => {
          const reciter = getReciterById(reciterId);
          
          return (
            <View key={reciterId}>
              <Text style={styles.sectionTitle}>
                {reciter?.name || 'Unknown Reciter'}
              </Text>
              
              {tracks.map((track) => {
                const surah = getSurahByNumber(track.surahNumber);
                const isCurrentTrack = currentTrack?.id === track.id;
                
                return (
                  <TouchableOpacity
                    key={track.id}
                    style={[styles.favoriteItem, isCurrentTrack && styles.currentFavorite]}
                    onPress={() => handleTrackPress(track)}
                  >
                    <View style={[styles.favoriteNumber, isCurrentTrack && styles.currentFavoriteNumber]}>
                      {isCurrentTrack && isPlaying ? (
                        <Icon name="volume-high" size={16} color={colors.primary} />
                      ) : (
                        <Text style={[styles.favoriteNumberText, isCurrentTrack && styles.currentFavoriteNumberText]}>
                          {track.surahNumber}
                        </Text>
                      )}
                    </View>
                    
                    <View style={styles.favoriteInfo}>
                      <Text style={[styles.favoriteTitle, isCurrentTrack && styles.currentFavoriteTitle]} numberOfLines={1}>
                        {surah?.englishName || `Surah ${track.surahNumber}`}
                      </Text>
                      <Text style={[styles.favoriteSubtitle, isCurrentTrack && styles.currentFavoriteSubtitle]} numberOfLines={1}>
                        {surah?.arabicName}
                      </Text>
                    </View>

                    <View style={styles.favoriteActions}>
                      <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => handleAddToPlaylist(track)}
                      >
                        <Icon 
                          name="add-circle-outline" 
                          size={24} 
                          color={isCurrentTrack ? colors.backgroundAlt : colors.primary} 
                        />
                      </TouchableOpacity>
                      
                      <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => handleRemoveFavorite(track.id)}
                      >
                        <Icon 
                          name="heart" 
                          size={24} 
                          color={isCurrentTrack ? colors.backgroundAlt : colors.accent} 
                        />
                      </TouchableOpacity>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          );
        })}

        <View style={styles.bottomPadding} />
      </ScrollView>

      <MiniPlayer />
    </SafeAreaView>
  );
};

export default FavoritesScreen;
