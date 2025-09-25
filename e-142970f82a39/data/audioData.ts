
import { AudioTrack } from '../contexts/AudioContext';

// Popular Quran reciters
export const reciters = [
  {
    id: 'mishary',
    name: 'Mishary Rashid Alafasy',
    arabicName: 'مشاري راشد العفاسي',
    country: 'Kuwait',
  },
  {
    id: 'sudais',
    name: 'Abdul Rahman Al-Sudais',
    arabicName: 'عبد الرحمن السديس',
    country: 'Saudi Arabia',
  },
  {
    id: 'shuraim',
    name: 'Saud Al-Shuraim',
    arabicName: 'سعود الشريم',
    country: 'Saudi Arabia',
  },
  {
    id: 'ghamdi',
    name: 'Saad Al-Ghamdi',
    arabicName: 'سعد الغامدي',
    country: 'Saudi Arabia',
  },
  {
    id: 'husary',
    name: 'Mahmoud Khalil Al-Husary',
    arabicName: 'محمود خليل الحصري',
    country: 'Egypt',
  },
];

// Generate audio tracks for all Surahs with different reciters
export const generateAudioTracks = (): AudioTrack[] => {
  const tracks: AudioTrack[] = [];
  
  // Sample audio URLs - In a real app, these would be actual audio file URLs
  const baseUrl = 'https://server8.mp3quran.net/';
  
  // Generate tracks for each Surah with different reciters
  for (let surahNumber = 1; surahNumber <= 114; surahNumber++) {
    reciters.forEach(reciter => {
      const paddedSurahNumber = surahNumber.toString().padStart(3, '0');
      
      tracks.push({
        id: `${reciter.id}_${surahNumber}`,
        title: `Surah ${surahNumber}`,
        surahNumber,
        reciter: reciter.name,
        uri: `${baseUrl}${reciter.id}/${paddedSurahNumber}.mp3`,
        duration: 0, // Will be set when loaded
      });
    });
  }
  
  return tracks;
};

// Get tracks by reciter
export const getTracksByReciter = (reciterId: string): AudioTrack[] => {
  const allTracks = generateAudioTracks();
  return allTracks.filter(track => track.id.startsWith(reciterId));
};

// Get tracks by Surah
export const getTracksBySurah = (surahNumber: number): AudioTrack[] => {
  const allTracks = generateAudioTracks();
  return allTracks.filter(track => track.surahNumber === surahNumber);
};

// Get track by ID
export const getTrackById = (trackId: string): AudioTrack | undefined => {
  const allTracks = generateAudioTracks();
  return allTracks.find(track => track.id === trackId);
};

// Popular Surahs for quick access
export const popularSurahs = [
  { number: 1, name: 'Al-Fatiha' },
  { number: 2, name: 'Al-Baqarah' },
  { number: 18, name: 'Al-Kahf' },
  { number: 36, name: 'Ya-Sin' },
  { number: 55, name: 'Ar-Rahman' },
  { number: 67, name: 'Al-Mulk' },
  { number: 112, name: 'Al-Ikhlas' },
  { number: 113, name: 'Al-Falaq' },
  { number: 114, name: 'An-Nas' },
];

// Sample playlists
export const samplePlaylists = [
  {
    id: 'morning',
    name: 'Morning Recitation',
    description: 'Perfect for morning prayers and reflection',
    tracks: [1, 2, 18, 36].map(surahNumber => 
      `mishary_${surahNumber}`
    ),
  },
  {
    id: 'evening',
    name: 'Evening Recitation',
    description: 'Peaceful recitation for evening contemplation',
    tracks: [55, 67, 112, 113, 114].map(surahNumber => 
      `sudais_${surahNumber}`
    ),
  },
  {
    id: 'short_surahs',
    name: 'Short Surahs',
    description: 'Quick recitation of shorter chapters',
    tracks: Array.from({ length: 15 }, (_, i) => 100 + i).map(surahNumber => 
      `ghamdi_${surahNumber}`
    ),
  },
];

// Format duration from milliseconds to MM:SS
export const formatDuration = (milliseconds: number): string => {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

// Get reciter by ID
export const getReciterById = (reciterId: string) => {
  return reciters.find(reciter => reciter.id === reciterId);
};
