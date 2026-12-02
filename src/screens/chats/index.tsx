import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { RouteType } from '../routes/RouteType';
import ChatRoomCard from '../../components/chats/chatRoomCard';

type Props = RouteType<'index'>;

const Chats: React.FC<Props> = ({ navigation, route }) => {
  const chatList = [
    {
      chatRoomId: 1,
      participants: [
        {
          id: 1,
          fullName: 'Serhat Üstek',
          photo: 'https://randomuser.me/api/portraits/men/60.jpg',
        },
        {
          id: 2,
          fullName: 'Ahmet Kara',
          photo: 'https://randomuser.me/api/portraits/men/0.jpg',
        },
      ],
      isGroup: false,
      lastMessage: 'Nasılsın?',
      updateTime: '12:20',
    },
    {
      chatRoomId: 1,
      participants: [
        {
          id: 2,
          fullName: 'Ahmet Kara',
          photo: 'https://randomuser.me/api/portraits/men/0.jpg',
        },
        {
          id: 1,
          fullName: 'Serhat Üstek',
          photo: 'https://randomuser.me/api/portraits/men/60.jpg',
        },
      ],
      isGroup: false,
      lastMessage: 'Nasılsın?',
      updateTime: '12:20',
    },
        {
      chatRoomId: 1,
      participants: [
        {
          id: 1,
          fullName: 'Serhat Üstek',
          photo: 'https://randomuser.me/api/portraits/men/60.jpg',
        },
        {
          id: 2,
          fullName: 'Ahmet Kara',
          photo: 'https://randomuser.me/api/portraits/men/0.jpg',
        },
      ],
      isGroup: false,
      lastMessage: 'Nasılsın?',
      updateTime: '12:20',
    },
    {
      chatRoomId: 1,
      participants: [
        {
          id: 2,
          fullName: 'Ahmet Kara',
          photo: 'https://randomuser.me/api/portraits/men/0.jpg',
        },
        {
          id: 1,
          fullName: 'Serhat Üstek',
          photo: 'https://randomuser.me/api/portraits/men/60.jpg',
        },
      ],
      isGroup: false,
      lastMessage: 'Nasılsın?',
      updateTime: '12:20',
    },
        {
      chatRoomId: 1,
      participants: [
        {
          id: 1,
          fullName: 'Serhat Üstek',
          photo: 'https://randomuser.me/api/portraits/men/60.jpg',
        },
        {
          id: 2,
          fullName: 'Ahmet Kara',
          photo: 'https://randomuser.me/api/portraits/men/0.jpg',
        },
      ],
      isGroup: false,
      lastMessage: 'Nasılsın?',
      updateTime: '12:20',
    },
    {
      chatRoomId: 1,
      participants: [
        {
          id: 2,
          fullName: 'Ahmet Kara',
          photo: 'https://randomuser.me/api/portraits/men/0.jpg',
        },
        {
          id: 1,
          fullName: 'Serhat Üstek',
          photo: 'https://randomuser.me/api/portraits/men/60.jpg',
        },
      ],
      isGroup: false,
      lastMessage: 'Nasılsın?',
      updateTime: '12:20',
    },
        {
      chatRoomId: 1,
      participants: [
        {
          id: 1,
          fullName: 'Serhat Üstek',
          photo: 'https://randomuser.me/api/portraits/men/60.jpg',
        },
        {
          id: 2,
          fullName: 'Ahmet Kara',
          photo: 'https://randomuser.me/api/portraits/men/0.jpg',
        },
      ],
      isGroup: false,
      lastMessage: 'Nasılsın?',
      updateTime: '12:20',
    },
    {
      chatRoomId: 1,
      participants: [
        {
          id: 2,
          fullName: 'Ahmet Kara',
          photo: 'https://randomuser.me/api/portraits/men/0.jpg',
        },
        {
          id: 1,
          fullName: 'Serhat Üstek',
          photo: 'https://randomuser.me/api/portraits/men/60.jpg',
        },
      ],
      isGroup: false,
      lastMessage: 'Nasılsın?',
      updateTime: '12:20',
    },
        {
      chatRoomId: 1,
      participants: [
        {
          id: 1,
          fullName: 'Serhat Üstek',
          photo: 'https://randomuser.me/api/portraits/men/60.jpg',
        },
        {
          id: 2,
          fullName: 'Ahmet Kara',
          photo: 'https://randomuser.me/api/portraits/men/0.jpg',
        },
      ],
      isGroup: false,
      lastMessage: 'Nasılsın?',
      updateTime: '12:20',
    },
    {
      chatRoomId: 1,
      participants: [
        {
          id: 2,
          fullName: 'Ahmet Kara',
          photo: 'https://randomuser.me/api/portraits/men/0.jpg',
        },
        {
          id: 1,
          fullName: 'Serhat Üstek',
          photo: 'https://randomuser.me/api/portraits/men/60.jpg',
        },
      ],
      isGroup: false,
      lastMessage: 'Nasılsın?',
      updateTime: '12:20',
    },
  ];

  return (
    <View style={styles.container}>
      <FlatList
        data={chatList}
        renderItem={({ item }) => <ChatRoomCard chat={item} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default Chats;
