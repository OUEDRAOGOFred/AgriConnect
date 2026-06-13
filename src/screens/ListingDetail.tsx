import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { theme } from '../utils/theme';
import { Button } from '../components/Button';
import { apiClient } from '../services/api';
import { Listing } from './MarketplaceScreen';

export const ListingDetail = ({ route, navigation }: any) => {
  const { id } = route.params;
  const [listing, setListing] = useState<Listing | null>(null);

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const response = await apiClient.get(`/listings/${id}`);
        setListing(response.data);
      } catch (error) {
        console.error('Erreur chargement annonce');
      }
    };
    fetchListing();
  }, [id]);

  if (!listing) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.kicker}>Annonce premium</Text>
        <Text style={styles.title}>{listing.title}</Text>
        <Text style={styles.price}>{listing.price} FCFA</Text>
        <Text style={styles.description}>{listing.description}</Text>
        <View style={styles.footer}>
          <Button title="Acheter" onPress={() => navigation.navigate('CheckoutScreen', { id: listing.id })} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: theme.colors.background.main,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontFamily: theme.fonts.heading,
    fontSize: 28,
    backgroundColor: 'transparent',
    marginBottom: 8,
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
  },
  price: {
    fontSize: 30,
    fontWeight: '700',
    fontSize: 24,
    lineHeight: 36,
    marginBottom: 16,
  },
  description: {
    fontFamily: theme.fonts.body,
    fontWeight: '700',
    fontSize: 16,
    color: theme.colors.text.secondary,
  },
  footer: {
    marginTop: 'auto',
    paddingVertical: 16,
    lineHeight: 24,
  },
});
