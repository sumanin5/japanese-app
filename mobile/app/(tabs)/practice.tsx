import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5 } from '@expo/vector-icons';
import { Button } from '../../components/ui/button';

export default function PracticeScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f3f4f6' }}>
      <View style={{ flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center' }}>
        <FontAwesome5 name="gamepad" size={64} color="#d1d5db" style={{ marginBottom: 24 }} />
        <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#1f2937', marginBottom: 12 }}>
          记忆大练兵
        </Text>
        <Text style={{ fontSize: 16, color: '#6b7280', textAlign: 'center', marginBottom: 32 }}>
          测验模式正在紧张筹备中，在不久的将来，这里会加入“随机假名翻牌”与“罗马音拼写”等互动闯关功能！
        </Text>
        <Button label="敬请期待" variant="default" onPress={() => console.log('WIP')} />
      </View>
    </SafeAreaView>
  );
}
