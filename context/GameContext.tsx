import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MockLeaderboard } from '../constants/MockData';

type GameContextType = {
  xp: number;
  level: number;
  unlockedAchievements: string[];
  addXp: (amount: number) => void;
  unlockAchievement: (id: string) => void;
  completedModules: string[];
  completeModule: (id: string) => void;
  resetProgress: () => void;
};

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider = ({ children }: { children: ReactNode }) => {
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(1);
  const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>([]);
  const [completedModules, setCompletedModules] = useState<string[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const storedXp = await AsyncStorage.getItem('@iam_xp');
      const storedLevel = await AsyncStorage.getItem('@iam_level');
      const storedAchievements = await AsyncStorage.getItem('@iam_achievements');
      const storedModules = await AsyncStorage.getItem('@iam_modules');

      if (storedXp) setXp(parseInt(storedXp, 10));
      if (storedLevel) setLevel(parseInt(storedLevel, 10));
      if (storedAchievements) setUnlockedAchievements(JSON.parse(storedAchievements));
      if (storedModules) setCompletedModules(JSON.parse(storedModules));
    } catch (e) {
      console.error('Failed to load game data', e);
    }
  };

  const saveData = async (newXp: number, newLevel: number, newAchievements: string[], newModules: string[]) => {
    try {
      await AsyncStorage.setItem('@iam_xp', newXp.toString());
      await AsyncStorage.setItem('@iam_level', newLevel.toString());
      await AsyncStorage.setItem('@iam_achievements', JSON.stringify(newAchievements));
      await AsyncStorage.setItem('@iam_modules', JSON.stringify(newModules));
    } catch (e) {
      console.error('Failed to save game data', e);
    }
  };

  const addXp = (amount: number) => {
    setXp((prev) => {
      const newXp = prev + amount;
      let newLevel = level;
      if (newXp >= level * 500) {
        newLevel += 1;
        setLevel(newLevel);
      }
      saveData(newXp, newLevel, unlockedAchievements, completedModules);
      return newXp;
    });
  };

  const unlockAchievement = (id: string) => {
    setUnlockedAchievements((prev) => {
      if (!prev.includes(id)) {
        const newArr = [...prev, id];
        saveData(xp, level, newArr, completedModules);
        return newArr;
      }
      return prev;
    });
  };

  const completeModule = (id: string) => {
    setCompletedModules((prev) => {
      if (!prev.includes(id)) {
        const newArr = [...prev, id];
        saveData(xp, level, unlockedAchievements, newArr);
        return newArr;
      }
      return prev;
    });
  }

  const resetProgress = () => {
    setXp(0);
    setLevel(1);
    setUnlockedAchievements([]);
    setCompletedModules([]);
    saveData(0, 1, [], []);
  }

  return (
    <GameContext.Provider value={{ xp, level, unlockedAchievements, addXp, unlockAchievement, completedModules, completeModule, resetProgress }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
