
# Al-Furqan - Comprehensive Quran Music Player App

A modern, feature-rich Islamic application built with React Native and Expo, combining Quran reading, audio playback, prayer times, and essential Islamic tools.

## 🌟 Features

### 📖 Quran Reading
- Complete Quran with all 114 Surahs
- Arabic text with English translations
- Verse-by-verse display
- Reading settings and preferences
- Search functionality

### 🎵 Audio Player
- High-quality Quran recitations
- Multiple renowned reciters (Mishary Alafasy, Al-Sudais, Al-Shuraim, etc.)
- Full music player controls (play, pause, next, previous)
- Playlist management
- Favorites system
- Repeat and shuffle modes
- Mini player for background listening
- Volume control and seeking

### 🕌 Prayer Times
- Accurate prayer times based on location
- Next prayer countdown
- Adhan notifications
- Prayer reminders
- Location-based calculations

### 🧭 Qibla Direction
- Compass-based Qibla finder
- Real-time direction to Mecca
- Distance calculation
- Visual compass interface

### 📿 Digital Tasbih
- Interactive counter with haptic feedback
- Multiple dhikr options (Subhan Allah, Alhamdulillah, etc.)
- Progress tracking
- Total count statistics
- Auto-advance between dhikr

### 📅 Islamic Calendar
- Current Islamic date display
- Monthly navigation
- Special Islamic days and events
- Hijri to Gregorian date conversion

### ⚙️ Settings & Preferences
- Comprehensive settings panel
- Notification preferences
- Audio settings
- Reading preferences
- Data management

## 🛠 Tech Stack

- **Frontend**: React Native with Expo 54
- **Navigation**: Expo Router (file-based routing)
- **Audio**: Expo AV for audio playback
- **Storage**: AsyncStorage for local data
- **Location**: Expo Location for GPS services
- **Sensors**: Expo Sensors for compass functionality
- **Notifications**: Expo Notifications
- **Haptics**: Expo Haptics for tactile feedback
- **Graphics**: React Native SVG for custom graphics

## 📱 App Structure

```
app/
├── (tabs)/
│   ├── index.tsx          # Quran Surahs list
│   ├── player.tsx         # Audio player
│   ├── playlist.tsx       # Playlist management
│   ├── favorites.tsx      # Favorite recitations
│   ├── prayer.tsx         # Prayer times
│   ├── qibla.tsx         # Qibla direction
│   ├── tasbih.tsx        # Digital Tasbih
│   ├── calendar.tsx      # Islamic calendar
│   └── settings.tsx      # App settings
├── surah/[id].tsx        # Individual Surah view
└── _layout.tsx           # Root layout with providers

components/
├── AudioContext.tsx      # Audio state management
├── MiniPlayer.tsx       # Bottom mini player
├── SurahCard.tsx        # Surah list item
├── VerseCard.tsx        # Verse display
├── BottomSheet.tsx      # Modal bottom sheet
└── Icon.tsx             # Icon component

data/
├── quranData.ts         # Complete Quran text
├── audioData.ts         # Audio tracks and reciters
├── prayerTimes.ts       # Prayer time calculations
└── islamicCalendar.ts   # Islamic calendar data
```

## 🎵 Audio Features

### Supported Reciters
- **Mishary Rashid Alafasy** (Kuwait)
- **Abdul Rahman Al-Sudais** (Saudi Arabia)
- **Saud Al-Shuraim** (Saudi Arabia)
- **Saad Al-Ghamdi** (Saudi Arabia)
- **Mahmoud Khalil Al-Husary** (Egypt)

### Player Controls
- Play/Pause/Stop
- Next/Previous track
- Seek to position
- Volume control
- Repeat modes (off, one, all)
- Shuffle mode
- Background playback

### Playlist Management
- Add/remove tracks
- Reorder playlist
- Clear all tracks
- Play all/shuffle play
- Playlist statistics

### Favorites System
- Heart/unheart tracks
- Organize by reciter
- Quick access to loved recitations
- Add favorites to playlist

## 🕌 Islamic Features

### Prayer Times
- Fajr, Dhuhr, Asr, Maghrib, Isha
- Location-based calculations
- Next prayer countdown
- Adhan audio playback
- Notification reminders

### Qibla Direction
- Real-time compass
- Direction to Kaaba in Mecca
- Distance calculation
- Visual indicators

### Digital Tasbih
- Touch-based counter
- Multiple dhikr phrases
- Progress visualization
- Haptic feedback
- Statistics tracking

### Islamic Calendar
- Current Hijri date
- Monthly navigation
- Special Islamic events
- Date conversions

## 🎨 Design Features

- **Modern UI**: Clean, minimalistic design
- **Islamic Theme**: Green color scheme with gold accents
- **Responsive**: Works on all screen sizes
- **Accessibility**: High contrast, readable fonts
- **Smooth Animations**: Fluid transitions and interactions
- **Bottom Navigation**: Easy thumb-friendly navigation

## 🔧 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd al-furqan-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Run on device/simulator**
   ```bash
   npm run ios     # iOS simulator
   npm run android # Android emulator
   npm run web     # Web browser
   ```

## 📦 Key Dependencies

```json
{
  "expo": "~54.0.1",
  "expo-av": "^16.0.7",
  "expo-location": "^19.0.7",
  "expo-sensors": "^15.0.7",
  "expo-notifications": "^0.32.11",
  "expo-haptics": "^15.0.6",
  "@react-native-async-storage/async-storage": "^2.2.0",
  "react-native-svg": "^15.13.0"
}
```

## 🌐 Audio Sources

The app uses high-quality MP3 recitations from various sources:
- Server-based audio streaming
- Multiple bitrate options
- Offline caching support
- Progressive download

## 📱 Platform Support

- **iOS**: Full feature support
- **Android**: Full feature support  
- **Web**: Limited (no compass, maps not supported)

## 🔒 Privacy & Permissions

- **Location**: For prayer times and Qibla direction
- **Notifications**: For prayer reminders
- **Audio**: For Quran recitation playback
- **Storage**: For offline data and preferences

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Quran text from authentic sources
- Audio recitations from renowned Qaris
- Islamic calendar calculations
- Prayer time algorithms
- Community feedback and testing

## 📞 Support

For support, feature requests, or bug reports, please open an issue on GitHub.

---

**Built with ❤️ for the Muslim community**
