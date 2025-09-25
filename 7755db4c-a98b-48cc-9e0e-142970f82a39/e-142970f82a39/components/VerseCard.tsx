
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../styles/commonStyles';
import { Verse } from '../data/quranData';

interface VerseCardProps {
  verse: Verse;
  showTranslation?: boolean;
}

export default function VerseCard({ verse, showTranslation = true }: VerseCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.verseNumber}>
        <Text style={styles.verseNumberText}>{verse.number}</Text>
      </View>
      
      <Text style={styles.arabicText}>{verse.arabic}</Text>
      
      {showTranslation && verse.translation && (
        <Text style={styles.translationText}>{verse.translation}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.1)',
    elevation: 3,
  },
  verseNumber: {
    alignSelf: 'flex-end',
    backgroundColor: colors.accent,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginBottom: 12,
  },
  verseNumberText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.text,
  },
  arabicText: {
    fontSize: 22,
    fontWeight: '400',
    color: colors.arabicText,
    textAlign: 'right',
    lineHeight: 36,
    marginBottom: 16,
  },
  translationText: {
    fontSize: 16,
    fontWeight: '400',
    color: colors.textSecondary,
    lineHeight: 24,
    textAlign: 'left',
  },
});
