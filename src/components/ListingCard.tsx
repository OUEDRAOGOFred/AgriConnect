import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { theme } from '../utils/theme';
import { Listing } from '../screens/MarketplaceScreen';
import { Icon } from './Icon';

interface ListingCardProps {
  listing: Listing;
  onPress: () => void;
}

export const ListingCard: React.FC<ListingCardProps> = ({ listing, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.header}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Annonce</Text>
        </View>
        <Icon path="M9 5l7 7-7 7" color={theme.colors.primary} size={18} />
      </View>
      <Text style={styles.title}>{listing.title}</Text>
      <Text style={styles.description} numberOfLines={2}>{listing.description}</Text>
      <View style={styles.footer}>
        <Text style={styles.price}>{listing.price}</Text>
        <Text style={styles.currency}>FCFA</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.background.surface,
    borderRadius: theme.layout.radius.lg,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.card,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  badge: {
    backgroundColor: 'rgba(31, 111, 91, 0.10)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  badgeText: {
    fontFamily: theme.fonts.body,
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.primary,
  },
  title: {
    fontFamily: theme.fonts.heading,
    fontSize: 22,
    fontWeight: '700',
    color: theme.colors.text.main,
    marginBottom: 8,
    lineHeight: 28,
  },
  description: {
    fontFamily: theme.fonts.body,
    fontSize: 14,
    lineHeight: 20,
    color: theme.colors.text.secondary,
    marginBottom: 16,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  price: {
    fontFamily: theme.fonts.heading,
    fontSize: 20,
    fontWeight: '700',
    color: theme.colors.secondary,
  },
  currency: {
    fontFamily: theme.fonts.body,
    fontSize: 13,
    fontWeight: '700',
    color: theme.colors.text.secondary,
    marginLeft: 6,
  },
});
