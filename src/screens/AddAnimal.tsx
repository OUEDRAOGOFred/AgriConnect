import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert } from 'react-native';
import { useDispatch } from 'react-redux';
import { addAnimal } from '../store/trackingSlice';
import { Button } from '../components/Button';
import { theme } from '../utils/theme';
import NetInfo from '@react-native-community/netinfo';
import { apiClient } from '../services/api';

export const AddAnimal = ({ navigation }: any) => {
  const [name, setName] = useState('');
  const [species, setSpecies] = useState('');
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const handleSave = async () => {
    if (!name || !species) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    setLoading(true);
    const tempId = `temp_${Date.now()}`;
    const newAnimal = { id: tempId, name, species, synced: false };

    const netInfo = await NetInfo.fetch();
    if (netInfo.isConnected) {
      try {
        await apiClient.post('/animals', newAnimal);
        dispatch(addAnimal({ ...newAnimal, synced: true }));
        navigation.goBack();
      } catch (error) {
        dispatch(addAnimal(newAnimal));
        navigation.goBack();
      }
    } else {
      dispatch(addAnimal(newAnimal));
      navigation.goBack();
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.kicker}>Suivi</Text>
        <Text style={styles.title}>Nouvel Animal</Text>
        <Text style={styles.subtitle}>Ajoutez un animal dans une fiche simple, lisible et soignée.</Text>
        <TextInput
          style={styles.input}
          placeholder="Nom / Identifiant"
          placeholderTextColor={theme.colors.text.tertiary}
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Espèce"
          placeholderTextColor={theme.colors.text.tertiary}
          value={species}
          onChangeText={setSpecies}
        />
        <Button title="Enregistrer" onPress={handleSave} loading={loading} />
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
});
