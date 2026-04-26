import { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  Text,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../styles/appStyles';

export default function QuotesScreen() {
  const [quote, setQuote] = useState('Tap the button to load a quote.');
  const [author, setAuthor] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchQuote = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://dummyjson.com/quotes/random');
      const data = await response.json();
      setQuote(data.quote || 'Stay active and keep moving!');
      setAuthor(data.author || 'Unknown');
    } catch (error) {
      setQuote('You are stronger than you think. Keep going!');
      setAuthor('Fitness Tracker');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.title}>Motivational Quotes</Text>
      <Text style={styles.quoteText}>"{quote}"</Text>
      {!!author && <Text style={styles.authorText}>- {author}</Text>}
      <Pressable style={styles.primaryButton} onPress={fetchQuote}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Get New Quote</Text>
        )}
      </Pressable>
    </SafeAreaView>
  );
}
