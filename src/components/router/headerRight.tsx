import React from 'react';
import {
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';


const HeaderRight: React.FC= () => {
  return (
    <TouchableOpacity style={styles.constainer}>
      <Image
        source={require('../../assets/icons/edit.png')}
        style={styles.icon}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  icon: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
  },
  constainer:{
    marginRight:15
  }
});

export default HeaderRight;
