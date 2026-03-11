import { Tabs } from 'expo-router';
import { FontAwesome5 } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs 
      screenOptions={{ 
        tabBarActiveTintColor: '#111827', 
        tabBarInactiveTintColor: '#9ca3af',
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: '#f3f4f6',
          elevation: 0,
        }
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: '五十音图',
          tabBarIcon: ({ color }) => <FontAwesome5 name="language" size={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="practice"
        options={{
          title: '记忆练兵',
          tabBarIcon: ({ color }) => <FontAwesome5 name="gamepad" size={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="typing"
        options={{
          title: '打字道场',
          tabBarIcon: ({ color }) => <FontAwesome5 name="keyboard" size={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: '我的进度',
          tabBarIcon: ({ color }) => <FontAwesome5 name="user" size={20} color={color} />,
        }}
      />
    </Tabs>
  );
}
