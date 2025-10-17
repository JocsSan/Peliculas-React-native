// App.tsx
import React from 'react';
import { SafeAreaView, StatusBar, Text, useColorScheme, View } from 'react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './src/utils/rootStacksParams';
import StacksNavigator from './src/utils/stacksNavigator';
import { NewAppScreen } from '@react-native/new-app-screen';



const queryClient = new QueryClient();

function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  const backgroundStyle = {
    backgroundColor: isDarkMode ? '#333' : '#FFF',
    flex: 1,
  };

  return (
    <NavigationContainer>
      <QueryClientProvider client={queryClient}>
        <SafeAreaView style={backgroundStyle}>
          <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
          <StacksNavigator />
        </SafeAreaView>
      </QueryClientProvider>
    </NavigationContainer>
  );
}

export default App;