import { Image, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../styles/appStyles';

export default function ExerciseDetailScreen({
  route,
  exercises,
  onToggleCompleted,
}) {
  const { exerciseId } = route.params;
  const exercise = exercises.find((item) => item.id === exerciseId);

  if (!exercise) {
    return (
      <View style={styles.centered}>
        <Text style={styles.title}>Exercise not found.</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <Image source={{ uri: exercise.imageUrl }} style={styles.exerciseImage} />
      <Text style={styles.title}>{exercise.name}</Text>
      <Text style={styles.detailText}>{exercise.description}</Text>
      <Pressable
        style={[styles.primaryButton, exercise.completed && styles.doneButton]}
        onPress={() => onToggleCompleted(exercise.id)}
      >
        <Text style={styles.buttonText}>
          {exercise.completed ? 'Completed' : 'Mark as Completed'}
        </Text>
      </Pressable>
    </SafeAreaView>
  );
}
