import { StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Colors, Typography } from '../../constants/Colors';
import { useGame } from '../../context/GameContext';
import { ProgressBar } from '../../components/ProgressBar';
import { Card } from '../../components/Card';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function DashboardScreen() {
  const { xp, level, resetProgress } = useGame();
  
  const xpNeeded = level * 500;
  const progress = xp / xpNeeded;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.greeting}>Olá, Plantonista!</Text>
      <Text style={styles.subtitle}>Pronto para salvar vidas hoje?</Text>

      <Card variant="highlight" style={styles.levelCard}>
        <View style={styles.levelHeader}>
          <Text style={styles.levelText}>Nível {level}</Text>
          <MaterialCommunityIcons name="star-circle" size={32} color={Colors.textPrimary} />
        </View>
        <Text style={styles.xpText}>{xp} / {xpNeeded} XP</Text>
        <ProgressBar progress={progress} height={12} />
      </Card>

      <Text style={styles.sectionTitle}>Acesso Rápido</Text>
      <View style={styles.grid}>
        <TouchableOpacity style={styles.gridItem} onPress={() => router.push('/(tabs)/learn')}>
          <Card>
            <MaterialCommunityIcons name="book-open-variant" size={40} color={Colors.primary} />
            <Text style={styles.gridItemText}>Módulos</Text>
          </Card>
        </TouchableOpacity>

        <TouchableOpacity style={styles.gridItem} onPress={() => router.push('/(tabs)/ranking')}>
          <Card>
            <MaterialCommunityIcons name="trophy" size={40} color={Colors.accent} />
            <Text style={styles.gridItemText}>Ranking</Text>
          </Card>
        </TouchableOpacity>
      </View>

      <Card variant="danger" style={styles.alertCard}>
        <View style={styles.alertHeader}>
          <MaterialCommunityIcons name="alert-decagram" size={24} color={Colors.textPrimary} />
          <Text style={styles.alertTitle}>Missão Diária</Text>
        </View>
        <Text style={styles.alertText}>Revisar o protocolo MONA para ganhar +150 XP extra!</Text>
        <TouchableOpacity style={styles.alertButton} onPress={() => router.push('/(tabs)/learn')}>
          <Text style={styles.alertButtonText}>Começar Missão</Text>
        </TouchableOpacity>
      </Card>

      {/* Temporary Reset Button for testing */}
      <TouchableOpacity onPress={resetProgress} style={{marginTop: 40, alignItems: 'center'}}>
        <Text style={{color: Colors.textMuted}}>Resetar Progresso</Text>
      </TouchableOpacity>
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
  greeting: {
    ...Typography.h1,
    marginTop: 20,
  },
  subtitle: {
    ...Typography.body,
    marginBottom: 20,
  },
  levelCard: {
    marginBottom: 30,
  },
  levelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  levelText: {
    ...Typography.h2,
  },
  xpText: {
    ...Typography.bodySmall,
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  sectionTitle: {
    ...Typography.h3,
    marginBottom: 15,
  },
  grid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  gridItem: {
    flex: 1,
    marginHorizontal: 5,
  },
  gridItemText: {
    ...Typography.body,
    marginTop: 10,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  alertCard: {
    padding: 20,
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  alertTitle: {
    ...Typography.h3,
    marginLeft: 10,
  },
  alertText: {
    ...Typography.body,
    color: Colors.textPrimary,
    marginBottom: 15,
  },
  alertButton: {
    backgroundColor: Colors.background,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  alertButtonText: {
    color: Colors.textPrimary,
    fontWeight: 'bold',
  },
});
