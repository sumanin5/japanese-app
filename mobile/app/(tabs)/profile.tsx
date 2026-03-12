import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5 } from '@expo/vector-icons';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f0f9ff' }}>
      <View style={{ flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{
          width: 96,
          height: 96,
          borderRadius: 48,
          backgroundColor: '#e0f2fe',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 24,
        }}>
          <FontAwesome5 name="user-graduate" size={40} color="#0ea5e9" />
        </View>
        <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#0c4a6e', marginBottom: 12 }}>
          我的学习进度
        </Text>
        <Text style={{ fontSize: 15, color: '#64748b', textAlign: 'center', lineHeight: 24, paddingHorizontal: 16 }}>
          打卡记录、数据统计与成就系统{'\n'}正在开发中，敬请期待 ✨
        </Text>
        <View style={{
          marginTop: 32,
          paddingHorizontal: 20,
          paddingVertical: 12,
          backgroundColor: '#e0f2fe',
          borderRadius: 12,
        }}>
          <Text style={{ fontSize: 13, color: '#0369a1', fontWeight: '500' }}>
            每一次点按、每一次练习都将在此留下足迹
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
