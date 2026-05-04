import React from 'react';
import { StyleSheet, View, Text, ScrollView, Image } from 'react-native';
import { Colors, Typography } from '../../constants/Colors';
import { Card } from '../../components/Card';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { MockLeaderboard } from '../../constants/MockData';
import { useGame } from '../../context/GameContext';

export default function RankingScreen() {
  const { xp } = useGame();
  
  // Clone and update player's score
  const currentLeaderboard = [...MockLeaderboard].map(player => {
    if (player.id === '2') {
      return { ...player, xp: xp };
    }
    return player;
  }).sort((a, b) => b.xp - a.xp);

  // Update ranks
  currentLeaderboard.forEach((player, index) => {
    player.rank = index + 1;
  });

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Ranking Global</Text>
      <Text style={styles.subtitle}>Compare seu progresso com outros estudantes.</Text>

      <View style={styles.podiumContainer}>
        {/* Simple podium could be added here, for now a list */}
      </View>

      {currentLeaderboard.map((player) => (
        <Card 
          key={player.id} 
          variant={player.id === '2' ? 'highlight' : 'default'}
          style={styles.playerCard}
        >
          <View style={styles.rankContainer}>
            <Text style={styles.rankText}>#{player.rank}</Text>
          </View>
          
          <View style={styles.avatarContainer}>
            <MaterialCommunityIcons name={player.avatar as any} size={40} color={Colors.textPrimary} />
          </View>
          
          <View style={styles.playerInfo}>
            <Text style={styles.playerName}>{player.name}</Text>
            <Text style={styles.playerXp}>{player.xp} XP</Text>
          </View>
          
          {player.rank === 1 && (
            <MaterialCommunityIcons name="crown" size={28} color="#FFD700" />
          )}
        </Card>
      ))}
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
  podiumContainer: {
    marginBottom: 20,
  },
  playerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    marginBottom: 10,
  },
  rankContainer: {
    width: 40,
    alignItems: 'center',
  },
  rankText: {
    ...Typography.h2,
    color: Colors.textMuted,
  },
  avatarContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.surfaceHighlight,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 15,
  },
  playerInfo: {
    flex: 1,
  },
  playerName: {
    ...Typography.h3,
  },
  playerXp: {
    ...Typography.bodySmall,
    color: Colors.accent,
    fontWeight: 'bold',
  },
});
