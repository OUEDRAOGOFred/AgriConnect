import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { theme } from '../utils/theme';
import { socketService } from '../services/socket';
import { apiClient } from '../services/api';

export interface Conversation {
  id: string;
  participantName: string;
  lastMessage: string;
}

export const MessagesScreen = ({ navigation }: any) => {
  const [conversations, setConversations] = useState<Conversation[]>([]);

  useEffect(() => {
    fetchConversations();
    socketService.connect();
    
    return () => {
      socketService.disconnect();
    };
  }, []);

  const fetchConversations = async () => {
    try {
      const response = await apiClient.get('/messages/conversations');
      setConversations(response.data);
    } catch (error) {
      console.error('Erreur chargement conversations');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.kicker}>Conversation</Text>
        <Text style={styles.title}>Messagerie</Text>
        <Text style={styles.subtitle}>Retrouvez vos conversations dans un espace plus lisible et plus premium.</Text>
      </View>
      <FlatList
        data={conversations}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Chat', { id: item.id })}>
            <Text style={styles.name}>{item.participantName}</Text>
            <Text style={styles.preview} numberOfLines={1}>{item.lastMessage}</Text>
          </TouchableOpacity>
        )}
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
  card: {
    backgroundColor: theme.colors.background.surface,
    padding: 18,
    borderRadius: theme.layout.radius.lg,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.card,
  },
  name: {
    fontFamily: theme.fonts.heading,
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.text.main,
  },
  preview: {
    fontFamily: theme.fonts.body,
    fontSize: 14,
    lineHeight: 20,
    color: theme.colors.text.secondary,
    marginTop: 4,
  },
});
