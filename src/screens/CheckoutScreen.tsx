import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../utils/theme';
import { Button } from '../components/Button';

export const CheckoutScreen = ({ route, navigation }: any) => {
  const { id } = route.params;

  const handlePayment = () => {
    // Intégration WebView Stripe ou Mobile Money à implémenter
    console.log('Procédure de paiement pour', id);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.kicker}>Paiement sécurisé</Text>
        <Text style={styles.title}>Paiement</Text>
        <Text style={styles.text}>Redirection vers la passerelle de paiement...</Text>
        <View style={styles.footer}>
          <Button title="Confirmer le paiement" onPress={handlePayment} />
        </View>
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
  text: {
    fontFamily: theme.fonts.body,
    fontSize: 16,
    lineHeight: 24,
    color: theme.colors.text.secondary,
  },
  footer: {
    marginTop: 'auto',
    paddingVertical: 16,
  },
});
