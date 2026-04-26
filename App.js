import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AddExerciseScreen from './src/screens/AddExerciseScreen';
import CompletedScreen from './src/screens/CompletedScreen';
import ExerciseDetailScreen from './src/screens/ExerciseDetailScreen';
import HomeScreen from './src/screens/HomeScreen';
import QuotesScreen from './src/screens/QuotesScreen';
import { initialExercises } from './src/data/exercises';

const Stack = createNativeStackNavigator();
const EXERCISES_STORAGE_KEY = 'fitnessTrackerExercises';

const mergeDefaultExercises = (savedExercises) => {
  const savedById = new Map(savedExercises.map((exercise) => [exercise.id, exercise]));
  const mergedDefaults = initialExercises.map((defaultExercise) => {
    const savedExercise = savedById.get(defaultExercise.id);
    return savedExercise
      ? { ...defaultExercise, completed: savedExercise.completed }
      : defaultExercise;
  });

  const customExercises = savedExercises.filter(
    (exercise) => !initialExercises.some((defaultExercise) => defaultExercise.id === exercise.id)
  );

  return [...customExercises, ...mergedDefaults];
};

export default function App() {
  const [exercises, setExercises] = useState(initialExercises);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const loadExercises = async () => {
      try {
        const savedExercises = await AsyncStorage.getItem(EXERCISES_STORAGE_KEY);
        if (savedExercises) {
          const parsedExercises = JSON.parse(savedExercises);
          if (Array.isArray(parsedExercises)) {
            const mergedExercises = mergeDefaultExercises(parsedExercises);
            setExercises(mergedExercises);
            await AsyncStorage.setItem(
              EXERCISES_STORAGE_KEY,
              JSON.stringify(mergedExercises)
            );
          }
        }
      } catch (error) {
        console.warn('Failed to load saved exercises.', error);
      } finally {
        setIsHydrated(true);
      }
    };

    loadExercises();
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    const saveExercises = async () => {
      try {
        await AsyncStorage.setItem(
          EXERCISES_STORAGE_KEY,
          JSON.stringify(exercises)
        );
      } catch (error) {
        console.warn('Failed to save exercises.', error);
      }
    };

    saveExercises();
  }, [exercises, isHydrated]);

  const addExercise = (exerciseData) => {
    const newExercise = {
      id: Date.now().toString(),
      ...exerciseData,
      completed: false,
    };
    setExercises((prev) => [newExercise, ...prev]);
  };
  const toggleCompleted = (exerciseId) => {
    setExercises((prev) =>
      prev.map((exercise) =>
        exercise.id === exerciseId
          ? { ...exercise, completed: !exercise.completed }
          : exercise
      )
    );
  };

  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator>
        <Stack.Screen name="Home">
          {(props) => (
            <HomeScreen
              {...props}
              exercises={exercises}
              onToggleCompleted={toggleCompleted}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="Exercise Detail">
          {(props) => (
            <ExerciseDetailScreen
              {...props}
              exercises={exercises}
              onToggleCompleted={toggleCompleted}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="Add Exercise">
          {(props) => (
            <AddExerciseScreen {...props} onAddExercise={addExercise} />
          )}
        </Stack.Screen>
        <Stack.Screen name="Completed">
          {(props) => <CompletedScreen {...props} exercises={exercises} />}
        </Stack.Screen>
        <Stack.Screen name="Quotes" component={QuotesScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );

  
}
