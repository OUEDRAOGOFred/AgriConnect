import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { theme } from '../utils/theme';
import { Button } from '../components/Button';
import { TopicCard } from '../components/TopicCard';
import { apiClient } from '../services/api';

export interface Topic {
  id: string;
  title: string;
  author: string;
  category: string;
  repliesCount: number;
}

export const ForumScreen = ({ navigation }: any) => {
  const [topics, setTopics] = useState<Topic[]>([]);

  useEffect(() => {
    fetchTopics();
  }, []);

  const fetchTopics = async () => {
    try {
      const response = await apiClient.get('/forum/topics');
      setTopics(response.data);
    } catch (error) {
      console.error('Erreur chargement forum');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.kicker}>Communauté</Text>
        <Text style={styles.title}>Forum</Text>
        <Text style={styles.subtitle}>Posez des questions, partagez vos retours et faites vivre les échanges agricoles.</Text>
      </View>
      <FlatList
        data={topics}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TopicCard topic={item} onPress={() => navigation.navigate('TopicDetail', { id: item.id })} />
        )}
        contentContainerStyle={styles.list}
        ListFooterComponent={<View style={styles.footer}><Button title="Créer un sujet" onPress={() => navigation.navigate('CreateTopic')} /></View>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
    backgroundColor: 'transparent',
  },
  hero: {
    marginBottom: 18,
    padding: 20,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.72)',
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.card,
  },
  kicker: {
    fontFamily: theme.fonts.body,
    fontSize: 12,
    letterSpacing: 1,
    textTransform: 'uppercase',
    fontWeight: '700',
    color: theme.colors.secondary,
    marginBottom: 8,
  },
  title: {
    fontFamily: theme.fonts.heading,
    fontSize: 30,
    fontWeight: '700',
    color: theme.colors.text.main,
    lineHeight: 36,
  },
  subtitle: {
    fontFamily: theme.fonts.body,
    fontSize: 15,
    lineHeight: 22,
    color: theme.colors.text.secondary,
    marginTop: 8,
  },
  list: {
    paddingBottom: 120,
  },
  footer: {
    marginTop: 10,
  },
});
