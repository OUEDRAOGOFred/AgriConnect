import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { useDispatch } from 'react-redux';
import { setCredentials } from '../store/authSlice';
import { Button } from '../components/Button';
import { theme } from '../utils/theme';
import { apiClient } from '../services/api';
import { Icon } from '../components/Icon';

export const LoginScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }
    try {
      setLoading(true);
      const response = await apiClient.post('/auth/login', { email, password });
      dispatch(setCredentials({ token: response.data.token }));
    } catch (error) {
      Alert.alert('Erreur', 'Identifiants incorrects');
    } finally {
      setLoading(false);
    }
  };

  const useDemoAccount = () => {
    setEmail('freddy@agriconnect.com');
    setPassword('freddy123');
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.headerContainer}>
          <Text style={styles.brandTitle}>Agriconnect</Text>
          <Text style={styles.brandSubtitle}>Suivi, marché et entraide pour les exploitations qui veulent aller à l’essentiel.</Text>
        </View>

        <Text style={styles.title}>Bienvenue</Text>
        <Text style={styles.helperText}>Connectez-vous pour retrouver vos animaux, vos annonces et vos conversations.</Text>
        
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
        
        <Button title="Se connecter" onPress={handleLogin} loading={loading} />

        <TouchableOpacity style={styles.demoButton} onPress={useDemoAccount} activeOpacity={0.6}>
          <Icon path="M12 2a5 5 0 0 0-5 5v3H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-2V7a5 5 0 0 0-5-5zm-3 8V7a3 3 0 0 1 6 0v3H9z" color={theme.colors.secondary} size={16} />
          <Text style={styles.demoText}>Utiliser le compte démo</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Vous n'avez pas de compte ? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={styles.footerLink}>S'inscrire</Text>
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
  demoButton: {
    marginTop: 16,
    paddingVertical: 10,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
  },
  demoText: {
    fontFamily: theme.fonts.body,
    fontSize: 14,
    color: theme.colors.secondary,
    fontWeight: '600',
    marginLeft: 8,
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

