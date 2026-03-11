import '../global.css'; // 关键！注入 NativeWind (shadcn) 所需的全局 CSS 和系统变量
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
