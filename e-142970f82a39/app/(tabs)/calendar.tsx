
import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { commonStyles, colors } from '../../styles/commonStyles';
import { 
  getCurrentIslamicDate, 
  islamicMonths, 
  getSpecialDaysForMonth, 
  SpecialDay,
  IslamicDate 
} from '../../data/islamicCalendar';
import Icon from '../../components/Icon';
import MiniPlayer from '../../components/MiniPlayer';

export default function CalendarScreen() {
  const [currentDate, setCurrentDate] = useState<IslamicDate | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<number>(1);
  const [specialDays, setSpecialDays] = useState<SpecialDay[]>([]);
  const [gregorianDate, setGregorianDate] = useState(new Date());

  useEffect(() => {
    const islamicDate = getCurrentIslamicDate();
    setCurrentDate(islamicDate);
    setSelectedMonth(islamicDate.hijriMonth);
    
    const timer = setInterval(() => {
      setGregorianDate(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const days = getSpecialDaysForMonth(selectedMonth);
    setSpecialDays(days);
  }, [selectedMonth]);

  const nextMonth = () => {
    setSelectedMonth((prev) => (prev % 12) + 1);
  };

  const previousMonth = () => {
    setSelectedMonth((prev) => (prev - 1 + 12) % 12 || 12);
  };

  const isCurrentMonth = selectedMonth === currentDate?.hijriMonth;
  const selectedMonthData = islamicMonths[selectedMonth - 1];

  return (
    <SafeAreaView style={commonStyles.container}>
      {/* Header */}
      <View style={commonStyles.header}>
        <Text style={commonStyles.headerTitle}>Islamic Calendar</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Current Date Display */}
        <View style={styles.currentDateSection}>
          <Text style={styles.currentDateLabel}>Today</Text>
          <Text style={styles.gregorianDate}>
            {gregorianDate.toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </Text>
          {currentDate && (
            <Text style={styles.islamicDate}>
              {currentDate.hijriDay} {currentDate.monthName} {currentDate.hijriYear} AH
            </Text>
          )}
          {currentDate && (
            <Text style={styles.islamicDateArabic}>
              {currentDate.hijriDay} {currentDate.monthNameArabic} {currentDate.hijriYear} هـ
            </Text>
          )}
        </View>

        {/* Month Navigation */}
        <View style={styles.monthNavigation}>
          <TouchableOpacity onPress={previousMonth} style={styles.navButton}>
            <Icon name="chevron-back" size={24} color={colors.primary} />
          </TouchableOpacity>
          
          <View style={styles.monthDisplay}>
            <Text style={styles.monthName}>{selectedMonthData.name}</Text>
            <Text style={styles.monthNameArabic}>{selectedMonthData.arabic}</Text>
            {isCurrentMonth && <Text style={styles.currentMonthIndicator}>Current Month</Text>}
          </View>
          
          <TouchableOpacity onPress={nextMonth} style={styles.navButton}>
            <Icon name="chevron-forward" size={24} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Special Days for Selected Month */}
        <View style={styles.specialDaysSection}>
          <Text style={styles.sectionTitle}>Special Days in {selectedMonthData.name}</Text>
          
          {specialDays.length > 0 ? (
            specialDays.map((day, index) => (
              <View key={index} style={styles.specialDayCard}>
                <View style={styles.dayNumber}>
                  <Text style={styles.dayNumberText}>{day.hijriDay}</Text>
                </View>
                <View style={styles.dayInfo}>
                  <Text style={styles.dayName}>{day.name}</Text>
                  <Text style={styles.dayNameArabic}>{day.arabicName}</Text>
                  <Text style={styles.dayDescription}>{day.description}</Text>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.noSpecialDays}>
              <Text style={styles.noSpecialDaysText}>
                No special days recorded for {selectedMonthData.name}
              </Text>
            </View>
          )}
        </View>

        {/* All Islamic Months */}
        <View style={styles.allMonthsSection}>
          <Text style={styles.sectionTitle}>Islamic Months</Text>
          
          {islamicMonths.map((month, index) => (
            <TouchableOpacity 
              key={index} 
              style={[
                styles.monthCard,
                selectedMonth === index + 1 && styles.selectedMonthCard
              ]}
              onPress={() => setSelectedMonth(index + 1)}
            >
              <View style={styles.monthNumber}>
                <Text style={styles.monthNumberText}>{index + 1}</Text>
              </View>
              <View style={styles.monthInfo}>
                <Text style={styles.monthCardName}>{month.name}</Text>
                <Text style={styles.monthCardArabic}>{month.arabic}</Text>
              </View>
              {currentDate?.hijriMonth === index + 1 && (
                <View style={styles.currentIndicator}>
                  <Icon name="radio-button-on" size={16} color={colors.primary} />
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Information Note */}
        <View style={styles.infoNote}>
          <Icon name="information-circle" size={20} color={colors.primary} />
          <Text style={styles.infoNoteText}>
            Islamic dates are calculated approximately. Actual dates may vary based on moon sighting.
          </Text>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
      
      <MiniPlayer />
    </SafeAreaView>
  );
}

const styles = {
  scrollView: {
    flex: 1,
  },
  currentDateSection: {
    backgroundColor: colors.primary,
    padding: 20,
    alignItems: 'center',
  },
  currentDateLabel: {
    fontSize: 14,
    color: colors.backgroundAlt,
    opacity: 0.8,
    marginBottom: 8,
  },
  gregorianDate: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.backgroundAlt,
    marginBottom: 12,
  },
  islamicDate: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.backgroundAlt,
    marginBottom: 8,
  },
  islamicDateArabic: {
    fontSize: 18,
    color: colors.backgroundAlt,
    opacity: 0.9,
  },
  monthNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: colors.backgroundAlt,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  navButton: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  monthDisplay: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 20,
  },
  monthName: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  monthNameArabic: {
    fontSize: 18,
    color: colors.arabicText,
    marginBottom: 4,
  },
  currentMonthIndicator: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '500',
  },
  specialDaysSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 16,
  },
  specialDayCard: {
    backgroundColor: colors.backgroundAlt,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.1)',
    elevation: 3,
  },
  dayNumber: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  dayNumberText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.backgroundAlt,
  },
  dayInfo: {
    flex: 1,
  },
  dayName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  dayNameArabic: {
    fontSize: 14,
    color: colors.arabicText,
    marginBottom: 4,
  },
  dayDescription: {
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 16,
  },
  noSpecialDays: {
    backgroundColor: colors.background,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  noSpecialDaysText: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  allMonthsSection: {
    padding: 20,
    backgroundColor: colors.background,
  },
  monthCard: {
    backgroundColor: colors.backgroundAlt,
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  selectedMonthCard: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + '10',
  },
  monthNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  monthNumberText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  monthInfo: {
    flex: 1,
  },
  monthCardName: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.text,
    marginBottom: 2,
  },
  monthCardArabic: {
    fontSize: 14,
    color: colors.arabicText,
  },
  currentIndicator: {
    marginLeft: 12,
  },
  infoNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.backgroundAlt,
    padding: 16,
    margin: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  infoNoteText: {
    flex: 1,
    fontSize: 12,
    color: colors.textSecondary,
    marginLeft: 12,
    lineHeight: 16,
  },
  bottomPadding: {
    height: 80,
  },
};
