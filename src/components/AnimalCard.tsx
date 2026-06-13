import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { Animal } from '../store/trackingSlice';
import { theme } from '../utils/theme';
import { Icon } from './Icon';

interface AnimalCardProps {
  animal: Animal;
  onPress: () => void;
}

export const AnimalCard: React.FC<AnimalCardProps> = ({ animal, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.info}>
        <Text style={styles.name}>{animal.name}</Text>
        <Text style={styles.species}>{animal.species}</Text>
      </View>
      <View style={styles.status}>
        <View style={[styles.badge, animal.synced ? styles.syncedBadge : styles.pendingBadge]}>
          <Text style={[styles.badgeText, animal.synced ? styles.syncedText : styles.pendingText]}>
            {animal.synced ? 'Synchronisé' : 'Hors-ligne'}
          </Text>
        </View>
        <Icon
          path="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
          color={animal.synced ? theme.colors.status.success : theme.colors.status.warning}
          size={20}
        />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.card,
  },
  info: {
    flex: 1,
  },
  name: {
    fontFamily: theme.fonts.heading,
    fontSize: 22,
    fontWeight: '700',
    color: theme.colors.text.main,
  },
  species: {
    fontFamily: theme.fonts.body,
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text.secondary,
    marginTop: 4,
  },
  status: {
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  badge: {
    marginBottom: 10,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  syncedBadge: {
    backgroundColor: 'rgba(22, 163, 74, 0.10)',
  },
  pendingBadge: {
    backgroundColor: 'rgba(217, 119, 6, 0.12)',
  },
  badgeText: {
    fontFamily: theme.fonts.body,
    fontSize: 12,
    fontWeight: '700',
  },
  syncedText: {
    color: theme.colors.status.success,
  },
  pendingText: {
    color: theme.colors.status.warning,
  },
});
