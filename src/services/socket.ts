import { io, Socket } from 'socket.io-client';
import AsyncStorage from '@react-native-async-storage/async-storage';

class SocketService {
  public socket: Socket | null = null;

  public async connect(): Promise<void> {
    if (this.socket) return;

    try {
      const persistData = await AsyncStorage.getItem('persist:root');
      let token = '';
      if (persistData) {
        const parsedData = JSON.parse(persistData);
        if (parsedData.auth) {
          const authData = JSON.parse(parsedData.auth);
          token = authData.token || '';
        }
      }

      this.socket = io('https://api.agriconnect.com', {
        auth: { token },
        transports: ['websocket'],
      });

      this.socket.on('connect', () => {
        console.log('Socket connected');
      });

      this.socket.on('disconnect', () => {
        console.log('Socket disconnected');
      });
    } catch (error) {
      console.error('Socket connection error', error);
    }
  }

  public disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }
}

export const socketService = new SocketService();
