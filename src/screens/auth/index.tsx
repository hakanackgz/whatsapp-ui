import React from 'react';
import { SafeAreaView, Text, StyleSheet, View, TextInput } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { AppColors } from '../../theme/colors';
import CountrySelect from '../../components/ui/counterSelect';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store/store';
import { Formik } from 'formik';
import { setEmail, setPassword } from '../../store/slices/authSlice';
type Props = RouteType<'Register'>;

const Register: React.FC<Props> = ({ navigation, route }) => {
  const { email, password} = useSelector((state: RootState) => state.auth);
  const dispatch: AppDispatch = useDispatch();
  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 18, textAlign: 'center', marginVertical: 20 }}>
        Please confirm your country code and enter your email number
      </Text>
      <View>
        <CountrySelect />
        <TextInput
          value={email}
          onChangeText={text => dispatch(setEmail(text))}
          keyboardType="email-address"
          style={styles.input}
          placeholder="Email"
        />
        <TextInput
          onChangeText={text => dispatch(setPassword(text))}
          value={password}
          keyboardType="visible-password"
          style={styles.input}
          placeholder="Password"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.WHITE,
    paddingHorizontal: 15,
  },
  input: {
    borderBottomWidth: 0.2,
    paddingVertical: 10,
    borderColor: AppColors.BORDERCOLOR,
    fontSize: 18,
  },
});

export default Register;
