import React from 'react';
import {TouchableOpacity, Text, ActivityIndicator} from 'react-native';
import {GlobalStyles, Colors} from '../../styles/globalStyles';

const CustomButton = ({title, onPress, loading, disabled}) => {
  return (
    <TouchableOpacity
      style={GlobalStyles.button}
      onPress={onPress}
      disabled={disabled || loading}
      accessible={true}
      accessibilityRole="button"
      accessibilityLabel={title}>
      {loading ? (
        <ActivityIndicator color={Colors.text.light} />
      ) : (
        <Text style={GlobalStyles.buttonText}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export default CustomButton;

