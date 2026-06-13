import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BottomTabParamList } from './types';
import { View, Text, StyleSheet, TouchableOpacity, useWindowDimensions, ScrollView } from 'react-native';
import { theme } from '../utils/theme';
import { Icon } from '../components/Icon';
import { TrackingScreen } from '../screens/TrackingScreen';
import { MarketplaceScreen } from '../screens/MarketplaceScreen';
import { ForumScreen } from '../screens/ForumScreen';

const HomeScreen = ({ navigation }: any) => {
  const { width } = useWindowDimensions();
  const isWide = width >= 768;

  const quickActions = [
    {
      title: 'Suivi troupeau',
      subtitle: 'Consultez vos animaux et leur statut.',
      icon: SVG_PATHS.suivi,
      onPress: () => navigation.navigate('Suivi'),
    },
    {
      title: 'Marketplace',
      subtitle: 'Publiez ou trouvez des annonces.',
      icon: SVG_PATHS.market,
      onPress: () => navigation.navigate('Marketplace'),
    },
    {
      title: 'Forum',
      subtitle: 'Échangez avec la communauté.',
      icon: SVG_PATHS.forum,
      onPress: () => navigation.navigate('Forum'),
    },
  ];

  return (
    <ScrollView contentContainerStyle={styles.homeContainer} showsVerticalScrollIndicator={false}>
      <View style={styles.heroCard}>
        <Text style={styles.heroEyebrow}>Agriconnect</Text>
        <Text style={styles.heroTitle}>Un tableau de bord simple pour gérer le quotidien agricole.</Text>
        <Text style={styles.heroSubtitle}>
          Suivi du troupeau, marché local, forum et messagerie dans une interface lisible, calme et sérieuse.
        </Text>

        <View style={[styles.heroStats, isWide && styles.heroStatsWide]}>
          <View style={styles.statPill}>
            <Text style={styles.statValue}>Suivi</Text>
            <Text style={styles.statLabel}>Animaux et état</Text>
          </View>
          <View style={styles.statPill}>
            <Text style={styles.statValue}>Marché</Text>
            <Text style={styles.statLabel}>Annonces utiles</Text>
          </View>
          <View style={styles.statPill}>
            <Text style={styles.statValue}>Forum</Text>
            <Text style={styles.statLabel}>Questions et retours</Text>
          </View>
        </View>

        <View style={[styles.heroActions, isWide && styles.heroActionsWide]}>
          <TouchableOpacity style={styles.primaryAction} onPress={() => navigation.navigate('Marketplace')} activeOpacity={0.85}>
            <Text style={styles.primaryActionText}>Explorer le marché</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryAction} onPress={() => navigation.navigate('Suivi')} activeOpacity={0.85}>
            <Text style={styles.secondaryActionText}>Voir le suivi</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionKicker}>Accès rapide</Text>
        <Text style={styles.sectionTitle}>Les sections principales</Text>
      </View>

      <View style={[styles.quickGrid, isWide && styles.quickGridWide]}>
        {quickActions.map(action => (
          <TouchableOpacity key={action.title} style={styles.quickCard} onPress={action.onPress} activeOpacity={0.85}>
            <View style={styles.quickIconWrap}>
              <Icon path={action.icon} color={theme.colors.primary} size={22} />
            </View>
            <Text style={styles.quickTitle}>{action.title}</Text>
            <Text style={styles.quickSubtitle}>{action.subtitle}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const AccueilScreen = ({ navigation }: any) => <HomeScreen navigation={navigation} />;
const ProfilScreen = () => <DummyScreen name="Profil" />;

const DummyScreen = ({ name }: { name: string }) => (
  <View style={styles.dummyContainer}>
    <Text style={styles.dummyTitle}>{name}</Text>
  </View>
);

const Tab = createBottomTabNavigator<BottomTabParamList>();

const SVG_PATHS = {
  home: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  forum: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  market: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z",
  suivi: "M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11",
  profil: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"
};

export const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let path = '';
          if (route.name === 'Accueil') path = SVG_PATHS.home;
          else if (route.name === 'Forum') path = SVG_PATHS.forum;
          else if (route.name === 'Marketplace') path = SVG_PATHS.market;
          else if (route.name === 'Suivi') path = SVG_PATHS.suivi;
          else if (route.name === 'Profil') path = SVG_PATHS.profil;

          return <Icon path={path} size={size} color={color} />;
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.text.tertiary,
        tabBarStyle: {
          backgroundColor: 'rgba(255,255,255,0.92)',
          borderTopColor: 'transparent',
          elevation: 16,
          minHeight: 70,
          paddingBottom: 10,
          paddingTop: 8,
          marginHorizontal: 14,
          marginBottom: 10,
          borderRadius: 24,
          position: 'absolute',
          left: 0,
          right: 0,
          shadowColor: '#102A1D',
          shadowOpacity: 0.12,
          shadowRadius: 20,
          shadowOffset: { width: 0, height: 10 },
        },
        tabBarLabelStyle: {
          fontFamily: theme.fonts.body,
          fontSize: 12,
          fontWeight: '700',
        },
        tabBarItemStyle: {
          borderRadius: 18,
          marginHorizontal: 6,
          marginTop: 4,
        },
        tabBarActiveBackgroundColor: 'rgba(31, 111, 91, 0.10)',
        tabBarHideOnKeyboard: true,
        headerStyle: {
          backgroundColor: theme.colors.background.surface,
        },
        headerShadowVisible: false,
        headerTitleStyle: {
          fontFamily: theme.fonts.heading,
          color: theme.colors.text.main,
        },
      })}
    >
      <Tab.Screen name="Accueil" component={AccueilScreen} />
      <Tab.Screen name="Forum" component={ForumScreen} />
      <Tab.Screen name="Marketplace" component={MarketplaceScreen} />
      <Tab.Screen name="Suivi" component={TrackingScreen} />
      <Tab.Screen name="Profil" component={ProfilScreen} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  dummyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background.main,
  },
  dummyTitle: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text.main,
    fontSize: 24,
  },
  homeContainer: {
    padding: 16,
    paddingBottom: 140,
  },
  heroCard: {
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderRadius: 28,
    padding: 18,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.card,
  },
  heroEyebrow: {
    fontFamily: theme.fonts.body,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    color: theme.colors.primary,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  heroTitle: {
    fontFamily: theme.fonts.body,
    fontSize: 28,
    lineHeight: 36,
    fontWeight: '700',
    color: theme.colors.text.main,
    marginBottom: 12,
  },
  heroSubtitle: {
    fontFamily: theme.fonts.body,
    fontSize: 15,
    lineHeight: 22,
    color: theme.colors.text.secondary,
    marginBottom: 18,
  },
  heroStats: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 18,
    flexWrap: 'wrap',
  },
  heroStatsWide: {
    justifyContent: 'space-between',
  },
  statPill: {
    flexGrow: 1,
    minWidth: 88,
    backgroundColor: theme.colors.background.elevated,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 22,
    paddingVertical: 14,
    paddingHorizontal: 14,
  },
  statValue: {
    fontFamily: theme.fonts.body,
    fontSize: 15,
    fontWeight: '700',
    color: theme.colors.primary,
  },
  statLabel: {
    fontFamily: theme.fonts.body,
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.text.secondary,
    marginTop: 2,
  },
  heroActions: {
    gap: 12,
  },
  heroActionsWide: {
    flexDirection: 'row',
  },
  primaryAction: {
    backgroundColor: theme.colors.primary,
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
    flex: 1,
    ...theme.shadows.button,
  },
  primaryActionText: {
    fontFamily: theme.fonts.body,
    fontSize: 15,
    fontWeight: '700',
    color: theme.colors.background.surface,
  },
  secondaryAction: {
    backgroundColor: 'rgba(31, 111, 91, 0.08)',
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
    flex: 1,
    borderWidth: 1,
    borderColor: 'rgba(31, 111, 91, 0.12)',
  },
  secondaryActionText: {
    fontFamily: theme.fonts.body,
    fontSize: 15,
    fontWeight: '700',
    color: theme.colors.primary,
  },
  sectionHeader: {
    marginTop: 22,
    marginBottom: 12,
  },
  sectionKicker: {
    fontFamily: theme.fonts.body,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontWeight: '700',
    color: theme.colors.secondary,
    marginBottom: 6,
  },
  sectionTitle: {
    fontFamily: theme.fonts.body,
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.text.main,
  },
  quickGrid: {
    gap: 12,
  },
  quickGridWide: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  quickCard: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.card,
  },
  quickIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(31, 111, 91, 0.10)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  quickTitle: {
    fontFamily: theme.fonts.body,
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text.main,
    marginBottom: 6,
  },
  quickSubtitle: {
    fontFamily: theme.fonts.body,
    fontSize: 14,
    lineHeight: 20,
    color: theme.colors.text.secondary,
  },
});
