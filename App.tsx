/**
 * PetTimeline App
 * Production-ready React Native CLI app
 * Built with TypeScript, Zustand, React Navigation
 */

import React from 'react';
import { StatusBar } from 'react-native';
import { AppNavigator } from './src/shared/navigation/AppNavigator';

function App(): React.JSX.Element {
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <AppNavigator />
    </>
  );
}

export default App;
