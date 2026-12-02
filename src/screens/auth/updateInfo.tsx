import React from 'react';
import { SafeAreaView, Text, StyleSheet, View, TextInput } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { AppColors } from '../../theme/colors';
import CountrySelect from '../../components/ui/counterSelect';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store/store';
import { Formik } from 'formik';
import { setBio, setEmail, setFullName, setPassword, setPhone } from '../../store/slices/authSlice';
type Props = RouteType<'Register'>;

const UpdateInfo: React.FC<Props> = ({ navigation, route }) => {
  const { phone,photo,fullName,bio} = useSelector((state: RootState) => state.auth);
  const dispatch: AppDispatch = useDispatch();
  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 18, textAlign: 'center', marginVertical: 20 }}>
        photo
      </Text>
      <View>
        <TextInput
          value={fullName}
          onChangeText={text => dispatch(setFullName(text))}
          keyboardType="default"
          style={styles.input}
          placeholder="Full Name"
        />
        <TextInput
          onChangeText={text => dispatch(setPhone(text))}
          value={phone}
          keyboardType="phone-pad"
          style={styles.input}
          placeholder="Phone"
        />
            <TextInput
          onChangeText={text => dispatch(setBio(text))}
          value={bio}
          keyboardType="default"
          style={styles.input}
          placeholder="Bio"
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

export default UpdateInfo;
