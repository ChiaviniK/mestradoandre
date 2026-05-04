import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors, Typography } from '../constants/Colors';
import { LinearGradient } from 'expo-linear-gradient';

interface BadgeProps {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  title: string;
  isUnlocked: boolean;
}

export const Badge = ({ icon, title, isUnlocked }: BadgeProps) => {
  return (
    <View style={styles.container}>
      <View style={[styles.iconContainer, !isUnlocked && styles.lockedContainer]}>
        {isUnlocked ? (
          <LinearGradient
            colors={Colors.xpGradient}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
        ) : null}
        <MaterialCommunityIcons 
          name={icon} 
          size={32} 
          color={isUnlocked ? Colors.textPrimary : Colors.surfaceHighlight} 
        />
      </View>
      <Text style={[styles.title, !isUnlocked && styles.lockedText, { textAlign: 'center' }]} numberOfLines={2}>
        {title}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: 100,
    margin: 8,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    overflow: 'hidden',
    backgroundColor: Colors.surfaceHighlight, // Fallback for unlocked if gradient fails, but gradient covers it
    borderWidth: 2,
    borderColor: Colors.accent,
  },
  lockedContainer: {
    backgroundColor: Colors.background,
    borderColor: Colors.surfaceHighlight,
  },
  title: {
    ...Typography.bodySmall,
    color: Colors.textPrimary,
    fontWeight: 'bold',
  },
  lockedText: {
    color: Colors.textMuted,
  },
});
