import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { useDispatch } from 'react-redux';
import { setCredentials } from '../store/authSlice';
import { Button } from '../components/Button';
import { theme } from '../utils/theme';
import { apiClient } from '../services/api';
import { Icon } from '../components/Icon';

export const RegisterScreen = ({ navigation }: any) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const handleRegister = async () => {
    if (!name || !email || !password) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }
    try {
      setLoading(true);
      const response = await apiClient.post('/auth/register', { name, email, password });
      dispatch(setCredentials({ token: response.data.token }));
    } catch (error) {
      Alert.alert('Erreur', 'Inscription échouée');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.headerContainer}>
          <Text style={styles.brandTitle}>Agriconnect</Text>
          <Text style={styles.brandSubtitle}>Créez votre compte pour centraliser le suivi, les ventes et les échanges.</Text>
        </View>

        <Text style={styles.title}>Créer un compte</Text>
        <Text style={styles.helperText}>Rejoignez l’espace de gestion agricole pensé pour aller droit à l’essentiel.</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Nom complet"
          placeholderTextColor={theme.colors.text.tertiary}
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor={theme.colors.text.tertiary}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="Mot de passe"
          placeholderTextColor={theme.colors.text.tertiary}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        
        <Button title="S'inscrire" onPress={handleRegister} loading={loading} />

        <View style={styles.footer}>
          <Text style={styles.footerText}>Vous avez déjà un compte ? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.footerLink}>Se connecter</Text>
          </TouchableOpacity>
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
    justifyContent: 'center',
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.98)',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.card,
  },
  headerContainer: {
    marginBottom: 16,
  },
  brandTitle: {
    fontFamily: theme.fonts.body,
    fontSize: 20,
    fontWeight: '700',
    color: theme.colors.primary,
  },
  brandSubtitle: {
    fontFamily: theme.fonts.body,
    fontSize: 14,
    lineHeight: 20,
    color: theme.colors.text.secondary,
    marginTop: 6,
  },
  title: {
    fontFamily: theme.fonts.body,
    fontSize: 24,
    color: theme.colors.text.main,
    marginBottom: 6,
    fontWeight: '700',
  },
  helperText: {
    fontFamily: theme.fonts.body,
    fontSize: 14,
    lineHeight: 20,
    color: theme.colors.text.secondary,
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
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginTop: 24,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: 16,
  },
  footerText: {
    fontFamily: theme.fonts.body,
    fontSize: 14,
    color: theme.colors.text.secondary,
  },
  footerLink: {
    fontFamily: theme.fonts.body,
    fontSize: 14,
    color: theme.colors.primary,
    fontWeight: '700',
  },
});

