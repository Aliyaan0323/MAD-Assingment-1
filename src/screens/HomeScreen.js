import { FlatList, Pressable, SafeAreaView, Text, View } from 'react-native';
import { styles } from '../styles/appStyles';

export default function HomeScreen({ navigation, exercises, onToggleCompleted }) {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Today&apos;s Exercises</Text>
        <View style={styles.headerButtons}>
          <Pressable
            style={styles.smallButton}
            onPress={() => navigation.navigate('Quotes')}
          >
            <Text style={styles.buttonText}>Quotes</Text>
          </Pressable>
          <Pressable
            style={styles.smallButton}
            onPress={() => navigation.navigate('Completed')}
          >
            <Text style={styles.buttonText}>Completed</Text>
          </Pressable>
        </View>
      </View>

      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <Pressable
            style={styles.exerciseCard}
            onPress={() =>
              navigation.navigate('Exercise Detail', { exerciseId: item.id })
            }
          >
            <View style={styles.row}>
              <Text style={styles.exerciseName}>{item.name}</Text>
              <Pressable
                style={[
                  styles.completeBadge,
                  item.completed && styles.completeBadgeDone,
                ]}
                onPress={() => onToggleCompleted(item.id)}
              >
                <Text style={styles.badgeText}>
                  {item.completed ? 'Done' : 'Mark Done'}
                </Text>
              </Pressable>
            </View>
            <Text style={styles.exerciseDescription} numberOfLines={2}>
              {item.description}
            </Text>
          </Pressable>
        )}
      />

      <Pressable
        style={styles.primaryButton}
        onPress={() => navigation.navigate('Add Exercise')}
      >
        <Text style={styles.buttonText}>+ Add Custom Exercise</Text>
      </Pressable>
    </SafeAreaView>
  );
}
