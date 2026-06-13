import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert } from 'react-native';
import { Button } from '../components/Button';
import { theme } from '../utils/theme';
import { apiClient } from '../services/api';

export const CreateListing = ({ navigation }: any) => {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!title || !price || !description) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    setLoading(true);
    try {
      await apiClient.post('/listings', { title, price: Number(price), description });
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
        <Text style={styles.kicker}>Marché</Text>
        <Text style={styles.title}>Nouvelle Annonce</Text>
        <Text style={styles.subtitle}>Présentez votre offre dans une fiche claire et rassurante.</Text>
        <TextInput
          style={styles.input}
          placeholder="Titre"
          placeholderTextColor={theme.colors.text.tertiary}
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={styles.input}
          placeholder="Prix (FCFA)"
          placeholderTextColor={theme.colors.text.tertiary}
          value={price}
          onChangeText={setPrice}
          keyboardType="numeric"
        />
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Description"
          placeholderTextColor={theme.colors.text.tertiary}
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={4}
        />
        <Button title="Publier l'annonce" onPress={handleSave} loading={loading} />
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
    color: theme.colors.primary,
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
    height: 100,
    textAlignVertical: 'top',
  },
});
