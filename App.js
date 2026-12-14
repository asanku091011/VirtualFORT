import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import Home from './screens/Home';
import Breathe from './screens/Breathe';
import Reframe from './screens/Reframe';
import Reflect from './screens/Reflect';
import Recharge from './screens/Recharge';
import Resources from './screens/Resources';
import Events from './screens/Events';
import { Platform, TouchableOpacity, Text } from 'react-native';

import { colors } from './theme';

const Stack = createStackNavigator();

const screenOptions = ({ navigation }) => ({
  headerStyle: {
    backgroundColor: colors.background,
    shadowColor: 'transparent',
    elevation: 0,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTintColor: colors.primary,
  headerTitleStyle: {
    fontFamily: 'Georgia',
    fontWeight: '700',
    fontSize: 18,
    color: colors.text,
  },
  cardStyle: { flex: 1, backgroundColor: colors.background },
  gestureEnabled: Platform.OS !== 'web',
  headerLeft: () =>
    navigation.canGoBack() ? (
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={{ paddingHorizontal: 16, paddingVertical: 8 }}
        accessibilityLabel="Go back"
      >
        <Text style={{ fontSize: 28, color: colors.primary, lineHeight: 28 }}>‹</Text>
      </TouchableOpacity>
    ) : null,
});

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home" screenOptions={screenOptions}>
          <Stack.Screen name="Home"      component={Home}      options={{ headerShown: false }} />
          <Stack.Screen name="Breathe"   component={Breathe}   options={{ title: '🧘 Breathe' }} />
          <Stack.Screen name="Reframe"   component={Reframe}   options={{ title: '🧠 Reframe' }} />
          <Stack.Screen name="Reflect"   component={Reflect}   options={{ title: '📓 Reflect' }} />
          <Stack.Screen name="Recharge"  component={Recharge}  options={{ title: '🎧 Recharge' }} />
          <Stack.Screen name="Resources" component={Resources} options={{ title: '📦 Resources' }} />
          <Stack.Screen name="Events"    component={Events}    options={{ title: '📅 Events' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}