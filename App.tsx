
import React from 'react';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import HomeScreen from './src/screens/HomeScreen';
import LoginScreen from './src/screens/LoginScreen';


const App = () => {
  return (
    <SafeAreaProvider>
      <HomeScreen />
      {/* <LoginScreen /> */}
    </SafeAreaProvider>
  );
};

export default App;
