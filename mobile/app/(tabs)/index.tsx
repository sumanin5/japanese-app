import React from "react";
import { ScrollView, View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { KanaChart } from "../../components/KanaChart";

export default function Index() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f0f9ff" }}>
      <ScrollView
        contentContainerStyle={{
          paddingBottom: 24,
          width: "100%",
          maxWidth: 480,
          alignSelf: "center",
        }}
      >
        {/* 顶部品牌区域 */}
        <View style={{
          backgroundColor: '#0ea5e9',
          paddingHorizontal: 20,
          paddingTop: 20,
          paddingBottom: 24,
          borderBottomLeftRadius: 24,
          borderBottomRightRadius: 24,
          marginBottom: 12,
          shadowColor: '#0ea5e9',
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.2,
          shadowRadius: 12,
          elevation: 4,
        }}>
          <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', fontWeight: '500', marginBottom: 4 }}>
            日语入门 · 假名学习
          </Text>
          <Text style={{ fontSize: 26, fontWeight: 'bold', color: '#ffffff', letterSpacing: 1 }}>
            五十音图
          </Text>
          <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 6 }}>
            点击任意卡片可发音并查看联想词汇
          </Text>
        </View>

        {/* 五十音表格 */}
        <View style={{ paddingHorizontal: 8 }}>
          <KanaChart />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
