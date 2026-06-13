import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const apiClient = axios.create({
  baseURL: 'https://api.agriconnect.com/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// --- Mock Database ---
interface Topic {
  id: string;
  title: string;
  author: string;
  category: string;
  repliesCount: number;
}

interface Listing {
  id: string;
  title: string;
  price: number;
  description: string;
}

interface Conversation {
  id: string;
  participantName: string;
  lastMessage: string;
}

let mockTopics: Topic[] = [
  { id: '1', title: 'Optimiser le rendement du maïs en zone aride', author: 'Mamadou Sawadogo', category: 'Agriculture', repliesCount: 5 },
  { id: '2', title: 'Traitement naturel contre la chenille légionnaire', author: 'Awa Traoré', category: 'Pesticides', repliesCount: 12 },
  { id: '3', title: 'Où acheter des semences certifiées de niébé ?', author: 'Freddy Ouedraogo', category: 'Semences', repliesCount: 3 }
];

let mockListings: Listing[] = [
  { id: '1', title: 'Sac de maïs local - 50kg', price: 15000, description: 'Maïs blanc de qualité supérieure récolté le mois dernier. Disponible à Ouagadougou.' },
  { id: '2', title: 'Tracteur Massey Ferguson 290', price: 4500000, description: 'Tracteur en excellent état, révisé récemment. Prêt pour les labours.' },
  { id: '3', title: 'Engrais NPK 15-15-15', price: 22000, description: 'Sac d\'engrais NPK idéal pour stimuler la croissance de vos cultures. Stock limité.' }
];

let mockConversations: Conversation[] = [
  { id: '1', participantName: 'Mamadou Sawadogo', lastMessage: 'Merci pour les conseils sur le maïs !' },
  { id: '2', participantName: 'Awa Traoré', lastMessage: 'Est-ce que le tracteur est toujours disponible ?' }
];

// Set custom adapter for mock requests
apiClient.defaults.adapter = async (config: any): Promise<any> => {
  const url = config.url || '';
  const method = config.method ? config.method.toLowerCase() : 'get';
  let data: any = null;
  if (config.data) {
    try {
      data = JSON.parse(config.data);
    } catch {
      data = config.data;
    }
  }

  // Helper to construct mock Axios response
  const response = (status: number, responseData: any) => {
    return {
      data: responseData,
      status,
      statusText: status === 200 ? 'OK' : 'Created',
      headers: config.headers || {},
      config,
    };
  };

  // Route handlers
  // Login
  if (url.endsWith('/auth/login') && method === 'post') {
    return response(200, {
      token: 'mock-jwt-token-' + Date.now(),
      user: { id: 'user_1', name: 'Freddy Ouedraogo', email: data?.email || 'freddy@example.com' }
    });
  }

  // Register
  if (url.endsWith('/auth/register') && method === 'post') {
    return response(200, {
      token: 'mock-jwt-token-' + Date.now(),
      user: { id: 'user_1', name: data?.name || 'Freddy Ouedraogo', email: data?.email || 'freddy@example.com' }
    });
  }

  // Topics list
  if (url.endsWith('/forum/topics') && method === 'get') {
    return response(200, mockTopics);
  }

  // Create Topic
  if (url.endsWith('/forum/topics') && method === 'post') {
    const newTopic: Topic = {
      id: String(mockTopics.length + 1),
      title: data?.title || 'Sans titre',
      author: 'Freddy Ouedraogo',
      category: data?.category || 'Général',
      repliesCount: 0
    };
    mockTopics.push(newTopic);
    return response(201, newTopic);
  }

  // Topic detail
  if (url.includes('/forum/topics/') && method === 'get') {
    const parts = url.split('/');
    const id = parts[parts.length - 1];
    const topic = mockTopics.find(t => t.id === id);
    if (topic) {
      return response(200, topic);
    }
    return Promise.reject({ response: response(404, { message: 'Topic non trouvé' }) });
  }

  // Listings list
  if (url.endsWith('/listings') && method === 'get') {
    return response(200, mockListings);
  }

  // Create Listing
  if (url.endsWith('/listings') && method === 'post') {
    const newListing: Listing = {
      id: String(mockListings.length + 1),
      title: data?.title || 'Sans titre',
      price: data?.price || 0,
      description: data?.description || ''
    };
    mockListings.push(newListing);
    return response(201, newListing);
  }

  // Listing detail
  if (url.includes('/listings/') && method === 'get') {
    const parts = url.split('/');
    const id = parts[parts.length - 1];
    const listing = mockListings.find(l => l.id === id);
    if (listing) {
      return response(200, listing);
    }
    return Promise.reject({ response: response(404, { message: 'Annonce non trouvée' }) });
  }

  // Conversations list
  if (url.endsWith('/messages/conversations') && method === 'get') {
    return response(200, mockConversations);
  }

  // Save/Sync Animal
  if (url.endsWith('/animals') && method === 'post') {
    return response(200, { ...data, synced: true });
  }

  // Fallback to offline mock response for safety
  return Promise.reject({
    message: 'Mock Endpoint not matched',
    response: response(404, { message: 'Non trouvé' })
  });
};

apiClient.interceptors.request.use(
  async (config) => {
    try {
      const persistData = await AsyncStorage.getItem('persist:root');
      if (persistData) {
        const parsedData = JSON.parse(persistData);
        if (parsedData.auth) {
          const authData = JSON.parse(parsedData.auth);
          if (authData.token) {
            config.headers.Authorization = `Bearer ${authData.token}`;
          }
        }
      }
    } catch (error) {
      console.error('Error reading token from AsyncStorage', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

