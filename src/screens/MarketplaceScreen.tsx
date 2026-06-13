import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { theme } from '../utils/theme';
import { Button } from '../components/Button';
import { ListingCard } from '../components/ListingCard';
import { apiClient } from '../services/api';

export interface Listing {
  id: string;
  title: string;
  price: number;
  description: string;
}

export const MarketplaceScreen = ({ navigation }: any) => {
  const [listings, setListings] = useState<Listing[]>([]);

  useEffect(() => {
    fetchListings();
  }, []);

  const fetchListings = async () => {
    try {
      const response = await apiClient.get('/listings');
      setListings(response.data);
    } catch (error) {
      console.error('Erreur chargement annonces');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.kicker}>Vente et achat</Text>
        <Text style={styles.title}>Marketplace</Text>
        <Text style={styles.subtitle}>Découvrez des annonces agricoles claires, modernes et faciles à parcourir.</Text>
      </View>
      <FlatList
        data={listings}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <ListingCard listing={item} onPress={() => navigation.navigate('ListingDetail', { id: item.id })} />
        )}
        contentContainerStyle={styles.list}
        ListFooterComponent={<View style={styles.footer}><Button title="Créer une annonce" onPress={() => navigation.navigate('CreateListing')} /></View>}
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
