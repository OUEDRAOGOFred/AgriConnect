import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './src/store';
import { AppNavigator } from './src/navigation/AppNavigator';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ActivityIndicator, View } from 'react-native';
import { theme } from './src/utils/theme';
import { AppBackdrop } from './src/components/AppBackdrop';

const LoadingView = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.colors.background.main }}>
    <ActivityIndicator size="large" color={theme.colors.primary} />
  </View>
);

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={<LoadingView />} persistor={persistor}>
        <View style={{ flex: 1, backgroundColor: theme.colors.background.main }}>
          <AppBackdrop />
          <SafeAreaProvider>
            <AppNavigator />
          </SafeAreaProvider>
        </View>
      </PersistGate>
    </Provider>
  );
};

export default App;
