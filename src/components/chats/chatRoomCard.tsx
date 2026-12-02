import React from 'react';
import { Pressable, Text, StyleSheet, View, Image } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { AppColors } from '../../theme/colors';

type Props = RouteType<'chatRoomCard'>;

const ChatRoomCard: React.FC<Props> = ({ chat }) => {
  return (
    <Pressable style={styles.container}>
      <View style={{
        justifyContent:"center",
        alignItems:"center"
      }}>
        <Image
          source={{ uri: chat.participants[1].photo }}
          style={{
            width: 70,
            height: 70,
            borderRadius: 100,
          }}
        />
      </View>
      <View
        style={{
          flex: 1,
          paddingHorizontal: 10,
          borderBottomWidth: 0.33,
          justifyContent: 'center',
          borderColor: AppColors.BORDERCOLOR,
        }}
      >
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{fontWeight:"600",fontSize:18}}>{chat.participants[1].fullName}</Text>
          <Text style={{color:AppColors.SECONDTEXTCOLOR,fontSize:16}}>{chat.updateTime}</Text>
        </View>
        <View style={{marginTop:10}}>
          <Text style={{color:AppColors.SECONDTEXTCOLOR,fontSize:16}}>{chat.lastMessage}</Text>
        </View>
      </View >
      <View style={{
        justifyContent:"center",
        alignItems:"center",
        paddingHorizontal:10,
              borderBottomWidth: 0.33,
          borderColor: AppColors.BORDERCOLOR,
      }}>
        <Image
          source={require('../../assets/icons/arrowright.png')}
          style={{
            width: 10,
            height: 21,
            resizeMode: 'contain',
          }}
        />
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: AppColors.WHITE,
    flexDirection: 'row',
    paddingHorizontal: 10,
    minHeight: 100,
  },
});

export default ChatRoomCard;
