import React from 'react'
import { SafeAreaView, Text, StyleSheet } from 'react-native'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppRoutes } from '../utils/routes';
import Register from '../screens/auth/register';
import { AppColors } from '../theme/colors';
import TabRouter from './tabRouter';


const MainRouter: React.FC = ({ navigation, route }) => {
    const Stack = createNativeStackNavigator();
    return (
    <Stack.Navigator
        screenOptions={{
        headerStyle: {
          backgroundColor: AppColors.BACKGROUNDCOLOR,
        },
        headerShadowVisible: false,
        headerTitleAlign: 'center',
        contentStyle: {
          backgroundColor: AppColors.WHITE,
        },
      }}
    >
        <Stack.Screen name={AppRoutes.TABS} component={TabRouter}/>
        {/* <Stack.Screen name={AppRoutes.AUTH} component={Register}/> */}
    </Stack.Navigator>
    )
}

export default MainRouter
