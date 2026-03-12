import { Tabs } from 'expo-router';
import { FontAwesome5 } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs 
      screenOptions={{ 
        tabBarActiveTintColor: '#0ea5e9',   // 天蓝色激活态
        tabBarInactiveTintColor: '#94a3b8',  // 柔和的蓝灰色未激活态
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: '#e0f2fe',  // 极淡天蓝色分割线
          elevation: 0,
          height: 56,
          paddingBottom: 6,
          paddingTop: 4,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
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
