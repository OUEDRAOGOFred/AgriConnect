import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { theme } from '../utils/theme';
import { apiClient } from '../services/api';
import { Topic } from './ForumScreen';

export const TopicDetail = ({ route }: any) => {
  const { id } = route.params;
  const [topic, setTopic] = useState<Topic | null>(null);

  useEffect(() => {
    const fetchTopic = async () => {
      try {
        const response = await apiClient.get(`/forum/topics/${id}`);
        setTopic(response.data);
      } catch (error) {
        console.error('Erreur chargement sujet');
      }
    };
    fetchTopic();
  }, [id]);

  if (!topic) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.kicker}>Discussion</Text>
        <Text style={styles.title}>{topic.title}</Text>
        <Text style={styles.author}>Par {topic.author}</Text>
        <View style={styles.contentCard}>
          <Text style={styles.text}>Contenu du sujet à charger depuis l'API...</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: 'transparent',
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.92)',
    padding: 20,
    borderRadius: 28,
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
    marginBottom: 8,
    lineHeight: 36,
  },
  author: {
    fontFamily: theme.fonts.body,
    fontSize: 14,
    fontWeight: '700',
    color: theme.colors.text.tertiary,
    marginBottom: 18,
  },
  contentCard: {
    backgroundColor: theme.colors.background.elevated,
    padding: 16,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  text: {
    fontFamily: theme.fonts.body,
    fontSize: 16,
    lineHeight: 24,
    color: theme.colors.text.main,
  },
});
