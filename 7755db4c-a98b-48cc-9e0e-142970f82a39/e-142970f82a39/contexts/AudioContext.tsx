
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Audio } from 'expo-av';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Surah, getSurahByNumber } from '../data/quranData';

export interface AudioTrack {
  id: string;
  title: string;
  surahNumber: number;
  reciter: string;
  duration?: number;
  uri: string;
}

export interface PlaylistItem extends AudioTrack {
  isPlaying?: boolean;
}

interface AudioContextType {
  currentTrack: AudioTrack | null;
  isPlaying: boolean;
  isLoading: boolean;
  position: number;
  duration: number;
  volume: number;
  playlist: PlaylistItem[];
  currentIndex: number;
  repeatMode: 'off' | 'one' | 'all';
  shuffleMode: boolean;
  
  // Player controls
  play: () => Promise<void>;
  pause: () => Promise<void>;
  stop: () => Promise<void>;
  seekTo: (position: number) => Promise<void>;
  setVolume: (volume: number) => Promise<void>;
  
  // Track navigation
  playTrack: (track: AudioTrack) => Promise<void>;
  nextTrack: () => Promise<void>;
  previousTrack: () => Promise<void>;
  
  // Playlist management
  addToPlaylist: (track: AudioTrack) => void;
  removeFromPlaylist: (trackId: string) => void;
  clearPlaylist: () => void;
  setPlaylist: (tracks: AudioTrack[]) => void;
  
  // Settings
  setRepeatMode: (mode: 'off' | 'one' | 'all') => void;
  toggleShuffle: () => void;
  
  // Favorites
  favorites: string[];
  toggleFavorite: (trackId: string) => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

const FAVORITES_STORAGE_KEY = '@quran_favorites';
const PLAYLIST_STORAGE_KEY = '@quran_playlist';

export const AudioProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [currentTrack, setCurrentTrack] = useState<AudioTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(1.0);
  const [playlist, setPlaylistState] = useState<PlaylistItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [repeatMode, setRepeatModeState] = useState<'off' | 'one' | 'all'>('off');
  const [shuffleMode, setShuffleModeState] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);

  // Initialize audio session
  useEffect(() => {
    const initializeAudio = async () => {
      try {
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: false,
          staysActiveInBackground: true,
          playsInSilentModeIOS: true,
          shouldDuckAndroid: true,
          playThroughEarpieceAndroid: false,
        });
        
        // Load saved data
        await loadFavorites();
        await loadPlaylist();
      } catch (error) {
        console.log('Error initializing audio:', error);
      }
    };

    initializeAudio();
    
    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, []);

  // Update position periodically
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isPlaying && sound) {
      interval = setInterval(async () => {
        try {
          const status = await sound.getStatusAsync();
          if (status.isLoaded) {
            setPosition(status.positionMillis || 0);
            setDuration(status.durationMillis || 0);
            
            // Handle track end
            if (status.didJustFinish) {
              await handleTrackEnd();
            }
          }
        } catch (error) {
          console.log('Error getting status:', error);
        }
      }, 1000);
    }
    
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isPlaying, sound]);

  const loadFavorites = async () => {
    try {
      const savedFavorites = await AsyncStorage.getItem(FAVORITES_STORAGE_KEY);
      if (savedFavorites) {
        setFavorites(JSON.parse(savedFavorites));
      }
    } catch (error) {
      console.log('Error loading favorites:', error);
    }
  };

  const saveFavorites = async (newFavorites: string[]) => {
    try {
      await AsyncStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(newFavorites));
    } catch (error) {
      console.log('Error saving favorites:', error);
    }
  };

  const loadPlaylist = async () => {
    try {
      const savedPlaylist = await AsyncStorage.getItem(PLAYLIST_STORAGE_KEY);
      if (savedPlaylist) {
        setPlaylistState(JSON.parse(savedPlaylist));
      }
    } catch (error) {
      console.log('Error loading playlist:', error);
    }
  };

  const savePlaylist = async (newPlaylist: PlaylistItem[]) => {
    try {
      await AsyncStorage.setItem(PLAYLIST_STORAGE_KEY, JSON.stringify(newPlaylist));
    } catch (error) {
      console.log('Error saving playlist:', error);
    }
  };

  const handleTrackEnd = async () => {
    if (repeatMode === 'one') {
      await seekTo(0);
      await play();
    } else if (repeatMode === 'all' || currentIndex < playlist.length - 1) {
      await nextTrack();
    } else {
      setIsPlaying(false);
      setPosition(0);
    }
  };

  const playTrack = async (track: AudioTrack) => {
    try {
      setIsLoading(true);
      
      // Unload previous sound
      if (sound) {
        await sound.unloadAsync();
      }
      
      // Create new sound
      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: track.uri },
        { shouldPlay: true, volume }
      );
      
      setSound(newSound);
      setCurrentTrack(track);
      setIsPlaying(true);
      setPosition(0);
      
      // Update current index in playlist
      const trackIndex = playlist.findIndex(item => item.id === track.id);
      if (trackIndex !== -1) {
        setCurrentIndex(trackIndex);
      }
      
    } catch (error) {
      console.log('Error playing track:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const play = async () => {
    try {
      if (sound) {
        await sound.playAsync();
        setIsPlaying(true);
      }
    } catch (error) {
      console.log('Error playing:', error);
    }
  };

  const pause = async () => {
    try {
      if (sound) {
        await sound.pauseAsync();
        setIsPlaying(false);
      }
    } catch (error) {
      console.log('Error pausing:', error);
    }
  };

  const stop = async () => {
    try {
      if (sound) {
        await sound.stopAsync();
        setIsPlaying(false);
        setPosition(0);
      }
    } catch (error) {
      console.log('Error stopping:', error);
    }
  };

  const seekTo = async (positionMs: number) => {
    try {
      if (sound) {
        await sound.setPositionAsync(positionMs);
        setPosition(positionMs);
      }
    } catch (error) {
      console.log('Error seeking:', error);
    }
  };

  const setVolume = async (newVolume: number) => {
    try {
      if (sound) {
        await sound.setVolumeAsync(newVolume);
        setVolumeState(newVolume);
      }
    } catch (error) {
      console.log('Error setting volume:', error);
    }
  };

  const nextTrack = async () => {
    if (playlist.length === 0) return;
    
    let nextIndex;
    if (shuffleMode) {
      nextIndex = Math.floor(Math.random() * playlist.length);
    } else {
      nextIndex = (currentIndex + 1) % playlist.length;
    }
    
    setCurrentIndex(nextIndex);
    await playTrack(playlist[nextIndex]);
  };

  const previousTrack = async () => {
    if (playlist.length === 0) return;
    
    let prevIndex;
    if (shuffleMode) {
      prevIndex = Math.floor(Math.random() * playlist.length);
    } else {
      prevIndex = currentIndex === 0 ? playlist.length - 1 : currentIndex - 1;
    }
    
    setCurrentIndex(prevIndex);
    await playTrack(playlist[prevIndex]);
  };

  const addToPlaylist = (track: AudioTrack) => {
    const newPlaylist = [...playlist, track];
    setPlaylistState(newPlaylist);
    savePlaylist(newPlaylist);
  };

  const removeFromPlaylist = (trackId: string) => {
    const newPlaylist = playlist.filter(track => track.id !== trackId);
    setPlaylistState(newPlaylist);
    savePlaylist(newPlaylist);
  };

  const clearPlaylist = () => {
    setPlaylistState([]);
    savePlaylist([]);
  };

  const setPlaylist = (tracks: AudioTrack[]) => {
    setPlaylistState(tracks);
    savePlaylist(tracks);
  };

  const setRepeatMode = (mode: 'off' | 'one' | 'all') => {
    setRepeatModeState(mode);
  };

  const toggleShuffle = () => {
    setShuffleModeState(!shuffleMode);
  };

  const toggleFavorite = (trackId: string) => {
    const newFavorites = favorites.includes(trackId)
      ? favorites.filter(id => id !== trackId)
      : [...favorites, trackId];
    
    setFavorites(newFavorites);
    saveFavorites(newFavorites);
  };

  const value: AudioContextType = {
    currentTrack,
    isPlaying,
    isLoading,
    position,
    duration,
    volume,
    playlist,
    currentIndex,
    repeatMode,
    shuffleMode,
    favorites,
    
    play,
    pause,
    stop,
    seekTo,
    setVolume,
    
    playTrack,
    nextTrack,
    previousTrack,
    
    addToPlaylist,
    removeFromPlaylist,
    clearPlaylist,
    setPlaylist,
    
    setRepeatMode,
    toggleShuffle,
    toggleFavorite,
  };

  return (
    <AudioContext.Provider value={value}>
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};
