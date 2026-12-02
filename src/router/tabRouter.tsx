import React from 'react';
import { SafeAreaView, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AppRoutes } from '../utils/routes';
import Status from '../screens/status';
import Calls from '../screens/calls';
import Camera from '../screens/camera';
import Chats from '../screens/chats';
import Settings from '../screens/settings';
const TabRouter: React.FC = ({ navigation, route }) => {
  const Tab = createBottomTabNavigator();
  return (
    <Tab.Navigator>
      <Tab.Screen name={AppRoutes.STATUS} component={Status} />
      <Tab.Screen name={AppRoutes.CALLS} component={Calls} />
      <Tab.Screen name={AppRoutes.CAMERA} component={Camera} />
      <Tab.Screen name={AppRoutes.CHATS} component={Chats} />
      <Tab.Screen name={AppRoutes.SETTINGS} component={Settings} />
    </Tab.Navigator>
  );
};

export default TabRouter;
