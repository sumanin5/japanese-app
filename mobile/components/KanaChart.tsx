import React, { useState } from "react";
import { Text, View, Modal, Pressable } from "react-native";
import Animated, { ZoomIn, ZoomOut, FadeIn, FadeOut } from "react-native-reanimated";
import { KANA_DATA } from "../constants/data";
import { getExamples } from "../constants/dictionary";
import { Button } from "./ui/button";
import { KanaCard } from "./KanaCard";

export function KanaChart() {
  // 状态变量控制各个音节标识的可见性
  const [showHiragana, setShowHiragana] = useState(true);
  const [showKatakana, setShowKatakana] = useState(true);
  const [showRomaji, setShowRomaji] = useState(true);

  // 记录当前点击想要查看详情的卡片对象
  const [selectedKana, setSelectedKana] = useState<{ h: string; k: string; r: string } | null>(null);

  return (
    <View>
      {/* 顶部标题栏 */}
      <View style={{ marginBottom: 12, alignItems: "center" }}>
        <Text style={{ fontSize: 28, fontWeight: "bold", color: "#1f2937" }}>
          五十音图
        </Text>
        <Text style={{ fontSize: 14, color: "#6b7280", marginTop: 4 }}>
          Hiragana & Katakana
        </Text>

        {/* 基于 rnr 的开关控制视图 */}
        <View
          style={{
            flexDirection: "row",
            gap: 8,
            marginTop: 8,
            justifyContent: "center",
          }}
        >
          <Button
            size="sm"
            label="平假名"
            variant={showHiragana ? "default" : "secondary"}
            onPress={() => setShowHiragana(!showHiragana)}
          />
          <Button
            size="sm"
            label="片假名"
            variant={showKatakana ? "default" : "secondary"}
            onPress={() => setShowKatakana(!showKatakana)}
          />
          <Button
            size="sm"
            label="罗马拼音"
            variant={showRomaji ? "default" : "secondary"}
            onPress={() => setShowRomaji(!showRomaji)}
          />
        </View>
      </View>

      {/* 五十音表格 */}
      <View style={{ gap: 4 }}>
        {KANA_DATA.map((row, rowIndex) => (
          // 渲染每一行 (横向分布)
          <View
            key={`row-${rowIndex}`}
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              gap: 4,
            }}
          >
            {row.map((item, colIndex) => {
              // 如果为空（如 yi, ye），则渲染透明的占位框以保持整齐的网格布局
              if (!item) {
                return (
                  <View
                    key={`empty-${rowIndex}-${colIndex}`}
                    style={{ flex: 1 }}
                  />
                );
              }

              // 使用新的带有超强动画物理引擎的卡片组件
              return (
                <KanaCard
                  key={`kana-${rowIndex}-${colIndex}`}
                  item={item}
                  showHiragana={showHiragana}
                  showKatakana={showKatakana}
                  showRomaji={showRomaji}
                  onPress={setSelectedKana} // 将卡片数据通过点击气泡向上回传给弹窗
                />
              );
            })}
          </View>
        ))}
      </View>

      {/* 居中悬浮记忆弹出卡片 (Modal) */}
      <Modal 
        visible={!!selectedKana} 
        transparent={true} 
        // 移除原生略显死板的 slide 动画，交由 Reanimated 处理
        animationType="none"
        onRequestClose={() => setSelectedKana(null)}
      >
        {/* 透明深色遮罩背板，加上淡入淡出动画 */}
        <Animated.View 
          entering={FadeIn.duration(150)} 
          exiting={FadeOut.duration(150)}
          style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.5)", padding: 16 }}
        >
          {/* 点击外部空白处隐去卡片 */}
          <Pressable style={{ position: "absolute", top: 0, bottom: 0, left: 0, right: 0 }} onPress={() => setSelectedKana(null)} />
          
          {selectedKana && (
            <Animated.View 
              entering={ZoomIn.duration(200)}
              exiting={ZoomOut.duration(150)}
              style={{ 
                backgroundColor: "white", 
                padding: 24, 
                borderRadius: 24, // 全圆角，呈现卡片悬浮感
                width: "100%", 
                maxWidth: 400,    // 稍微收窄显得精致
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 10 },
                shadowOpacity: 0.15,
                shadowRadius: 20,
                elevation: 10
              }}
            >
              {/* 卡片顶部巨大字母展示 */}
              <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 12, marginBottom: 24, paddingBottom: 16, borderBottomWidth: 1, borderColor: '#e5e7eb' }}>
                <Text style={{ fontSize: 48, fontWeight: 'bold', color: '#111827' }}>{selectedKana.h}</Text>
                <Text style={{ fontSize: 32, fontWeight: '500', color: '#6b7280', marginBottom: 6 }}>{selectedKana.k}</Text>
                <Text style={{ fontSize: 24, color: '#9ca3af', marginBottom: 8, marginLeft: 'auto' }}>{selectedKana.r}</Text>
              </View>

              <Text style={{ fontSize: 16, fontWeight: '600', color: '#374151', marginBottom: 12 }}>
                扩展单词记忆
              </Text>

              {/* 关联单词库渲染 */}
              {getExamples(selectedKana.h).map((vocab, index) => (
                <View key={index} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#f9fafb', padding: 16, borderRadius: 12, marginBottom: 8 }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#111827' }}>{vocab.word}</Text>
                    <Text style={{ fontSize: 14, color: '#6b7280', marginTop: 2 }}>{vocab.romaji}</Text>
                  </View>
                  <Text style={{ fontSize: 16, fontWeight: '500', color: '#4b5563' }}>{vocab.translation}</Text>
                </View>
              ))}
              
              <View style={{ marginTop: 16 }}>
                <Button 
                  label="关闭记忆卡片" 
                  variant="default" 
                  onPress={() => setSelectedKana(null)} 
                />
              </View>
            </Animated.View>
          )}
        </Animated.View>
      </Modal>
    </View>
  );
}
