import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { theme } from '../utils/theme';
import { socketService } from '../services/socket';
import { Icon } from '../components/Icon';

interface Message {
  id: string;
  text: string;
  isOwn: boolean;
}

export const ChatScreen = ({ route }: any) => {
  const { id } = route.params;
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');

  useEffect(() => {
    if (socketService.socket) {
      socketService.socket.emit('join_chat', { chatId: id });
      
      socketService.socket.on('new_message', (msg: Message) => {
        setMessages(prev => [...prev, msg]);
      });
    }

    return () => {
      if (socketService.socket) {
        socketService.socket.emit('leave_chat', { chatId: id });
        socketService.socket.off('new_message');
      }
    };
  }, [id]);

  const sendMessage = () => {
    if (!inputText.trim()) return;
    const newMessage = { id: Date.now().toString(), text: inputText, isOwn: true };
    if (socketService.socket) {
      socketService.socket.emit('send_message', { chatId: id, message: newMessage });
    }
    setMessages(prev => [...prev, newMessage]);
    setInputText('');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.kicker}>Conversation privée</Text>
        <Text style={styles.title}>Chat</Text>
      </View>
      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={[styles.messageBubble, item.isOwn ? styles.ownBubble : styles.otherBubble]}>
            <Text style={[styles.messageText, item.isOwn ? styles.ownText : styles.otherText]}>{item.text}</Text>
          </View>
        )}
        contentContainerStyle={styles.list}
      />
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Votre message..."
          placeholderTextColor={theme.colors.text.tertiary}
        />
        <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
          <Icon path="M2 21l21-9L2 3v7l15 2-15 2v7z" color={theme.colors.background.surface} size={24} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  header: {
    marginTop: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 18,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.74)',
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.card,
  },
  kicker: {
    fontFamily: theme.fonts.body,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontWeight: '700',
    color: theme.colors.primary,
    marginBottom: 6,
  },
  title: {
    fontFamily: theme.fonts.heading,
    fontSize: 28,
    fontWeight: '700',
    color: theme.colors.text.main,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  messageBubble: {
    padding: 12,
    borderRadius: 18,
    marginBottom: 8,
    maxWidth: '80%',
    borderWidth: 1,
  },
  ownBubble: {
    backgroundColor: theme.colors.primary,
    alignSelf: 'flex-end',
    borderBottomRightRadius: 4,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  otherBubble: {
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 4,
    borderColor: theme.colors.border,
  },
  messageText: {
    fontFamily: theme.fonts.body,
    fontSize: 16,
    lineHeight: 22,
  },
  ownText: {
    color: theme.colors.background.surface,
  },
  otherText: {
    color: theme.colors.text.main,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  input: {
    flex: 1,
    backgroundColor: theme.colors.background.elevated,
    borderRadius: 24,
    paddingHorizontal: 16,
    fontFamily: theme.fonts.body,
    fontSize: 16,
    color: theme.colors.text.main,
    marginRight: 8,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  sendButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
