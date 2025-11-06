import React from 'react';
import {ContactProvider} from './src/utils/ContactContext';
import AppNavigator from './src/AppNavigator';

const App = () => {
  return (
    <ContactProvider>
      <AppNavigator />
    </ContactProvider>
  );
};

export default App;
