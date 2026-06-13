import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { AnimalCard } from '../components/AnimalCard';
import { Button } from '../components/Button';
import { theme } from '../utils/theme';
import NetInfo from '@react-native-community/netinfo';
import { apiClient } from '../services/api';
import { syncAnimalSuccess } from '../store/trackingSlice';

export const TrackingScreen = ({ navigation }: any) => {
  const animals = useSelector((state: RootState) => state.tracking.animals);
  const dispatch = useDispatch();

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      if (state.isConnected) {
        syncOfflineData();
      }
    });
    return () => unsubscribe();
  }, [animals]);

  const syncOfflineData = async () => {
    const unsynced = animals.filter(a => !a.synced);
    for (const animal of unsynced) {
      try {
        await apiClient.post('/animals', animal);
        dispatch(syncAnimalSuccess(animal.id));
      } catch (error) {
        console.error('Failed to sync animal', animal.id);
      }
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.kicker}>Gestion terrain</Text>
        <Text style={styles.title}>Suivi Troupeau</Text>
        <Text style={styles.subtitle}>Suivez vos animaux avec un affichage clair, robuste et prêt pour le terrain.</Text>
      </View>
      <FlatList
        data={animals}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <AnimalCard animal={item} onPress={() => navigation.navigate('AnimalDetail', { id: item.id })} />}
        contentContainerStyle={styles.list}
        ListFooterComponent={<View style={styles.footer}><Button title="Ajouter un animal" onPress={() => navigation.navigate('AddAnimal')} /></View>}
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
    color: theme.colors.primary,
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
