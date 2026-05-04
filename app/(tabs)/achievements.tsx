import React from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { Colors, Typography } from '../../constants/Colors';
import { Badge } from '../../components/Badge';
import { AchievementsList } from '../../constants/MockData';
import { useGame } from '../../context/GameContext';
import { Card } from '../../components/Card';

export default function AchievementsScreen() {
  const { unlockedAchievements } = useGame();

  const total = AchievementsList.length;
  const unlocked = unlockedAchievements.length;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Conquistas</Text>
      <Text style={styles.subtitle}>Desbloqueie medalhas ao completar missões.</Text>

      <Card style={styles.statsCard}>
        <Text style={styles.statsText}>Progresso: {unlocked}/{total}</Text>
      </Card>

      <View style={styles.grid}>
        {AchievementsList.map((achievement) => {
          const isUnlocked = unlockedAchievements.includes(achievement.id);
          return (
            <Badge 
              key={achievement.id}
              icon={achievement.icon as any}
              title={achievement.title}
              isUnlocked={isUnlocked}
            />
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    ...Typography.h1,
    marginBottom: 10,
  },
  subtitle: {
    ...Typography.body,
    marginBottom: 20,
  },
  statsCard: {
    alignItems: 'center',
    marginBottom: 20,
  },
  statsText: {
    ...Typography.h3,
    color: Colors.accent,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
});
