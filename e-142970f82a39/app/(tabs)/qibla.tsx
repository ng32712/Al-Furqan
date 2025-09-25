
import React, { useState, useEffect } from 'react';
import { View, Text, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { commonStyles, colors } from '../../styles/commonStyles';
import { useLocation } from '../../hooks/useLocation';
import { useCompass } from '../../hooks/useCompass';
import { calculateQiblaDirection } from '../../utils/qiblaCalculation';
import Icon from '../../components/Icon';
import Svg, { Circle, Line, Text as SvgText } from 'react-native-svg';
import MiniPlayer from '../../components/MiniPlayer';

const { width } = Dimensions.get('window');
const COMPASS_SIZE = width * 0.8;

export default function QiblaScreen() {
  const { location, loading, error } = useLocation();
  const { heading, isAvailable } = useCompass();
  const [qiblaDirection, setQiblaDirection] = useState<{ bearing: number; distance: number } | null>(null);

  useEffect(() => {
    if (location) {
      const direction = calculateQiblaDirection(location.latitude, location.longitude);
      setQiblaDirection(direction);
      console.log('Qibla direction calculated:', direction);
    }
  }, [location]);

  if (loading) {
    return (
      <SafeAreaView style={commonStyles.container}>
        <View style={[commonStyles.container, { justifyContent: 'center', alignItems: 'center' }]}>
          <Text style={commonStyles.text}>Getting your location...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={commonStyles.container}>
        <View style={[commonStyles.container, { justifyContent: 'center', alignItems: 'center' }]}>
          <Text style={commonStyles.text}>Error: {error}</Text>
          <Text style={[commonStyles.text, { marginTop: 10 }]}>Please enable location services</Text>
        </View>
      </SafeAreaView>
    );
  }

  const qiblaAngle = qiblaDirection ? qiblaDirection.bearing - heading : 0;

  return (
    <SafeAreaView style={commonStyles.container}>
      {/* Header */}
      <View style={commonStyles.header}>
        <Text style={commonStyles.headerTitle}>Qibla Direction</Text>
      </View>

      <View style={styles.container}>
        {/* Info Section */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>Direction to Kaaba</Text>
          <Text style={styles.infoSubtitle}>Mecca, Saudi Arabia</Text>
          
          {qiblaDirection && (
            <View style={styles.distanceInfo}>
              <Text style={styles.distanceText}>
                {Math.round(qiblaDirection.distance)} km away
              </Text>
              <Text style={styles.bearingText}>
                {Math.round(qiblaDirection.bearing)}° from North
              </Text>
            </View>
          )}
        </View>

        {/* Compass */}
        <View style={styles.compassContainer}>
          <View style={styles.compass}>
            <Svg width={COMPASS_SIZE} height={COMPASS_SIZE}>
              {/* Outer circle */}
              <Circle
                cx={COMPASS_SIZE / 2}
                cy={COMPASS_SIZE / 2}
                r={COMPASS_SIZE / 2 - 10}
                fill="none"
                stroke={colors.border}
                strokeWidth="2"
              />
              
              {/* Inner circle */}
              <Circle
                cx={COMPASS_SIZE / 2}
                cy={COMPASS_SIZE / 2}
                r={COMPASS_SIZE / 2 - 40}
                fill="none"
                stroke={colors.border}
                strokeWidth="1"
              />

              {/* North indicator */}
              <Line
                x1={COMPASS_SIZE / 2}
                y1={20}
                x2={COMPASS_SIZE / 2}
                y2={50}
                stroke={colors.primary}
                strokeWidth="3"
              />
              
              <SvgText
                x={COMPASS_SIZE / 2}
                y={15}
                fontSize="16"
                fontWeight="bold"
                textAnchor="middle"
                fill={colors.primary}
              >
                N
              </SvgText>

              {/* Qibla direction arrow */}
              {qiblaDirection && (
                <>
                  <Line
                    x1={COMPASS_SIZE / 2}
                    y1={COMPASS_SIZE / 2}
                    x2={COMPASS_SIZE / 2 + (COMPASS_SIZE / 2 - 60) * Math.sin((qiblaAngle * Math.PI) / 180)}
                    y2={COMPASS_SIZE / 2 - (COMPASS_SIZE / 2 - 60) * Math.cos((qiblaAngle * Math.PI) / 180)}
                    stroke={colors.accent}
                    strokeWidth="4"
                    markerEnd="url(#arrowhead)"
                  />
                </>
              )}
            </Svg>

            {/* Center dot */}
            <View style={styles.centerDot} />
            
            {/* Kaaba icon in center */}
            <View style={styles.centerIcon}>
              <Icon name="business" size={24} color={colors.primary} />
            </View>
          </View>
        </View>

        {/* Instructions */}
        <View style={styles.instructionsSection}>
          <Text style={styles.instructionsTitle}>How to use:</Text>
          <Text style={styles.instructionsText}>
            • Hold your device flat{'\n'}
            • The golden arrow points toward Mecca{'\n'}
            • Align yourself with the arrow for prayer
          </Text>
          
          {!isAvailable && (
            <View style={styles.warningBox}>
              <Icon name="warning" size={20} color={colors.accent} />
              <Text style={styles.warningText}>
                Compass not available on this device
              </Text>
            </View>
          )}
        </View>

        {/* Note about maps */}
        <View style={styles.mapNote}>
          <Text style={styles.mapNoteText}>
            Note: Interactive maps are not supported in Natively at this time. 
            The compass above shows the direction to Mecca from your current location.
          </Text>
        </View>
      </View>
      
      <MiniPlayer />
    </SafeAreaView>
  );
}

const styles = {
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
  },
  infoSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  infoTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  infoSubtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 16,
  },
  distanceInfo: {
    alignItems: 'center',
  },
  distanceText: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: 4,
  },
  bearingText: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  compassContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  compass: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerDot: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
    top: COMPASS_SIZE / 2 - 4,
    left: COMPASS_SIZE / 2 - 4,
  },
  centerIcon: {
    position: 'absolute',
    top: COMPASS_SIZE / 2 - 12,
    left: COMPASS_SIZE / 2 - 12,
  },
  instructionsSection: {
    backgroundColor: colors.backgroundAlt,
    padding: 20,
    borderRadius: 12,
    width: '100%',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  instructionsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 12,
  },
  instructionsText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  warningBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
  },
  warningText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginLeft: 8,
  },
  mapNote: {
    backgroundColor: colors.background,
    padding: 16,
    borderRadius: 8,
    width: '100%',
  },
  mapNoteText: {
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 16,
  },
};
