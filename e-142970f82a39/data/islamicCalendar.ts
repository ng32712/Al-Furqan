
export interface IslamicDate {
  hijriDay: number;
  hijriMonth: number;
  hijriYear: number;
  monthName: string;
  monthNameArabic: string;
}

export interface SpecialDay {
  hijriDay: number;
  hijriMonth: number;
  name: string;
  arabicName: string;
  description: string;
}

export const islamicMonths = [
  { name: 'Muharram', arabic: 'مُحَرَّم' },
  { name: 'Safar', arabic: 'صَفَر' },
  { name: 'Rabi\' al-awwal', arabic: 'رَبِيع الأَوَّل' },
  { name: 'Rabi\' al-thani', arabic: 'رَبِيع الثَّانِي' },
  { name: 'Jumada al-awwal', arabic: 'جُمَادَىٰ الأُولَىٰ' },
  { name: 'Jumada al-thani', arabic: 'جُمَادَىٰ الثَّانِيَة' },
  { name: 'Rajab', arabic: 'رَجَب' },
  { name: 'Sha\'ban', arabic: 'شَعْبَان' },
  { name: 'Ramadan', arabic: 'رَمَضَان' },
  { name: 'Shawwal', arabic: 'شَوَّال' },
  { name: 'Dhu al-Qi\'dah', arabic: 'ذُو القِعْدَة' },
  { name: 'Dhu al-Hijjah', arabic: 'ذُو الحِجَّة' },
];

export const specialDays: SpecialDay[] = [
  {
    hijriDay: 1,
    hijriMonth: 1,
    name: 'Islamic New Year',
    arabicName: 'رأس السنة الهجرية',
    description: 'Beginning of the Islamic calendar year'
  },
  {
    hijriDay: 10,
    hijriMonth: 1,
    name: 'Day of Ashura',
    arabicName: 'يوم عاشوراء',
    description: 'Day of fasting and remembrance'
  },
  {
    hijriDay: 12,
    hijriMonth: 3,
    name: 'Mawlid an-Nabi',
    arabicName: 'المولد النبوي',
    description: 'Birthday of Prophet Muhammad (PBUH)'
  },
  {
    hijriDay: 27,
    hijriMonth: 7,
    name: 'Isra and Mi\'raj',
    arabicName: 'الإسراء والمعراج',
    description: 'Night Journey of Prophet Muhammad (PBUH)'
  },
  {
    hijriDay: 15,
    hijriMonth: 8,
    name: 'Laylat al-Bara\'at',
    arabicName: 'ليلة البراءة',
    description: 'Night of Forgiveness'
  },
  {
    hijriDay: 1,
    hijriMonth: 9,
    name: 'Beginning of Ramadan',
    arabicName: 'بداية رمضان',
    description: 'Start of the holy month of fasting'
  },
  {
    hijriDay: 27,
    hijriMonth: 9,
    name: 'Laylat al-Qadr',
    arabicName: 'ليلة القدر',
    description: 'Night of Power'
  },
  {
    hijriDay: 1,
    hijriMonth: 10,
    name: 'Eid al-Fitr',
    arabicName: 'عيد الفطر',
    description: 'Festival of Breaking the Fast'
  },
  {
    hijriDay: 10,
    hijriMonth: 12,
    name: 'Eid al-Adha',
    arabicName: 'عيد الأضحى',
    description: 'Festival of Sacrifice'
  },
];

// Simplified Hijri date conversion (in real app, use proper library)
export const getCurrentIslamicDate = (): IslamicDate => {
  const now = new Date();
  // This is a very simplified conversion - in reality you'd use a proper Hijri calendar library
  const hijriYear = 1446; // Current approximate Hijri year
  const hijriMonth = 6; // Approximate current month
  const hijriDay = 15; // Approximate current day
  
  return {
    hijriDay,
    hijriMonth,
    hijriYear,
    monthName: islamicMonths[hijriMonth - 1].name,
    monthNameArabic: islamicMonths[hijriMonth - 1].arabic,
  };
};

export const getSpecialDaysForMonth = (month: number): SpecialDay[] => {
  return specialDays.filter(day => day.hijriMonth === month);
};
