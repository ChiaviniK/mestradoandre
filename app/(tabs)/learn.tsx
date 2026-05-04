import React from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Colors, Typography } from '../../constants/Colors';
import { Card } from '../../components/Card';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { MockModules } from '../../constants/MockData';
import { useGame } from '../../context/GameContext';
import { router } from 'expo-router';

export default function LearnScreen() {
  const { completedModules } = useGame();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Módulos de Estudo</Text>
      <Text style={styles.subtitle}>Escolha um tópico para aprender e ganhar XP.</Text>

      {MockModules.map((module) => {
        const isCompleted = completedModules.includes(module.id);
        
        return (
          <TouchableOpacity 
            key={module.id} 
            onPress={() => router.push(`/quiz/${module.id}` as any)}
          >
            <Card style={[styles.moduleCard, isCompleted && styles.completedCard]}>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons 
                  name={module.icon} 
                  size={32} 
                  color={isCompleted ? Colors.success : Colors.primary} 
                />
              </View>
              <View style={styles.moduleInfo}>
                <Text style={styles.moduleTitle}>{module.title}</Text>
                <Text style={styles.moduleDesc} numberOfLines={2}>{module.description}</Text>
                <View style={styles.xpContainer}>
                  <MaterialCommunityIcons name="star-circle" size={16} color={Colors.accent} />
                  <Text style={styles.xpText}>+{module.xpReward} XP</Text>
                  {isCompleted && (
                    <View style={styles.completedBadge}>
                      <Text style={styles.completedText}>Concluído</Text>
                    </View>
                  )}
                </View>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={24} color={Colors.textMuted} />
            </Card>
          </TouchableOpacity>
        );
      })}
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
  moduleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    padding: 15,
  },
  completedCard: {
    borderColor: Colors.success,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.surfaceHighlight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  moduleInfo: {
    flex: 1,
  },
  moduleTitle: {
    ...Typography.h3,
    marginBottom: 5,
  },
  moduleDesc: {
    ...Typography.bodySmall,
    marginBottom: 8,
  },
  xpContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  xpText: {
    ...Typography.caption,
    color: Colors.accent,
    marginLeft: 5,
    fontWeight: 'bold',
  },
  completedBadge: {
    marginLeft: 10,
    backgroundColor: Colors.success + '20', // transparent green
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  completedText: {
    color: Colors.success,
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  }
});
