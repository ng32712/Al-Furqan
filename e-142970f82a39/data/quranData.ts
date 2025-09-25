
export interface Verse {
  number: number;
  arabic: string;
  translation?: string;
}

export interface Surah {
  number: number;
  name: string;
  arabicName: string;
  englishName: string;
  numberOfVerses: number;
  revelationType: 'Meccan' | 'Medinan';
  verses: Verse[];
}

export const quranData: Surah[] = [
  {
    number: 1,
    name: 'الفاتحة',
    arabicName: 'الفاتحة',
    englishName: 'Al-Fatiha',
    numberOfVerses: 7,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
        translation: 'In the name of Allah, the Entirely Merciful, the Especially Merciful.'
      },
      {
        number: 2,
        arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
        translation: 'All praise is due to Allah, Lord of the worlds.'
      },
      {
        number: 3,
        arabic: 'الرَّحْمَٰنِ الرَّحِيمِ',
        translation: 'The Entirely Merciful, the Especially Merciful,'
      },
      {
        number: 4,
        arabic: 'مَالِكِ يَوْمِ الدِّينِ',
        translation: 'Sovereign of the Day of Recompense.'
      },
      {
        number: 5,
        arabic: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
        translation: 'It is You we worship and You we ask for help.'
      },
      {
        number: 6,
        arabic: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',
        translation: 'Guide us to the straight path -'
      },
      {
        number: 7,
        arabic: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
        translation: 'The path of those upon whom You have bestowed favor, not of those who have evoked [Your] anger or of those who are astray.'
      }
    ]
  },
  {
    number: 2,
    name: 'البقرة',
    arabicName: 'البقرة',
    englishName: 'Al-Baqarah',
    numberOfVerses: 286,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'الم',
        translation: 'Alif, Lam, Meem.'
      },
      {
        number: 2,
        arabic: 'ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ',
        translation: 'This is the Book about which there is no doubt, a guidance for those conscious of Allah -'
      },
      {
        number: 3,
        arabic: 'الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنفِقُونَ',
        translation: 'Who believe in the unseen, establish prayer, and spend out of what We have provided for them,'
      },
      {
        number: 4,
        arabic: 'وَالَّذِينَ يُؤْمِنُونَ بِمَا أُنزِلَ إِلَيْكَ وَمَا أُنزِلَ مِن قَبْلِكَ وَبِالْآخِرَةِ هُمْ يُوقِنُونَ',
        translation: 'And who believe in what has been revealed to you, [O Muhammad], and what was revealed before you, and of the Hereafter they are certain [in faith].'
      },
      {
        number: 5,
        arabic: 'أُولَٰئِكَ عَلَىٰ هُدًى مِّن رَّبِّهِمْ ۖ وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ',
        translation: 'Those are upon [right] guidance from their Lord, and it is those who are the successful.'
      },
      {
        number: 6,
        arabic: 'إِنَّ الَّذِينَ كَفَرُوا سَوَاءٌ عَلَيْهِمْ أَأَنذَرْتَهُمْ أَمْ لَمْ تُنذِرْهُمْ لَا يُؤْمِنُونَ',
        translation: 'Indeed, those who disbelieve - it is all the same for them whether you warn them or do not warn them - they will not believe.'
      },
      {
        number: 7,
        arabic: 'خَتَمَ اللَّهُ عَلَىٰ قُلُوبِهِمْ وَعَلَىٰ سَمْعِهِمْ ۖ وَعَلَىٰ أَبْصَارِهِمْ غِشَاوَةٌ ۖ وَلَهُمْ عَذَابٌ عَظِيمٌ',
        translation: 'Allah has set a seal upon their hearts and upon their hearing, and over their vision is a veil. And for them is a great punishment.'
      },
      {
        number: 255,
        arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
        translation: 'Allah - there is no deity except Him, the Ever-Living, the Sustainer of [all] existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what is [presently] before them and what will be after them, and they encompass not a thing of His knowledge except for what He wills. His Kursi extends over the heavens and the earth, and their preservation tires Him not. And He is the Most High, the Most Great.'
      }
    ]
  },
  {
    number: 3,
    name: 'آل عمران',
    arabicName: 'آل عمران',
    englishName: 'Ali \'Imran',
    numberOfVerses: 200,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'الم',
        translation: 'Alif, Lam, Meem.'
      },
      {
        number: 2,
        arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ',
        translation: 'Allah - there is no deity except Him, the Ever-Living, the Sustainer of existence.'
      },
      {
        number: 3,
        arabic: 'نَزَّلَ عَلَيْكَ الْكِتَابَ بِالْحَقِّ مُصَدِّقًا لِّمَا بَيْنَ يَدَيْهِ وَأَنزَلَ التَّوْرَاةَ وَالْإِنجِيلَ',
        translation: 'He has sent down upon you, [O Muhammad], the Book in truth, confirming what was before it. And He revealed the Torah and the Gospel.'
      }
    ]
  },
  {
    number: 4,
    name: 'النساء',
    arabicName: 'النساء',
    englishName: 'An-Nisa',
    numberOfVerses: 176,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'يَا أَيُّهَا النَّاسُ اتَّقُوا رَبَّكُمُ الَّذِي خَلَقَكُم مِّن نَّفْسٍ وَاحِدَةٍ وَخَلَقَ مِنْهَا زَوْجَهَا وَبَثَّ مِنْهُمَا رِجَالًا كَثِيرًا وَنِسَاءً ۚ وَاتَّقُوا اللَّهَ الَّذِي تَسَاءَلُونَ بِهِ وَالْأَرْحَامَ ۚ إِنَّ اللَّهَ كَانَ عَلَيْكُمْ رَقِيبًا',
        translation: 'O mankind, fear your Lord, who created you from one soul and created from it its mate and dispersed from both of them many men and women. And fear Allah, through whom you ask one another, and the wombs. Indeed Allah is ever, over you, an Observer.'
      }
    ]
  },
  {
    number: 5,
    name: 'المائدة',
    arabicName: 'المائدة',
    englishName: 'Al-Ma\'idah',
    numberOfVerses: 120,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ ۚ أُحِلَّتْ لَكُم بَهِيمَةُ الْأَنْعَامِ إِلَّا مَا يُتْلَىٰ عَلَيْكُمْ غَيْرَ مُحِلِّي الصَّيْدِ وَأَنتُمْ حُرُمٌ ۗ إِنَّ اللَّهَ يَحْكُمُ مَا يُرِيدُ',
        translation: 'O you who have believed, fulfill [all] contracts. Lawful for you are the animals of grazing livestock except for that which is recited to you [in this Quran] - hunting not being permitted while you are in the state of ihram. Indeed, Allah ordains what He intends.'
      }
    ]
  },
  {
    number: 6,
    name: 'الأنعام',
    arabicName: 'الأنعام',
    englishName: 'Al-An\'am',
    numberOfVerses: 165,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ وَجَعَلَ الظُّلُمَاتِ وَالنُّورَ ۖ ثُمَّ الَّذِينَ كَفَرُوا بِرَبِّهِمْ يَعْدِلُونَ',
        translation: '[All] praise is [due] to Allah, who created the heavens and the earth and made the darkness and the light. Then those who disbelieve equate [others] with their Lord.'
      }
    ]
  },
  {
    number: 7,
    name: 'الأعراف',
    arabicName: 'الأعراف',
    englishName: 'Al-A\'raf',
    numberOfVerses: 206,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'المص',
        translation: 'Alif, Lam, Meem, Sad.'
      }
    ]
  },
  {
    number: 8,
    name: 'الأنفال',
    arabicName: 'الأنفال',
    englishName: 'Al-Anfal',
    numberOfVerses: 75,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'يَسْأَلُونَكَ عَنِ الْأَنفَالِ ۖ قُلِ الْأَنفَالُ لِلَّهِ وَالرَّسُولِ ۖ فَاتَّقُوا اللَّهَ وَأَصْلِحُوا ذَاتَ بَيْنِكُمْ ۖ وَأَطِيعُوا اللَّهَ وَرَسُولَهُ إِن كُنتُم مُّؤْمِنِينَ',
        translation: 'They ask you, [O Muhammad], about the bounties [of war]. Say, "The [decision concerning] bounties is for Allah and the Messenger." So fear Allah and amend that which is between you and obey Allah and His Messenger, if you should be believers.'
      }
    ]
  },
  {
    number: 9,
    name: 'التوبة',
    arabicName: 'التوبة',
    englishName: 'At-Tawbah',
    numberOfVerses: 129,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'بَرَاءَةٌ مِّنَ اللَّهِ وَرَسُولِهِ إِلَى الَّذِينَ عَاهَدتُّم مِّنَ الْمُشْرِكِينَ',
        translation: '[This is a declaration of] disassociation, from Allah and His Messenger, to those with whom you had made a treaty among the polytheists.'
      }
    ]
  },
  {
    number: 10,
    name: 'يونس',
    arabicName: 'يونس',
    englishName: 'Yunus',
    numberOfVerses: 109,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'الر ۚ تِلْكَ آيَاتُ الْكِتَابِ الْحَكِيمِ',
        translation: 'Alif, Lam, Ra. These are the verses of the wise Book.'
      }
    ]
  },
  {
    number: 11,
    name: 'هود',
    arabicName: 'هود',
    englishName: 'Hud',
    numberOfVerses: 123,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'الر ۚ كِتَابٌ أُحْكِمَتْ آيَاتُهُ ثُمَّ فُصِّلَتْ مِن لَّدُنْ حَكِيمٍ خَبِيرٍ',
        translation: 'Alif, Lam, Ra. [This is] a Book whose verses are perfected and then presented in detail from [one who is] Wise and Acquainted.'
      }
    ]
  },
  {
    number: 12,
    name: 'يوسف',
    arabicName: 'يوسف',
    englishName: 'Yusuf',
    numberOfVerses: 111,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'الر ۚ تِلْكَ آيَاتُ الْكِتَابِ الْمُبِينِ',
        translation: 'Alif, Lam, Ra. These are the verses of the clear Book.'
      }
    ]
  },
  {
    number: 13,
    name: 'الرعد',
    arabicName: 'الرعد',
    englishName: 'Ar-Ra\'d',
    numberOfVerses: 43,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'المر ۚ تِلْكَ آيَاتُ الْكِتَابِ ۗ وَالَّذِي أُنزِلَ إِلَيْكَ مِن رَّبِّكَ الْحَقُّ وَلَٰكِنَّ أَكْثَرَ النَّاسِ لَا يُؤْمِنُونَ',
        translation: 'Alif, Lam, Meem, Ra. These are the verses of the Book; and what has been revealed to you from your Lord is the truth, but most of the people do not believe.'
      }
    ]
  },
  {
    number: 14,
    name: 'إبراهيم',
    arabicName: 'إبراهيم',
    englishName: 'Ibrahim',
    numberOfVerses: 52,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'الر ۚ كِتَابٌ أَنزَلْنَاهُ إِلَيْكَ لِتُخْرِجَ النَّاسَ مِنَ الظُّلُمَاتِ إِلَى النُّورِ بِإِذْنِ رَبِّهِمْ إِلَىٰ صِرَاطِ الْعَزِيزِ الْحَمِيدِ',
        translation: 'Alif, Lam, Ra. [This is] a Book which We have revealed to you, [O Muhammad], that you might bring mankind out of darknesses into the light by permission of their Lord - to the path of the Exalted in Might, the Praiseworthy -'
      }
    ]
  },
  {
    number: 15,
    name: 'الحجر',
    arabicName: 'الحجر',
    englishName: 'Al-Hijr',
    numberOfVerses: 99,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'الر ۚ تِلْكَ آيَاتُ الْكِتَابِ وَقُرْآنٍ مُّبِينٍ',
        translation: 'Alif, Lam, Ra. These are the verses of the Book and a clear Qur\'an.'
      }
    ]
  },
  {
    number: 16,
    name: 'النحل',
    arabicName: 'النحل',
    englishName: 'An-Nahl',
    numberOfVerses: 128,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'أَتَىٰ أَمْرُ اللَّهِ فَلَا تَسْتَعْجِلُوهُ ۚ سُبْحَانَهُ وَتَعَالَىٰ عَمَّا يُشْرِكُونَ',
        translation: 'The command of Allah is coming, so be not impatient for it. Exalted is He and high above what they associate with Him.'
      }
    ]
  },
  {
    number: 17,
    name: 'الإسراء',
    arabicName: 'الإسراء',
    englishName: 'Al-Isra',
    numberOfVerses: 111,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'سُبْحَانَ الَّذِي أَسْرَىٰ بِعَبْدِهِ لَيْلًا مِّنَ الْمَسْجِدِ الْحَرَامِ إِلَى الْمَسْجِدِ الْأَقْصَى الَّذِي بَارَكْنَا حَوْلَهُ لِنُرِيَهُ مِنْ آيَاتِنَا ۚ إِنَّهُ هُوَ السَّمِيعُ الْبَصِيرُ',
        translation: 'Exalted is He who took His Servant by night from al-Masjid al-Haram to al-Masjid al- Aqsa, whose surroundings We have blessed, to show him of Our signs. Indeed, He is the Hearing, the Seeing.'
      }
    ]
  },
  {
    number: 18,
    name: 'الكهف',
    arabicName: 'الكهف',
    englishName: 'Al-Kahf',
    numberOfVerses: 110,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَنزَلَ عَلَىٰ عَبْدِهِ الْكِتَابَ وَلَمْ يَجْعَل لَّهُ عِوَجًا',
        translation: '[All] praise is [due] to Allah, who has sent down upon His Servant the Book and has not made therein any deviance.'
      }
    ]
  },
  {
    number: 19,
    name: 'مريم',
    arabicName: 'مريم',
    englishName: 'Maryam',
    numberOfVerses: 98,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'كهيعص',
        translation: 'Kaf, Ha, Ya, \'Ayn, Sad.'
      }
    ]
  },
  {
    number: 20,
    name: 'طه',
    arabicName: 'طه',
    englishName: 'Taha',
    numberOfVerses: 135,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'طه',
        translation: 'Ta, Ha.'
      }
    ]
  },
  {
    number: 21,
    name: 'الأنبياء',
    arabicName: 'الأنبياء',
    englishName: 'Al-Anbya',
    numberOfVerses: 112,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'اقْتَرَبَ لِلنَّاسِ حِسَابُهُمْ وَهُمْ فِي غَفْلَةٍ مُّعْرِضُونَ',
        translation: '[The time of] their account has approached for the people, while they are in heedlessness turning away.'
      }
    ]
  },
  {
    number: 22,
    name: 'الحج',
    arabicName: 'الحج',
    englishName: 'Al-Hajj',
    numberOfVerses: 78,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'يَا أَيُّهَا النَّاسُ اتَّقُوا رَبَّكُمْ ۚ إِنَّ زَلْزَلَةَ السَّاعَةِ شَيْءٌ عَظِيمٌ',
        translation: 'O mankind, fear your Lord. Indeed, the convulsion of the [final] Hour is a terrible thing.'
      }
    ]
  },
  {
    number: 23,
    name: 'المؤمنون',
    arabicName: 'المؤمنون',
    englishName: 'Al-Mu\'minun',
    numberOfVerses: 118,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'قَدْ أَفْلَحَ الْمُؤْمِنُونَ',
        translation: 'Certainly will the believers have succeeded:'
      }
    ]
  },
  {
    number: 24,
    name: 'النور',
    arabicName: 'النور',
    englishName: 'An-Nur',
    numberOfVerses: 64,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'سُورَةٌ أَنزَلْنَاهَا وَفَرَضْنَاهَا وَأَنزَلْنَا فِيهَا آيَاتٍ بَيِّنَاتٍ لَّعَلَّكُمْ تَذَكَّرُونَ',
        translation: '[This is] a surah which We have sent down and made [that within it] obligatory and revealed therein verses of clear evidence that you might remember.'
      }
    ]
  },
  {
    number: 25,
    name: 'الفرقان',
    arabicName: 'الفرقان',
    englishName: 'Al-Furqan',
    numberOfVerses: 77,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'تَبَارَكَ الَّذِي نَزَّلَ الْفُرْقَانَ عَلَىٰ عَبْدِهِ لِيَكُونَ لِلْعَالَمِينَ نَذِيرًا',
        translation: 'Blessed is He who sent down the Criterion upon His Servant that he may be to the worlds a warner -'
      }
    ]
  },
  {
    number: 26,
    name: 'الشعراء',
    arabicName: 'الشعراء',
    englishName: 'Ash-Shu\'ara',
    numberOfVerses: 227,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'طسم',
        translation: 'Ta, Seen, Meem.'
      }
    ]
  },
  {
    number: 27,
    name: 'النمل',
    arabicName: 'النمل',
    englishName: 'An-Naml',
    numberOfVerses: 93,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'طس ۚ تِلْكَ آيَاتُ الْقُرْآنِ وَكِتَابٍ مُّبِينٍ',
        translation: 'Ta, Seen. These are the verses of the Qur\'an and a clear Book'
      }
    ]
  },
  {
    number: 28,
    name: 'القصص',
    arabicName: 'القصص',
    englishName: 'Al-Qasas',
    numberOfVerses: 88,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'طسم',
        translation: 'Ta, Seen, Meem.'
      }
    ]
  },
  {
    number: 29,
    name: 'العنكبوت',
    arabicName: 'العنكبوت',
    englishName: 'Al-\'Ankabut',
    numberOfVerses: 69,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'الم',
        translation: 'Alif, Lam, Meem.'
      }
    ]
  },
  {
    number: 30,
    name: 'الروم',
    arabicName: 'الروم',
    englishName: 'Ar-Rum',
    numberOfVerses: 60,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'الم',
        translation: 'Alif, Lam, Meem.'
      }
    ]
  },
  {
    number: 31,
    name: 'لقمان',
    arabicName: 'لقمان',
    englishName: 'Luqman',
    numberOfVerses: 34,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'الم',
        translation: 'Alif, Lam, Meem.'
      }
    ]
  },
  {
    number: 32,
    name: 'السجدة',
    arabicName: 'السجدة',
    englishName: 'As-Sajdah',
    numberOfVerses: 30,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'الم',
        translation: 'Alif, Lam, Meem.'
      }
    ]
  },
  {
    number: 33,
    name: 'الأحزاب',
    arabicName: 'الأحزاب',
    englishName: 'Al-Ahzab',
    numberOfVerses: 73,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'يَا أَيُّهَا النَّبِيُّ اتَّقِ اللَّهَ وَلَا تُطِعِ الْكَافِرِينَ وَالْمُنَافِقِينَ ۗ إِنَّ اللَّهَ كَانَ عَلِيمًا حَكِيمًا',
        translation: 'O Prophet, fear Allah and do not obey the disbelievers and the hypocrites. Indeed, Allah is ever Knowing and Wise.'
      }
    ]
  },
  {
    number: 34,
    name: 'سبأ',
    arabicName: 'سبأ',
    englishName: 'Saba',
    numberOfVerses: 54,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ وَلَهُ الْحَمْدُ فِي الْآخِرَةِ ۚ وَهُوَ الْحَكِيمُ الْخَبِيرُ',
        translation: '[All] praise is [due] to Allah, to whom belongs whatever is in the heavens and whatever is in the earth, and to Him belongs [all] praise in the Hereafter. And He is the Wise, the Acquainted.'
      }
    ]
  },
  {
    number: 35,
    name: 'فاطر',
    arabicName: 'فاطر',
    englishName: 'Fatir',
    numberOfVerses: 45,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'الْحَمْدُ لِلَّهِ فَاطِرِ السَّمَاوَاتِ وَالْأَرْضِ جَاعِلِ الْمَلَائِكَةِ رُسُلًا أُولِي أَجْنِحَةٍ مَّثْنَىٰ وَثُلَاثَ وَرُبَاعَ ۚ يَزِيدُ فِي الْخَلْقِ مَا يَشَاءُ ۚ إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
        translation: '[All] praise is [due] to Allah, Creator of the heavens and the earth, [who] made the angels messengers having wings, two or three or four. He increases in creation what He wills. Indeed, Allah is over all things competent.'
      }
    ]
  },
  {
    number: 36,
    name: 'يس',
    arabicName: 'يس',
    englishName: 'Ya-Sin',
    numberOfVerses: 83,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'يس',
        translation: 'Ya, Seen.'
      },
      {
        number: 2,
        arabic: 'وَالْقُرْآنِ الْحَكِيمِ',
        translation: 'By the wise Qur\'an.'
      },
      {
        number: 3,
        arabic: 'إِنَّكَ لَمِنَ الْمُرْسَلِينَ',
        translation: 'Indeed you, [O Muhammad], are from among the messengers,'
      }
    ]
  },
  {
    number: 37,
    name: 'الصافات',
    arabicName: 'الصافات',
    englishName: 'As-Saffat',
    numberOfVerses: 182,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'وَالصَّافَّاتِ صَفًّا',
        translation: 'By those [angels] lined up in rows'
      }
    ]
  },
  {
    number: 38,
    name: 'ص',
    arabicName: 'ص',
    englishName: 'Sad',
    numberOfVerses: 88,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'ص ۚ وَالْقُرْآنِ ذِي الذِّكْرِ',
        translation: 'Sad. By the Qur\'an containing reminder...'
      }
    ]
  },
  {
    number: 39,
    name: 'الزمر',
    arabicName: 'الزمر',
    englishName: 'Az-Zumar',
    numberOfVerses: 75,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'تَنزِيلُ الْكِتَابِ مِنَ اللَّهِ الْعَزِيزِ الْحَكِيمِ',
        translation: 'The revelation of the Book is from Allah, the Exalted in Might, the Wise.'
      }
    ]
  },
  {
    number: 40,
    name: 'غافر',
    arabicName: 'غافر',
    englishName: 'Ghafir',
    numberOfVerses: 85,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'حم',
        translation: 'Ha, Meem.'
      }
    ]
  },
  {
    number: 41,
    name: 'فصلت',
    arabicName: 'فصلت',
    englishName: 'Fussilat',
    numberOfVerses: 54,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'حم',
        translation: 'Ha, Meem.'
      }
    ]
  },
  {
    number: 42,
    name: 'الشورى',
    arabicName: 'الشورى',
    englishName: 'Ash-Shuraa',
    numberOfVerses: 53,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'حم',
        translation: 'Ha, Meem.'
      }
    ]
  },
  {
    number: 43,
    name: 'الزخرف',
    arabicName: 'الزخرف',
    englishName: 'Az-Zukhruf',
    numberOfVerses: 89,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'حم',
        translation: 'Ha, Meem.'
      }
    ]
  },
  {
    number: 44,
    name: 'الدخان',
    arabicName: 'الدخان',
    englishName: 'Ad-Dukhan',
    numberOfVerses: 59,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'حم',
        translation: 'Ha, Meem.'
      }
    ]
  },
  {
    number: 45,
    name: 'الجاثية',
    arabicName: 'الجاثية',
    englishName: 'Al-Jathiyah',
    numberOfVerses: 37,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'حم',
        translation: 'Ha, Meem.'
      }
    ]
  },
  {
    number: 46,
    name: 'الأحقاف',
    arabicName: 'الأحقاف',
    englishName: 'Al-Ahqaf',
    numberOfVerses: 35,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'حم',
        translation: 'Ha, Meem.'
      }
    ]
  },
  {
    number: 47,
    name: 'محمد',
    arabicName: 'محمد',
    englishName: 'Muhammad',
    numberOfVerses: 38,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'الَّذِينَ كَفَرُوا وَصَدُّوا عَن سَبِيلِ اللَّهِ أَضَلَّ أَعْمَالَهُمْ',
        translation: 'Those who disbelieve and avert [people] from the way of Allah - He will waste their deeds.'
      }
    ]
  },
  {
    number: 48,
    name: 'الفتح',
    arabicName: 'الفتح',
    englishName: 'Al-Fath',
    numberOfVerses: 29,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'إِنَّا فَتَحْنَا لَكَ فَتْحًا مُّبِينًا',
        translation: 'Indeed, We have given you, [O Muhammad], a clear conquest'
      }
    ]
  },
  {
    number: 49,
    name: 'الحجرات',
    arabicName: 'الحجرات',
    englishName: 'Al-Hujurat',
    numberOfVerses: 18,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تُقَدِّمُوا بَيْنَ يَدَيِ اللَّهِ وَرَسُولِهِ ۖ وَاتَّقُوا اللَّهَ ۚ إِنَّ اللَّهَ سَمِيعٌ عَلِيمٌ',
        translation: 'O you who have believed, do not put [yourselves] before Allah and His Messenger but fear Allah. Indeed, Allah is Hearing and Knowing.'
      }
    ]
  },
  {
    number: 50,
    name: 'ق',
    arabicName: 'ق',
    englishName: 'Qaf',
    numberOfVerses: 45,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'ق ۚ وَالْقُرْآنِ الْمَجِيدِ',
        translation: 'Qaf. By the honored Qur\'an...'
      }
    ]
  },
  {
    number: 51,
    name: 'الذاريات',
    arabicName: 'الذاريات',
    englishName: 'Adh-Dhariyat',
    numberOfVerses: 60,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'وَالذَّارِيَاتِ ذَرْوًا',
        translation: 'By those [winds] scattering [dust] dispersing'
      }
    ]
  },
  {
    number: 52,
    name: 'الطور',
    arabicName: 'الطور',
    englishName: 'At-Tur',
    numberOfVerses: 49,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'وَالطُّورِ',
        translation: 'By the mount'
      }
    ]
  },
  {
    number: 53,
    name: 'النجم',
    arabicName: 'النجم',
    englishName: 'An-Najm',
    numberOfVerses: 62,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'وَالنَّجْمِ إِذَا هَوَىٰ',
        translation: 'By the star when it descends,'
      }
    ]
  },
  {
    number: 54,
    name: 'القمر',
    arabicName: 'القمر',
    englishName: 'Al-Qamar',
    numberOfVerses: 55,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'اقْتَرَبَتِ السَّاعَةُ وَانشَقَّ الْقَمَرُ',
        translation: 'The Hour has come near, and the moon has split [in two].'
      }
    ]
  },
  {
    number: 55,
    name: 'الرحمن',
    arabicName: 'الرحمن',
    englishName: 'Ar-Rahman',
    numberOfVerses: 78,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'الرَّحْمَٰنُ',
        translation: 'The Most Merciful'
      },
      {
        number: 2,
        arabic: 'عَلَّمَ الْقُرْآنَ',
        translation: 'Taught the Qur\'an,'
      },
      {
        number: 3,
        arabic: 'خَلَقَ الْإِنسَانَ',
        translation: 'Created man,'
      },
      {
        number: 4,
        arabic: 'عَلَّمَهُ الْبَيَانَ',
        translation: 'Taught him eloquence.'
      }
    ]
  },
  {
    number: 56,
    name: 'الواقعة',
    arabicName: 'الواقعة',
    englishName: 'Al-Waqi\'ah',
    numberOfVerses: 96,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'إِذَا وَقَعَتِ الْوَاقِعَةُ',
        translation: 'When the Occurrence occurs,'
      }
    ]
  },
  {
    number: 57,
    name: 'الحديد',
    arabicName: 'الحديد',
    englishName: 'Al-Hadid',
    numberOfVerses: 29,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'سَبَّحَ لِلَّهِ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ ۖ وَهُوَ الْعَزِيزُ الْحَكِيمُ',
        translation: 'Whatever is in the heavens and earth exalts Allah, and He is the Exalted in Might, the Wise.'
      }
    ]
  },
  {
    number: 58,
    name: 'المجادلة',
    arabicName: 'المجادلة',
    englishName: 'Al-Mujadila',
    numberOfVerses: 22,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'قَدْ سَمِعَ اللَّهُ قَوْلَ الَّتِي تُجَادِلُكَ فِي زَوْجِهَا وَتَشْتَكِي إِلَى اللَّهِ وَاللَّهُ يَسْمَعُ تَحَاوُرَكُمَا ۚ إِنَّ اللَّهَ سَمِيعٌ بَصِيرٌ',
        translation: 'Certainly has Allah heard the speech of the one who argues with you, [O Muhammad], concerning her husband and directs her complaint to Allah. And Allah hears your dialogue; indeed, Allah is Hearing and Seeing.'
      }
    ]
  },
  {
    number: 59,
    name: 'الحشر',
    arabicName: 'الحشر',
    englishName: 'Al-Hashr',
    numberOfVerses: 24,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'سَبَّحَ لِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۖ وَهُوَ الْعَزِيزُ الْحَكِيمُ',
        translation: 'Whatever is in the heavens and whatever is on the earth exalts Allah, and He is the Exalted in Might, the Wise.'
      }
    ]
  },
  {
    number: 60,
    name: 'الممتحنة',
    arabicName: 'الممتحنة',
    englishName: 'Al-Mumtahanah',
    numberOfVerses: 13,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَتَّخِذُوا عَدُوِّي وَعَدُوَّكُمْ أَوْلِيَاءَ تُلْقُونَ إِلَيْهِم بِالْمَوَدَّةِ وَقَدْ كَفَرُوا بِمَا جَاءَكُم مِّنَ الْحَقِّ يُخْرِجُونَ الرَّسُولَ وَإِيَّاكُمْ ۙ أَن تُؤْمِنُوا بِاللَّهِ رَبِّكُمْ إِن كُنتُمْ خَرَجْتُمْ جِهَادًا فِي سَبِيلِي وَابْتِغَاءَ مَرْضَاتِي ۚ تُسِرُّونَ إِلَيْهِم بِالْمَوَدَّةِ وَأَنَا أَعْلَمُ بِمَا أَخْفَيْتُمْ وَمَا أَعْلَنتُمْ ۚ وَمَن يَفْعَلْهُ مِنكُمْ فَقَدْ ضَلَّ سَوَاءَ السَّبِيلِ',
        translation: 'O you who have believed, do not take My enemies and your enemies as allies, extending to them affection while they have disbelieved in what came to you of the truth, having driven out the Prophet and yourselves [only] because you believe in Allah, your Lord. If you have come out for jihad in My cause and seeking means to My approval, [take them not as friends]. You confide to them affection, but I am most knowing of what you have concealed and what you have declared. And whoever does it among you has certainly strayed from the soundness of the way.'
      }
    ]
  },
  {
    number: 61,
    name: 'الصف',
    arabicName: 'الصف',
    englishName: 'As-Saff',
    numberOfVerses: 14,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'سَبَّحَ لِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۖ وَهُوَ الْعَزِيزُ الْحَكِيمُ',
        translation: 'Whatever is in the heavens and whatever is on the earth exalts Allah, and He is the Exalted in Might, the Wise.'
      }
    ]
  },
  {
    number: 62,
    name: 'الجمعة',
    arabicName: 'الجمعة',
    englishName: 'Al-Jumu\'ah',
    numberOfVerses: 11,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'يُسَبِّحُ لِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ الْمَلِكِ الْقُدُّوسِ الْعَزِيزِ الْحَكِيمِ',
        translation: 'Whatever is in the heavens and whatever is on the earth is exalting Allah, the Sovereign, the Pure, the Exalted in Might, the Wise.'
      }
    ]
  },
  {
    number: 63,
    name: 'المنافقون',
    arabicName: 'المنافقون',
    englishName: 'Al-Munafiqun',
    numberOfVerses: 11,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'إِذَا جَاءَكَ الْمُنَافِقُونَ قَالُوا نَشْهَدُ إِنَّكَ لَرَسُولُ اللَّهِ ۗ وَاللَّهُ يَعْلَمُ إِنَّكَ لَرَسُولُهُ وَاللَّهُ يَشْهَدُ إِنَّ الْمُنَافِقِينَ لَكَاذِبُونَ',
        translation: 'When the hypocrites come to you, [O Muhammad], they say, "We testify that you are the Messenger of Allah." And Allah knows that you are His Messenger, and Allah testifies that the hypocrites are liars.'
      }
    ]
  },
  {
    number: 64,
    name: 'التغابن',
    arabicName: 'التغابن',
    englishName: 'At-Taghabun',
    numberOfVerses: 18,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'يُسَبِّحُ لِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۖ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ ۖ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
        translation: 'Whatever is in the heavens and whatever is on the earth is exalting Allah. To Him belongs dominion, and to Him belongs [all] praise, and He is over all things competent.'
      }
    ]
  },
  {
    number: 65,
    name: 'الطلاق',
    arabicName: 'الطلاق',
    englishName: 'At-Talaq',
    numberOfVerses: 12,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'يَا أَيُّهَا النَّبِيُّ إِذَا طَلَّقْتُمُ النِّسَاءَ فَطَلِّقُوهُنَّ لِعِدَّتِهِنَّ وَأَحْصُوا الْعِدَّةَ ۖ وَاتَّقُوا اللَّهَ رَبَّكُمْ ۖ لَا تُخْرِجُوهُنَّ مِن بُيُوتِهِنَّ وَلَا يَخْرُجْنَ إِلَّا أَن يَأْتِينَ بِفَاحِشَةٍ مُّبَيِّنَةٍ ۚ وَتِلْكَ حُدُودُ اللَّهِ ۚ وَمَن يَتَعَدَّ حُدُودَ اللَّهِ فَقَدْ ظَلَمَ نَفْسَهُ ۚ لَا تَدْرِي لَعَلَّ اللَّهَ يُحْدِثُ بَعْدَ ذَٰلِكَ أَمْرًا',
        translation: 'O Prophet, when you [Muslims] divorce women, divorce them for [the commencement of] their waiting period and keep count of the waiting period, and fear Allah, your Lord. Do not turn them out of their [husbands\'] houses, nor should they [themselves] leave [during that period] unless they are committing a clear immorality. And those are the limits [set by] Allah. And whoever transgresses the limits of Allah has certainly wronged himself. You know not; perhaps Allah will bring about after that a [different] matter.'
      }
    ]
  },
  {
    number: 66,
    name: 'التحريم',
    arabicName: 'التحريم',
    englishName: 'At-Tahrim',
    numberOfVerses: 12,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'يَا أَيُّهَا النَّبِيُّ لِمَ تُحَرِّمُ مَا أَحَلَّ اللَّهُ لَكَ ۖ تَبْتَغِي مَرْضَاتَ أَزْوَاجِكَ ۚ وَاللَّهُ غَفُورٌ رَّحِيمٌ',
        translation: 'O Prophet, why do you prohibit [yourself from] what Allah has made lawful for you, seeking the approval of your wives? And Allah is Forgiving and Merciful.'
      }
    ]
  },
  {
    number: 67,
    name: 'الملك',
    arabicName: 'الملك',
    englishName: 'Al-Mulk',
    numberOfVerses: 30,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
        translation: 'Blessed is He in whose hand is dominion, and He is over all things competent -'
      },
      {
        number: 2,
        arabic: 'الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا ۚ وَهُوَ الْعَزِيزُ الْغَفُورُ',
        translation: '[He] who created death and life to test you [as to] which of you is best in deed - and He is the Exalted in Might, the Forgiving -'
      }
    ]
  },
  {
    number: 68,
    name: 'القلم',
    arabicName: 'القلم',
    englishName: 'Al-Qalam',
    numberOfVerses: 52,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'ن ۚ وَالْقَلَمِ وَمَا يَسْطُرُونَ',
        translation: 'Nun. By the pen and what they inscribe,'
      }
    ]
  },
  {
    number: 69,
    name: 'الحاقة',
    arabicName: 'الحاقة',
    englishName: 'Al-Haqqah',
    numberOfVerses: 52,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'الْحَاقَّةُ',
        translation: 'The Inevitable Reality -'
      }
    ]
  },
  {
    number: 70,
    name: 'المعارج',
    arabicName: 'المعارج',
    englishName: 'Al-Ma\'arij',
    numberOfVerses: 44,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'سَأَلَ سَائِلٌ بِعَذَابٍ وَاقِعٍ',
        translation: 'A supplicant asked for a punishment bound to happen'
      }
    ]
  },
  {
    number: 71,
    name: 'نوح',
    arabicName: 'نوح',
    englishName: 'Nuh',
    numberOfVerses: 28,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'إِنَّا أَرْسَلْنَا نُوحًا إِلَىٰ قَوْمِهِ أَنْ أَنذِرْ قَوْمَكَ مِن قَبْلِ أَن يَأْتِيَهُمْ عَذَابٌ أَلِيمٌ',
        translation: 'Indeed, We sent Noah to his people, [saying], "Warn your people before there comes to them a painful punishment."'
      }
    ]
  },
  {
    number: 72,
    name: 'الجن',
    arabicName: 'الجن',
    englishName: 'Al-Jinn',
    numberOfVerses: 28,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'قُلْ أُوحِيَ إِلَيَّ أَنَّهُ اسْتَمَعَ نَفَرٌ مِّنَ الْجِنِّ فَقَالُوا إِنَّا سَمِعْنَا قُرْآنًا عَجَبًا',
        translation: 'Say, [O Muhammad], "It has been revealed to me that a group of the jinn listened and said, \'Indeed, we have heard an amazing Qur\'an.'
      }
    ]
  },
  {
    number: 73,
    name: 'المزمل',
    arabicName: 'المزمل',
    englishName: 'Al-Muzzammil',
    numberOfVerses: 20,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'يَا أَيُّهَا الْمُزَّمِّلُ',
        translation: 'O you who wraps himself [in clothing],'
      }
    ]
  },
  {
    number: 74,
    name: 'المدثر',
    arabicName: 'المدثر',
    englishName: 'Al-Muddaththir',
    numberOfVerses: 56,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'يَا أَيُّهَا الْمُدَّثِّرُ',
        translation: 'O you who covers himself [with a garment],'
      }
    ]
  },
  {
    number: 75,
    name: 'القيامة',
    arabicName: 'القيامة',
    englishName: 'Al-Qiyamah',
    numberOfVerses: 40,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'لَا أُقْسِمُ بِيَوْمِ الْقِيَامَةِ',
        translation: 'I swear by the Day of Resurrection'
      }
    ]
  },
  {
    number: 76,
    name: 'الإنسان',
    arabicName: 'الإنسان',
    englishName: 'Al-Insan',
    numberOfVerses: 31,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'هَلْ أَتَىٰ عَلَى الْإِنسَانِ حِينٌ مِّنَ الدَّهْرِ لَمْ يَكُن شَيْئًا مَّذْكُورًا',
        translation: 'Has there [not] come upon man a period of time when he was not a thing [even] mentioned?'
      }
    ]
  },
  {
    number: 77,
    name: 'المرسلات',
    arabicName: 'المرسلات',
    englishName: 'Al-Mursalat',
    numberOfVerses: 50,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'وَالْمُرْسَلَاتِ عُرْفًا',
        translation: 'By those [winds] sent forth in gusts'
      }
    ]
  },
  {
    number: 78,
    name: 'النبأ',
    arabicName: 'النبأ',
    englishName: 'An-Naba',
    numberOfVerses: 40,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'عَمَّ يَتَسَاءَلُونَ',
        translation: 'About what are they asking one another?'
      }
    ]
  },
  {
    number: 79,
    name: 'النازعات',
    arabicName: 'النازعات',
    englishName: 'An-Nazi\'at',
    numberOfVerses: 46,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'وَالنَّازِعَاتِ غَرْقًا',
        translation: 'By those [angels] who extract with violence'
      }
    ]
  },
  {
    number: 80,
    name: 'عبس',
    arabicName: 'عبس',
    englishName: '\'Abasa',
    numberOfVerses: 42,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'عَبَسَ وَتَوَلَّىٰ',
        translation: 'The Prophet frowned and turned away'
      }
    ]
  },
  {
    number: 81,
    name: 'التكوير',
    arabicName: 'التكوير',
    englishName: 'At-Takwir',
    numberOfVerses: 29,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'إِذَا الشَّمْسُ كُوِّرَتْ',
        translation: 'When the sun is wrapped up [in darkness]'
      }
    ]
  },
  {
    number: 82,
    name: 'الانفطار',
    arabicName: 'الانفطار',
    englishName: 'Al-Infitar',
    numberOfVerses: 19,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'إِذَا السَّمَاءُ انفَطَرَتْ',
        translation: 'When the sky breaks apart'
      }
    ]
  },
  {
    number: 83,
    name: 'المطففين',
    arabicName: 'المطففين',
    englishName: 'Al-Mutaffifin',
    numberOfVerses: 36,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'وَيْلٌ لِّلْمُطَفِّفِينَ',
        translation: 'Woe to those who give less [than due],'
      }
    ]
  },
  {
    number: 84,
    name: 'الانشقاق',
    arabicName: 'الانشقاق',
    englishName: 'Al-Inshiqaq',
    numberOfVerses: 25,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'إِذَا السَّمَاءُ انشَقَّتْ',
        translation: 'When the sky has split [open]'
      }
    ]
  },
  {
    number: 85,
    name: 'البروج',
    arabicName: 'البروج',
    englishName: 'Al-Buruj',
    numberOfVerses: 22,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'وَالسَّمَاءِ ذَاتِ الْبُرُوجِ',
        translation: 'By the sky containing great stars'
      }
    ]
  },
  {
    number: 86,
    name: 'الطارق',
    arabicName: 'الطارق',
    englishName: 'At-Tariq',
    numberOfVerses: 17,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'وَالسَّمَاءِ وَالطَّارِقِ',
        translation: 'By the sky and the night comer -'
      }
    ]
  },
  {
    number: 87,
    name: 'الأعلى',
    arabicName: 'الأعلى',
    englishName: 'Al-A\'la',
    numberOfVerses: 19,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى',
        translation: 'Exalt the name of your Lord, the Most High,'
      }
    ]
  },
  {
    number: 88,
    name: 'الغاشية',
    arabicName: 'الغاشية',
    englishName: 'Al-Ghashiyah',
    numberOfVerses: 26,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'هَلْ أَتَاكَ حَدِيثُ الْغَاشِيَةِ',
        translation: 'Has the story of the Overwhelming [Event] reached you?'
      }
    ]
  },
  {
    number: 89,
    name: 'الفجر',
    arabicName: 'الفجر',
    englishName: 'Al-Fajr',
    numberOfVerses: 30,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'وَالْفَجْرِ',
        translation: 'By the dawn'
      }
    ]
  },
  {
    number: 90,
    name: 'البلد',
    arabicName: 'البلد',
    englishName: 'Al-Balad',
    numberOfVerses: 20,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'لَا أُقْسِمُ بِهَٰذَا الْبَلَدِ',
        translation: 'I swear by this city, [Makkah] -'
      }
    ]
  },
  {
    number: 91,
    name: 'الشمس',
    arabicName: 'الشمس',
    englishName: 'Ash-Shams',
    numberOfVerses: 15,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'وَالشَّمْسِ وَضُحَاهَا',
        translation: 'By the sun and its brightness'
      }
    ]
  },
  {
    number: 92,
    name: 'الليل',
    arabicName: 'الليل',
    englishName: 'Al-Layl',
    numberOfVerses: 21,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'وَالَّيْلِ إِذَا يَغْشَىٰ',
        translation: 'By the night when it covers'
      }
    ]
  },
  {
    number: 93,
    name: 'الضحى',
    arabicName: 'الضحى',
    englishName: 'Ad-Duhaa',
    numberOfVerses: 11,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'وَالضُّحَىٰ',
        translation: 'By the morning brightness'
      },
      {
        number: 2,
        arabic: 'وَالَّيْلِ إِذَا سَجَىٰ',
        translation: 'And [by] the night when it covers with darkness,'
      },
      {
        number: 3,
        arabic: 'مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ',
        translation: 'Your Lord has not taken leave of you, [O Muhammad], nor has He detested [you].'
      }
    ]
  },
  {
    number: 94,
    name: 'الشرح',
    arabicName: 'الشرح',
    englishName: 'Ash-Sharh',
    numberOfVerses: 8,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ',
        translation: 'Did We not expand for you, [O Muhammad], your breast?'
      },
      {
        number: 2,
        arabic: 'وَوَضَعْنَا عَنكَ وِزْرَكَ',
        translation: 'And We removed from you your burden'
      },
      {
        number: 3,
        arabic: 'الَّذِي أَنقَضَ ظَهْرَكَ',
        translation: 'Which had weighed upon your back'
      },
      {
        number: 4,
        arabic: 'وَرَفَعْنَا لَكَ ذِكْرَكَ',
        translation: 'And raised high for you your repute.'
      },
      {
        number: 5,
        arabic: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا',
        translation: 'For indeed, with hardship [will be] ease.'
      },
      {
        number: 6,
        arabic: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا',
        translation: 'Indeed, with hardship [will be] ease.'
      },
      {
        number: 7,
        arabic: 'فَإِذَا فَرَغْتَ فَانصَبْ',
        translation: 'So when you have finished [your duties], then stand up [for worship].'
      },
      {
        number: 8,
        arabic: 'وَإِلَىٰ رَبِّكَ فَارْغَب',
        translation: 'And to your Lord direct [your] longing.'
      }
    ]
  },
  {
    number: 95,
    name: 'التين',
    arabicName: 'التين',
    englishName: 'At-Tin',
    numberOfVerses: 8,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'وَالتِّينِ وَالزَّيْتُونِ',
        translation: 'By the fig and the olive'
      },
      {
        number: 2,
        arabic: 'وَطُورِ سِينِينَ',
        translation: 'And [by] Mount Sinai'
      },
      {
        number: 3,
        arabic: 'وَهَٰذَا الْبَلَدِ الْأَمِينِ',
        translation: 'And [by] this secure city [Makkah],'
      },
      {
        number: 4,
        arabic: 'لَقَدْ خَلَقْنَا الْإِنسَانَ فِي أَحْسَنِ تَقْوِيمٍ',
        translation: 'We have certainly created man in the best of stature;'
      },
      {
        number: 5,
        arabic: 'ثُمَّ رَدَدْنَاهُ أَسْفَلَ سَافِلِينَ',
        translation: 'Then We return him to the lowest of the low,'
      },
      {
        number: 6,
        arabic: 'إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ فَلَهُمْ أَجْرٌ غَيْرُ مَمْنُونٍ',
        translation: 'Except for those who believe and do righteous deeds, for they will have a reward uninterrupted.'
      },
      {
        number: 7,
        arabic: 'فَمَا يُكَذِّبُكَ بَعْدُ بِالدِّينِ',
        translation: 'So what yet causes you to deny the Recompense?'
      },
      {
        number: 8,
        arabic: 'أَلَيْسَ اللَّهُ بِأَحْكَمِ الْحَاكِمِينَ',
        translation: 'Is not Allah the most just of judges?'
      }
    ]
  },
  {
    number: 96,
    name: 'العلق',
    arabicName: 'العلق',
    englishName: 'Al-\'Alaq',
    numberOfVerses: 19,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ',
        translation: 'Recite in the name of your Lord who created -'
      },
      {
        number: 2,
        arabic: 'خَلَقَ الْإِنسَانَ مِنْ عَلَقٍ',
        translation: 'Created man from a clinging substance.'
      },
      {
        number: 3,
        arabic: 'اقْرَأْ وَرَبُّكَ الْأَكْرَمُ',
        translation: 'Recite, and your Lord is the most Generous -'
      },
      {
        number: 4,
        arabic: 'الَّذِي عَلَّمَ بِالْقَلَمِ',
        translation: 'Who taught by the pen -'
      },
      {
        number: 5,
        arabic: 'عَلَّمَ الْإِنسَانَ مَا لَمْ يَعْلَمْ',
        translation: 'Taught man that which he knew not.'
      }
    ]
  },
  {
    number: 97,
    name: 'القدر',
    arabicName: 'القدر',
    englishName: 'Al-Qadr',
    numberOfVerses: 5,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'إِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ',
        translation: 'Indeed, We sent the Qur\'an down during the Night of Decree.'
      },
      {
        number: 2,
        arabic: 'وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ',
        translation: 'And what can make you know what is the Night of Decree?'
      },
      {
        number: 3,
        arabic: 'لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ',
        translation: 'The Night of Decree is better than a thousand months.'
      },
      {
        number: 4,
        arabic: 'تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا بِإِذْنِ رَبِّهِم مِّن كُلِّ أَمْرٍ',
        translation: 'The angels and the Spirit descend therein by permission of their Lord for every matter.'
      },
      {
        number: 5,
        arabic: 'سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ',
        translation: 'Peace it is until the emergence of dawn.'
      }
    ]
  },
  {
    number: 98,
    name: 'البينة',
    arabicName: 'البينة',
    englishName: 'Al-Bayyinah',
    numberOfVerses: 8,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'لَمْ يَكُنِ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ وَالْمُشْرِكِينَ مُنفَكِّينَ حَتَّىٰ تَأْتِيَهُمُ الْبَيِّنَةُ',
        translation: 'Those who disbelieved among the People of the Scripture and the polytheists were not to be parted [from misbelief] until there came to them clear evidence -'
      }
    ]
  },
  {
    number: 99,
    name: 'الزلزلة',
    arabicName: 'الزلزلة',
    englishName: 'Az-Zalzalah',
    numberOfVerses: 8,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا',
        translation: 'When the earth is shaken with its [final] earthquake'
      },
      {
        number: 2,
        arabic: 'وَأَخْرَجَتِ الْأَرْضُ أَثْقَالَهَا',
        translation: 'And the earth discharges its burdens'
      },
      {
        number: 3,
        arabic: 'وَقَالَ الْإِنسَانُ مَا لَهَا',
        translation: 'And man says, "What is [wrong] with it?" -'
      },
      {
        number: 4,
        arabic: 'يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا',
        translation: 'That Day, it will report its news'
      },
      {
        number: 5,
        arabic: 'بِأَنَّ رَبَّكَ أَوْحَىٰ لَهَا',
        translation: 'Because your Lord has commanded it.'
      },
      {
        number: 6,
        arabic: 'يَوْمَئِذٍ يَصْدُرُ النَّاسُ أَشْتَاتًا لِّيُرَوْا أَعْمَالَهُمْ',
        translation: 'That Day, the people will depart separated [into categories] to be shown [the result of] their deeds.'
      },
      {
        number: 7,
        arabic: 'فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ',
        translation: 'So whoever does an atom\'s weight of good will see it,'
      },
      {
        number: 8,
        arabic: 'وَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ',
        translation: 'And whoever does an atom\'s weight of evil will see it.'
      }
    ]
  },
  {
    number: 100,
    name: 'العاديات',
    arabicName: 'العاديات',
    englishName: 'Al-\'Adiyat',
    numberOfVerses: 11,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'وَالْعَادِيَاتِ ضَبْحًا',
        translation: 'By the racers, panting,'
      },
      {
        number: 2,
        arabic: 'فَالْمُورِيَاتِ قَدْحًا',
        translation: 'And the producers of sparks [when] striking'
      },
      {
        number: 3,
        arabic: 'فَالْمُغِيرَاتِ صُبْحًا',
        translation: 'And the chargers at dawn,'
      },
      {
        number: 4,
        arabic: 'فَأَثَرْنَ بِهِ نَقْعًا',
        translation: 'Stirring up thereby [clouds of] dust,'
      },
      {
        number: 5,
        arabic: 'فَوَسَطْنَ بِهِ جَمْعًا',
        translation: 'Arriving thereby in the center collectively,'
      },
      {
        number: 6,
        arabic: 'إِنَّ الْإِنسَانَ لِرَبِّهِ لَكَنُودٌ',
        translation: 'Indeed mankind, to his Lord, is ungrateful.'
      },
      {
        number: 7,
        arabic: 'وَإِنَّهُ عَلَىٰ ذَٰلِكَ لَشَهِيدٌ',
        translation: 'And indeed, he is to that a witness.'
      },
      {
        number: 8,
        arabic: 'وَإِنَّهُ لِحُبِّ الْخَيْرِ لَشَدِيدٌ',
        translation: 'And indeed he is, in love of wealth, intense.'
      },
      {
        number: 9,
        arabic: 'أَفَلَا يَعْلَمُ إِذَا بُعْثِرَ مَا فِي الْقُبُورِ',
        translation: 'But does he not know that when the contents of the graves are scattered'
      },
      {
        number: 10,
        arabic: 'وَحُصِّلَ مَا فِي الصُّدُورِ',
        translation: 'And that within the breasts is obtained,'
      },
      {
        number: 11,
        arabic: 'إِنَّ رَبَّهُم بِهِمْ يَوْمَئِذٍ لَّخَبِيرٌ',
        translation: 'Indeed, their Lord with them, that Day, is [fully] Acquainted.'
      }
    ]
  },
  {
    number: 101,
    name: 'القارعة',
    arabicName: 'القارعة',
    englishName: 'Al-Qari\'ah',
    numberOfVerses: 11,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'الْقَارِعَةُ',
        translation: 'The Striking Calamity -'
      },
      {
        number: 2,
        arabic: 'مَا الْقَارِعَةُ',
        translation: 'What is the Striking Calamity?'
      },
      {
        number: 3,
        arabic: 'وَمَا أَدْرَاكَ مَا الْقَارِعَةُ',
        translation: 'And what can make you know what is the Striking Calamity?'
      },
      {
        number: 4,
        arabic: 'يَوْمَ يَكُونُ النَّاسُ كَالْفَرَاشِ الْمَبْثُوثِ',
        translation: 'It is the Day when people will be like moths, dispersed,'
      },
      {
        number: 5,
        arabic: 'وَتَكُونُ الْجِبَالُ كَالْعِهْنِ الْمَنفُوشِ',
        translation: 'And the mountains will be like wool, fluffed up.'
      },
      {
        number: 6,
        arabic: 'فَأَمَّا مَن ثَقُلَتْ مَوَازِينُهُ',
        translation: 'Then as for one whose scales are heavy [with good deeds],'
      },
      {
        number: 7,
        arabic: 'فَهُوَ فِي عِيشَةٍ رَّاضِيَةٍ',
        translation: 'He will be in a pleasant life.'
      },
      {
        number: 8,
        arabic: 'وَأَمَّا مَنْ خَفَّتْ مَوَازِينُهُ',
        translation: 'But as for one whose scales are light,'
      },
      {
        number: 9,
        arabic: 'فَأُمُّهُ هَاوِيَةٌ',
        translation: 'His refuge will be an abyss.'
      },
      {
        number: 10,
        arabic: 'وَمَا أَدْرَاكَ مَا هِيَهْ',
        translation: 'And what can make you know what that is?'
      },
      {
        number: 11,
        arabic: 'نَارٌ حَامِيَةٌ',
        translation: 'It is a Fire, intensely hot.'
      }
    ]
  },
  {
    number: 102,
    name: 'التكاثر',
    arabicName: 'التكاثر',
    englishName: 'At-Takathur',
    numberOfVerses: 8,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'أَلْهَاكُمُ التَّكَاثُرُ',
        translation: 'Competition in [worldly] increase diverts you'
      },
      {
        number: 2,
        arabic: 'حَتَّىٰ زُرْتُمُ الْمَقَابِرَ',
        translation: 'Until you visit the graveyards.'
      },
      {
        number: 3,
        arabic: 'كَلَّا سَوْفَ تَعْلَمُونَ',
        translation: 'No! You are going to know.'
      },
      {
        number: 4,
        arabic: 'ثُمَّ كَلَّا سَوْفَ تَعْلَمُونَ',
        translation: 'Then no! You are going to know.'
      },
      {
        number: 5,
        arabic: 'كَلَّا لَوْ تَعْلَمُونَ عِلْمَ الْيَقِينِ',
        translation: 'No! If you only knew with knowledge of certainty...'
      },
      {
        number: 6,
        arabic: 'لَتَرَوُنَّ الْجَحِيمَ',
        translation: 'You will surely see the Hellfire.'
      },
      {
        number: 7,
        arabic: 'ثُمَّ لَتَرَوُنَّهَا عَيْنَ الْيَقِينِ',
        translation: 'Then you will surely see it with the eye of certainty.'
      },
      {
        number: 8,
        arabic: 'ثُمَّ لَتُسْأَلُنَّ يَوْمَئِذٍ عَنِ النَّعِيمِ',
        translation: 'Then you will surely be asked that Day about pleasure.'
      }
    ]
  },
  {
    number: 103,
    name: 'العصر',
    arabicName: 'العصر',
    englishName: 'Al-\'Asr',
    numberOfVerses: 3,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'وَالْعَصْرِ',
        translation: 'By time,'
      },
      {
        number: 2,
        arabic: 'إِنَّ الْإِنسَانَ لَفِي خُسْرٍ',
        translation: 'Indeed, mankind is in loss,'
      },
      {
        number: 3,
        arabic: 'إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ',
        translation: 'Except for those who have believed and done righteous deeds and advised each other to truth and advised each other to patience.'
      }
    ]
  },
  {
    number: 104,
    name: 'الهمزة',
    arabicName: 'الهمزة',
    englishName: 'Al-Humazah',
    numberOfVerses: 9,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'وَيْلٌ لِّكُلِّ هُمَزَةٍ لُّمَزَةٍ',
        translation: 'Woe to every scorner and mocker'
      },
      {
        number: 2,
        arabic: 'الَّذِي جَمَعَ مَالًا وَعَدَّدَهُ',
        translation: 'Who collects wealth and [continuously] counts it.'
      },
      {
        number: 3,
        arabic: 'يَحْسَبُ أَنَّ مَالَهُ أَخْلَدَهُ',
        translation: 'He thinks that his wealth will make him immortal.'
      },
      {
        number: 4,
        arabic: 'كَلَّا ۖ لَيُنبَذَنَّ فِي الْحُطَمَةِ',
        translation: 'No! He will surely be thrown into the Crusher.'
      },
      {
        number: 5,
        arabic: 'وَمَا أَدْرَاكَ مَا الْحُطَمَةُ',
        translation: 'And what can make you know what is the Crusher?'
      },
      {
        number: 6,
        arabic: 'نَارُ اللَّهِ الْمُوقَدَةُ',
        translation: 'It is the fire of Allah, [eternally] fueled,'
      },
      {
        number: 7,
        arabic: 'الَّتِي تَطَّلِعُ عَلَى الْأَفْئِدَةِ',
        translation: 'Which mounts directed at the hearts.'
      },
      {
        number: 8,
        arabic: 'إِنَّهَا عَلَيْهِم مُّؤْصَدَةٌ',
        translation: 'Indeed, Hellfire will be closed down upon them'
      },
      {
        number: 9,
        arabic: 'فِي عَمَدٍ مُّمَدَّدَةٍ',
        translation: 'In extended columns.'
      }
    ]
  },
  {
    number: 105,
    name: 'الفيل',
    arabicName: 'الفيل',
    englishName: 'Al-Fil',
    numberOfVerses: 5,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ',
        translation: 'Have you not considered, [O Muhammad], how your Lord dealt with the companions of the elephant?'
      },
      {
        number: 2,
        arabic: 'أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ',
        translation: 'Did He not make their plan into misguidance?'
      },
      {
        number: 3,
        arabic: 'وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ',
        translation: 'And He sent against them birds in flocks,'
      },
      {
        number: 4,
        arabic: 'تَرْمِيهِم بِحِجَارَةٍ مِّن سِجِّيلٍ',
        translation: 'Striking them with stones of hard clay,'
      },
      {
        number: 5,
        arabic: 'فَجَعَلَهُمْ كَعَصْفٍ مَّأْكُولٍ',
        translation: 'And He made them like eaten straw.'
      }
    ]
  },
  {
    number: 106,
    name: 'قريش',
    arabicName: 'قريش',
    englishName: 'Quraysh',
    numberOfVerses: 4,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'لِإِيلَافِ قُرَيْشٍ',
        translation: 'For the accustomed security of the Quraysh -'
      },
      {
        number: 2,
        arabic: 'إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ',
        translation: 'Their accustomed security [in] the caravan of winter and summer -'
      },
      {
        number: 3,
        arabic: 'فَلْيَعْبُدُوا رَبَّ هَٰذَا الْبَيْتِ',
        translation: 'Let them worship the Lord of this House,'
      },
      {
        number: 4,
        arabic: 'الَّذِي أَطْعَمَهُم مِّن جُوعٍ وَآمَنَهُم مِّنْ خَوْفٍ',
        translation: 'Who has fed them, [saving them] from hunger and made them safe from fear.'
      }
    ]
  },
  {
    number: 107,
    name: 'الماعون',
    arabicName: 'الماعون',
    englishName: 'Al-Ma\'un',
    numberOfVerses: 7,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ',
        translation: 'Have you seen the one who denies the Recompense?'
      },
      {
        number: 2,
        arabic: 'فَذَٰلِكَ الَّذِي يَدُعُّ الْيَتِيمَ',
        translation: 'For that is the one who drives away the orphan'
      },
      {
        number: 3,
        arabic: 'وَلَا يَحُضُّ عَلَىٰ طَعَامِ الْمِسْكِينِ',
        translation: 'And does not encourage the feeding of the poor.'
      },
      {
        number: 4,
        arabic: 'فَوَيْلٌ لِّلْمُصَلِّينَ',
        translation: 'So woe to those who pray'
      },
      {
        number: 5,
        arabic: 'الَّذِينَ هُمْ عَن صَلَاتِهِمْ سَاهُونَ',
        translation: '[But] who are heedless of their prayer -'
      },
      {
        number: 6,
        arabic: 'الَّذِينَ هُمْ يُرَاءُونَ',
        translation: 'Those who make show [of their deeds]'
      },
      {
        number: 7,
        arabic: 'وَيَمْنَعُونَ الْمَاعُونَ',
        translation: 'But withhold [simple] assistance.'
      }
    ]
  },
  {
    number: 108,
    name: 'الكوثر',
    arabicName: 'الكوثر',
    englishName: 'Al-Kawthar',
    numberOfVerses: 3,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ',
        translation: 'Indeed, We have granted you, [O Muhammad], al-Kawthar.'
      },
      {
        number: 2,
        arabic: 'فَصَلِّ لِرَبِّكَ وَانْحَرْ',
        translation: 'So pray to your Lord and sacrifice [to Him alone].'
      },
      {
        number: 3,
        arabic: 'إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ',
        translation: 'Indeed, your enemy is the one cut off.'
      }
    ]
  },
  {
    number: 109,
    name: 'الكافرون',
    arabicName: 'الكافرون',
    englishName: 'Al-Kafirun',
    numberOfVerses: 6,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'قُلْ يَا أَيُّهَا الْكَافِرُونَ',
        translation: 'Say, "O disbelievers,'
      },
      {
        number: 2,
        arabic: 'لَا أَعْبُدُ مَا تَعْبُدُونَ',
        translation: 'I do not worship what you worship.'
      },
      {
        number: 3,
        arabic: 'وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ',
        translation: 'Nor are you worshippers of what I worship.'
      },
      {
        number: 4,
        arabic: 'وَلَا أَنَا عَابِدٌ مَّا عَبَدتُّمْ',
        translation: 'Nor will I be a worshipper of what you worship.'
      },
      {
        number: 5,
        arabic: 'وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ',
        translation: 'Nor will you be worshippers of what I worship.'
      },
      {
        number: 6,
        arabic: 'لَكُمْ دِينُكُمْ وَلِيَ دِينِ',
        translation: 'For you is your religion, and for me is my religion."'
      }
    ]
  },
  {
    number: 110,
    name: 'النصر',
    arabicName: 'النصر',
    englishName: 'An-Nasr',
    numberOfVerses: 3,
    revelationType: 'Medinan',
    verses: [
      {
        number: 1,
        arabic: 'إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ',
        translation: 'When the victory of Allah has come and the conquest,'
      },
      {
        number: 2,
        arabic: 'وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا',
        translation: 'And you see the people entering into the religion of Allah in multitudes,'
      },
      {
        number: 3,
        arabic: 'فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ إِنَّهُ كَانَ تَوَّابًا',
        translation: 'Then exalt [Him] with praise of your Lord and ask forgiveness of Him. Indeed, He is ever Accepting of repentance.'
      }
    ]
  },
  {
    number: 111,
    name: 'المسد',
    arabicName: 'المسد',
    englishName: 'Al-Masad',
    numberOfVerses: 5,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ',
        translation: 'May the hands of Abu Lahab be ruined, and ruined is he.'
      },
      {
        number: 2,
        arabic: 'مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ',
        translation: 'His wealth will not avail him or that which he gained.'
      },
      {
        number: 3,
        arabic: 'سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ',
        translation: 'He will [enter to] burn in a Fire of [blazing] flame'
      },
      {
        number: 4,
        arabic: 'وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ',
        translation: 'And his wife [as well] - the carrier of firewood.'
      },
      {
        number: 5,
        arabic: 'فِي جِيدِهَا حَبْلٌ مِّن مَّسَدٍ',
        translation: 'Around her neck is a rope of [twisted] fiber.'
      }
    ]
  },
  {
    number: 112,
    name: 'الإخلاص',
    arabicName: 'الإخلاص',
    englishName: 'Al-Ikhlas',
    numberOfVerses: 4,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
        translation: 'Say, "He is Allah, [who is] One,'
      },
      {
        number: 2,
        arabic: 'اللَّهُ الصَّمَدُ',
        translation: 'Allah, the Eternal Refuge.'
      },
      {
        number: 3,
        arabic: 'لَمْ يَلِدْ وَلَمْ يُولَدْ',
        translation: 'He neither begets nor is born,'
      },
      {
        number: 4,
        arabic: 'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
        translation: 'Nor is there to Him any equivalent."'
      }
    ]
  },
  {
    number: 113,
    name: 'الفلق',
    arabicName: 'الفلق',
    englishName: 'Al-Falaq',
    numberOfVerses: 5,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ',
        translation: 'Say, "I seek refuge in the Lord of daybreak'
      },
      {
        number: 2,
        arabic: 'مِن شَرِّ مَا خَلَقَ',
        translation: 'From the evil of that which He created'
      },
      {
        number: 3,
        arabic: 'وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ',
        translation: 'And from the evil of darkness when it settles'
      },
      {
        number: 4,
        arabic: 'وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ',
        translation: 'And from the evil of the blowers in knots'
      },
      {
        number: 5,
        arabic: 'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ',
        translation: 'And from the evil of an envier when he envies."'
      }
    ]
  },
  {
    number: 114,
    name: 'الناس',
    arabicName: 'الناس',
    englishName: 'An-Nas',
    numberOfVerses: 6,
    revelationType: 'Meccan',
    verses: [
      {
        number: 1,
        arabic: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ',
        translation: 'Say, "I seek refuge in the Lord of mankind,'
      },
      {
        number: 2,
        arabic: 'مَلِكِ النَّاسِ',
        translation: 'The Sovereign of mankind.'
      },
      {
        number: 3,
        arabic: 'إِلَٰهِ النَّاسِ',
        translation: 'The God of mankind,'
      },
      {
        number: 4,
        arabic: 'مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ',
        translation: 'From the evil of the retreating whisperer -'
      },
      {
        number: 5,
        arabic: 'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ',
        translation: 'Who whispers [evil] into the breasts of mankind -'
      },
      {
        number: 6,
        arabic: 'مِنَ الْجِنَّةِ وَالنَّاسِ',
        translation: 'From among the jinn and mankind."'
      }
    ]
  }
];

// Helper function to get a surah by number
export const getSurahByNumber = (number: number): Surah | undefined => {
  return quranData.find(surah => surah.number === number);
};

// Helper function to get all surahs
export const getAllSurahs = (): Surah[] => {
  return quranData;
};

// Helper function to get total number of surahs
export const getTotalSurahs = (): number => {
  return quranData.length;
};

// Helper function to get total verses in the Quran
export const getTotalVerses = (): number => {
  return quranData.reduce((total, surah) => total + surah.verses.length, 0);
};

// Helper function to search for verses containing specific text
export const searchVerses = (searchTerm: string): Array<{surah: Surah, verse: Verse}> => {
  const results: Array<{surah: Surah, verse: Verse}> = [];
  
  quranData.forEach(surah => {
    surah.verses.forEach(verse => {
      if (verse.arabic.includes(searchTerm) || 
          (verse.translation && verse.translation.toLowerCase().includes(searchTerm.toLowerCase()))) {
        results.push({ surah, verse });
      }
    });
  });
  
  return results;
};
