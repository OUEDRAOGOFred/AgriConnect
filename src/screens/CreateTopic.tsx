import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert } from 'react-native';
import { Button } from '../components/Button';
import { theme } from '../utils/theme';
import { apiClient } from '../services/api';

export const CreateTopic = ({ navigation }: any) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!title || !content) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    setLoading(true);
    try {
      await apiClient.post('/forum/topics', { title, content, category: 'Général' });
      navigation.goBack();
    } catch (error) {
      Alert.alert('Erreur', 'Création échouée');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.kicker}>Forum</Text>
        <Text style={styles.title}>Nouveau Sujet</Text>
        <Text style={styles.subtitle}>Lancez une discussion claire et utile pour la communauté.</Text>
        <TextInput
          style={styles.input}
          placeholder="Titre"
          placeholderTextColor={theme.colors.text.tertiary}
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Contenu"
          placeholderTextColor={theme.colors.text.tertiary}
          value={content}
          onChangeText={setContent}
          multiline
          numberOfLines={6}
        />
        <Button title="Publier" onPress={handleSave} loading={loading} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: 'transparent',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 28,
    padding: 20,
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
    fontSize: 28,
    fontWeight: '700',
    color: theme.colors.text.main,
    lineHeight: 34,
  },
  subtitle: {
    fontFamily: theme.fonts.body,
    fontSize: 15,
    lineHeight: 22,
    color: theme.colors.text.secondary,
    marginTop: 8,
    marginBottom: 18,
  },
  input: {
    backgroundColor: theme.colors.background.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    fontFamily: theme.fonts.body,
    color: theme.colors.text.main,
    fontSize: 16,
  },
  textArea: {
    height: 150,
    textAlignVertical: 'top',
  },
});
