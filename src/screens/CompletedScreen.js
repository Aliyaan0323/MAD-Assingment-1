import { useMemo } from 'react';
import { FlatList, SafeAreaView, Text, View } from 'react-native';
import { styles } from '../styles/appStyles';

export default function CompletedScreen({ exercises }) {
  const completedExercises = useMemo(
    () => exercises.filter((exercise) => exercise.completed),
    [exercises]
  );

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.title}>Completed Exercises</Text>
      {completedExercises.length === 0 ? (
        <Text style={styles.detailText}>No completed exercises yet.</Text>
      ) : (
        <FlatList
          data={completedExercises}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.completedCard}>
              <Text style={styles.exerciseName}>{item.name}</Text>
              <Text style={styles.exerciseDescription} numberOfLines={2}>
                {item.description}
              </Text>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}
