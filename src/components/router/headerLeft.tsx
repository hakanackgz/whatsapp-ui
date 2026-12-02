import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { AppColors } from '../../theme/colors';

type Props = RouteType<'headerLeft'>;

const HeaderLeft: React.FC<Props> = ({ navigation, route }) => {
  return (
    <TouchableOpacity style={styles.container}>
      <Text style={{ fontSize: 18, color: AppColors.ACTIVECOLOR }}> Edit </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginLeft: 15,
  },
});

export default HeaderLeft;
