import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Colors, Typography } from '../../constants/Colors';
import { Card } from '../../components/Card';
import { MockModules } from '../../constants/MockData';
import { useGame } from '../../context/GameContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function QuizScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const moduleData = MockModules.find(m => m.id === id);
  const { addXp, unlockAchievement, completeModule } = useGame();

  const [currentStep, setCurrentStep] = useState<'content' | 'quiz' | 'result'>('content');
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  if (!moduleData) {
    return (
      <View style={styles.container}>
        <Text style={{color: 'white'}}>Módulo não encontrado.</Text>
      </View>
    );
  }

  const handleAnswer = () => {
    if (selectedOption === null) return;
    
    const isCorrect = selectedOption === moduleData.quiz[0].correctAnswerIndex;
    
    if (isCorrect) {
      addXp(moduleData.xpReward);
      completeModule(moduleData.id);
      
      // Unlock achievements based on module
      if (moduleData.id === 'mod1') unlockAchievement('a1');
      if (moduleData.id === 'mod2') unlockAchievement('a2');
      if (moduleData.id === 'mod3') unlockAchievement('a3');

      Alert.alert('Resposta Certa!', `Você ganhou +${moduleData.xpReward} XP!`, [
        { text: 'OK', onPress: () => router.back() }
      ]);
    } else {
      Alert.alert('Incorreto', moduleData.quiz[0].explanation);
      setSelectedOption(null);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{moduleData.title}</Text>
      
      {currentStep === 'content' && (
        <View>
          <Card style={styles.textCard}>
            <Text style={styles.textContent}>{moduleData.content}</Text>
          </Card>
          
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => setCurrentStep('quiz')}
          >
            <Text style={styles.actionButtonText}>Fazer o Quiz</Text>
            <MaterialCommunityIcons name="arrow-right" size={20} color={Colors.textPrimary} />
          </TouchableOpacity>
        </View>
      )}

      {currentStep === 'quiz' && (
        <View>
          <Text style={styles.questionText}>{moduleData.quiz[0].question}</Text>
          
          {moduleData.quiz[0].options.map((option, index) => (
            <TouchableOpacity 
              key={index}
              onPress={() => setSelectedOption(index)}
            >
              <Card 
                style={[
                  styles.optionCard, 
                  selectedOption === index && styles.selectedOptionCard
                ]}
              >
                <Text style={styles.optionText}>{option}</Text>
              </Card>
            </TouchableOpacity>
          ))}

          <TouchableOpacity 
            style={[styles.actionButton, selectedOption === null && styles.disabledButton]}
            onPress={handleAnswer}
            disabled={selectedOption === null}
          >
            <Text style={styles.actionButtonText}>Confirmar Resposta</Text>
          </TouchableOpacity>
        </View>
      )}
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
    ...Typography.h2,
    marginBottom: 20,
  },
  textCard: {
    padding: 20,
    marginBottom: 20,
  },
  textContent: {
    ...Typography.body,
    lineHeight: 24,
  },
  actionButton: {
    backgroundColor: Colors.primary,
    padding: 15,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  disabledButton: {
    backgroundColor: Colors.surfaceHighlight,
  },
  actionButtonText: {
    color: Colors.background,
    fontWeight: 'bold',
    fontSize: 16,
    marginRight: 10,
  },
  questionText: {
    ...Typography.h3,
    marginBottom: 20,
  },
  optionCard: {
    padding: 15,
    marginBottom: 10,
  },
  selectedOptionCard: {
    borderColor: Colors.primary,
    borderWidth: 2,
  },
  optionText: {
    ...Typography.body,
  },
});
