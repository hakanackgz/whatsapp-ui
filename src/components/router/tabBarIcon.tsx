import React from 'react';
import { SafeAreaView, Text, StyleSheet, Image } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { AppRoutes } from '../../utils/routes';

type Props = RouteType<'tabBarIcon'>;

const TabBarIcon: React.FC<Props> = ({ name, focused }) => {
  switch (name) {
    case AppRoutes.STATUS: {
      if (focused) {
        return (
          <Image
            source={require('../../assets/icons/statusActive.png')}
            style={styles.icon}
          />
        );
      } else
        return (
          <Image
            source={require('../../assets/icons/statusPassive.png')}
            style={styles.icon}
          />
        );
    }
    case AppRoutes.CALLS: {
      if (focused) {
        return (
          <Image
            source={require('../../assets/icons/callsActive.png')}
            style={styles.icon}
          />
        );
      } else
        return (
          <Image
            source={require('../../assets/icons/callsPassive.png')}
            style={styles.icon}
          />
        );
    }
    case AppRoutes.CAMERA: {
      if (focused) {
        return (
          <Image
            source={require('../../assets/icons/cameraActive.png')}
            style={styles.icon}
          />
        );
      } else
        return (
          <Image
            source={require('../../assets/icons/cameraPassive.png')}
            style={styles.icon}
          />
        );
    }
    case AppRoutes.CHATS: {
      if (focused) {
        return (
          <Image
            source={require('../../assets/icons/chatsActive.png')}
            style={styles.icon}
          />
        );
      } else
        return (
          <Image
            source={require('../../assets/icons/chatsPassive.png')}
            style={styles.icon}
          />
        );
    }
    case AppRoutes.SETTINGS: {
      if (focused) {
        return (
          <Image
            source={require('../../assets/icons/settingsActive.png')}
            style={styles.icon}
          />
        );
      } else
        return (
          <Image
            source={require('../../assets/icons/settingsPassive.png')}
            style={styles.icon}
          />
        );
    }
  }
};

const styles = StyleSheet.create({
  icon: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
  },
});

export default TabBarIcon;
