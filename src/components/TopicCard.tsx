import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { theme } from '../utils/theme';
import { Topic } from '../screens/ForumScreen';
import { Icon } from './Icon';

interface TopicCardProps {
  topic: Topic;
  onPress: () => void;
}

export const TopicCard: React.FC<TopicCardProps> = ({ topic, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.header}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{topic.category}</Text>
        </View>
      </View>
      <Text style={styles.title}>{topic.title}</Text>
      <View style={styles.footer}>
        <Text style={styles.author}>{topic.author}</Text>
        <View style={styles.replies}>
          <Icon path="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" color={theme.colors.text.secondary} size={16} />
          <Text style={styles.repliesText}>{topic.repliesCount}</Text>
        </View>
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
    marginBottom: 12,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(215, 119, 6, 0.10)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  badgeText: {
    fontFamily: theme.fonts.body,
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.secondary,
  },
  title: {
    fontFamily: theme.fonts.heading,
    fontSize: 22,
    fontWeight: '700',
    color: theme.colors.text.main,
    marginBottom: 18,
    lineHeight: 28,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  author: {
    fontFamily: theme.fonts.body,
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text.secondary,
  },
  replies: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.background.elevated,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  repliesText: {
    fontFamily: theme.fonts.body,
    fontSize: 14,
    fontWeight: '700',
    color: theme.colors.text.secondary,
    marginLeft: 4,
  },
});
