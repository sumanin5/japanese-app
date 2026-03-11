import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5 } from '@expo/vector-icons';
import { Button } from '../../components/ui/button';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f3f4f6' }}>
      <View style={{ flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center' }}>
        <FontAwesome5 name="user-graduate" size={64} color="#d1d5db" style={{ marginBottom: 24 }} />
        <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#1f2937', marginBottom: 12 }}>
          我的学习进度
        </Text>
        <Text style={{ fontSize: 16, color: '#6b7280', textAlign: 'center', marginBottom: 32 }}>
          打卡、数据统计与成就系统也已在规划行程中！你的每一次点按记忆，都会在此记录。
        </Text>
        <Button label="返回首页" variant="secondary" onPress={() => console.log('WIP')} />
      </View>
    </SafeAreaView>
  );
}
