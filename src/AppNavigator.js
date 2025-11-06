import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import ContactListScreen from './screens/ContactList/ContactListScreen';
import AddContactScreen from './screens/AddContact/AddContactScreen';
import ContactDetailsScreen from './screens/ContactDetails/ContactDetailsScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="ContactList"
          component={ContactListScreen}
          options={{title: 'Contacts'}}
        />
        <Stack.Screen
          name="AddContact"
          component={AddContactScreen}
          options={{title: 'Add Contact'}}
        />
        <Stack.Screen
          name="ContactDetails"
          component={ContactDetailsScreen}
          options={{title: 'Contact Details'}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
