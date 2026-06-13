import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { theme } from '../utils/theme';

export const AnimalDetail = ({ route }: any) => {
  const { id } = route.params;
  const animal = useSelector((state: RootState) =>
    state.tracking.animals.find(a => a.id === id)
  );

  if (!animal) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Animal non trouvé</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.kicker}>Fiche animale</Text>
        <Text style={styles.title}>{animal.name}</Text>
        <Text style={styles.label}>Espèce</Text>
        <Text style={styles.text}>{animal.species}</Text>
        <Text style={styles.label}>Statut de synchronisation</Text>
        <Text style={[styles.status, { color: animal.synced ? theme.colors.status.success : theme.colors.status.warning }]}>
          {animal.synced ? 'Synchronisé' : 'Hors-ligne'}
        </Text>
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
    color: theme.colors.primary,
    marginBottom: 8,
  },
  title: {
    fontFamily: theme.fonts.heading,
    fontSize: 30,
    fontWeight: '700',
    color: theme.colors.text.main,
    marginBottom: 18,
    lineHeight: 36,
  },
  label: {
    fontFamily: theme.fonts.body,
    fontSize: 13,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    fontWeight: '700',
    color: theme.colors.text.secondary,
    marginTop: 16,
    marginBottom: 4,
  },
  text: {
    fontFamily: theme.fonts.body,
    fontSize: 16,
    lineHeight: 24,
    color: theme.colors.text.main,
    marginBottom: 8,
  },
  status: {
    fontFamily: theme.fonts.body,
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
});
