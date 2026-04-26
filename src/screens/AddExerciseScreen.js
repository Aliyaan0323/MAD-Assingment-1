import { useState } from 'react';
import { Alert, Pressable, SafeAreaView, Text, TextInput } from 'react-native';
import { styles } from '../styles/appStyles';

export default function AddExerciseScreen({ navigation, onAddExercise }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const saveExercise = () => {
    if (!name.trim() || !description.trim()) {
      Alert.alert('Missing details', 'Please enter a name and description.');
      return;
    }

    onAddExercise({
      name: name.trim(),
      description: description.trim(),
      imageUrl:
        imageUrl.trim() ||
        'https://images.pexels.com/photos/6740754/pexels-photo-6740754.jpeg?auto=compress&cs=tinysrgb&w=800',
    });

    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.title}>Create a Custom Exercise</Text>
      <TextInput
        style={styles.input}
        placeholder="Exercise name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={[styles.input, styles.multilineInput]}
        placeholder="Short description"
        multiline
        value={description}
        onChangeText={setDescription}
      />
      <TextInput
        style={styles.input}
        placeholder="Image URL (optional)"
        value={imageUrl}
        onChangeText={setImageUrl}
      />
      <Pressable style={styles.primaryButton} onPress={saveExercise}>
        <Text style={styles.buttonText}>Save Exercise</Text>
      </Pressable>
    </SafeAreaView>
  );
}
