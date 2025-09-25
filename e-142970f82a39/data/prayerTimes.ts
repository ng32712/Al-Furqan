
export interface PrayerTime {
  name: string;
  time: string;
  arabicName: string;
}

export interface DailyPrayerTimes {
  date: string;
  prayers: PrayerTime[];
}

// Prayer times calculation (simplified - in real app you'd use a proper library)
export const calculatePrayerTimes = (latitude: number, longitude: number, date: Date): DailyPrayerTimes => {
  // This is a simplified calculation - in a real app, you'd use a proper Islamic prayer times library
  const prayers: PrayerTime[] = [
    { name: 'Fajr', arabicName: 'الفجر', time: '05:30' },
    { name: 'Dhuhr', arabicName: 'الظهر', time: '12:30' },
    { name: 'Asr', arabicName: 'العصر', time: '15:45' },
    { name: 'Maghrib', arabicName: 'المغرب', time: '18:20' },
    { name: 'Isha', arabicName: 'العشاء', time: '19:45' },
  ];

  return {
    date: date.toDateString(),
    prayers,
  };
};

export const getNextPrayer = (prayers: PrayerTime[]): PrayerTime | null => {
  const now = new Date();
  const currentTime = now.getHours() * 60 + now.getMinutes();

  for (const prayer of prayers) {
    const [hours, minutes] = prayer.time.split(':').map(Number);
    const prayerTime = hours * 60 + minutes;
    
    if (prayerTime > currentTime) {
      return prayer;
    }
  }

  // If no prayer is left today, return Fajr of next day
  return prayers[0];
};
