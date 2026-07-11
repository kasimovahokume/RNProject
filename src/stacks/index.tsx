import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import TabStacks from './TabStacks';

const RootStack = () => {
  return (
    <NavigationContainer>
      <TabStacks />
    </NavigationContainer>
  );
};

export default RootStack;