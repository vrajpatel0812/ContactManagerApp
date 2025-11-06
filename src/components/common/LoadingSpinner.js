import React from 'react';
import {View, ActivityIndicator} from 'react-native';
import {GlobalStyles, Colors} from '../../styles/globalStyles';

const LoadingSpinner = () => (
  <View style={[GlobalStyles.container, GlobalStyles.centered]}>
    <ActivityIndicator size="large" color={Colors.primary} />
  </View>
);

export default LoadingSpinner;
