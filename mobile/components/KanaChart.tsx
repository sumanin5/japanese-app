import React, { useState } from "react";
import { Text, View, Modal, Pressable, ScrollView } from "react-native";
import Animated, { ZoomIn, ZoomOut, FadeIn, FadeOut } from "react-native-reanimated";
import { KANA_DATA, DAKUON_DATA, HANDAKUON_DATA, YOUON_DATA, KanaRow } from "../constants/data";
import { getExamples } from "../constants/dictionary";
import { Button } from "./ui/button";
import { KanaCard } from "./KanaCard";

type ChartTab = 'seion' | 'dakuon' | 'youon';

export function KanaChart({ compact = false }: { compact?: boolean }) {
  // 状态变量控制各个音节标识的可见性
  const [showHiragana, setShowHiragana] = useState(true);
  const [showKatakana, setShowKatakana] = useState(true);
  const [showRomaji, setShowRomaji] = useState(true);
  const [chartTab, setChartTab] = useState<ChartTab>('seion');

  // 记录当前点击想要查看详情的卡片对象
  const [selectedKana, setSelectedKana] = useState<{ h: string; k: string; r: string } | null>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  const gap = compact ? 2 : 4;
  // 根据容器实际宽度动态计算格子宽，保证最小可读尺寸；超出时横向滚动兜底
  const MAX_COLS = 5;
  const MIN_CELL_WIDTH = compact ? 36 : 55;
  const cellWidth = containerWidth > 0
    ? Math.max(MIN_CELL_WIDTH, Math.floor((containerWidth - (MAX_COLS - 1) * gap) / MAX_COLS))
    : MIN_CELL_WIDTH;

  // 根据选项卡获取当前要渲染的表格数据以及标题
  const getChartConfig = (): { data: KanaRow[]; title: string; subtitle: string } => {
    switch (chartTab) {
      case 'dakuon':
        return {
          data: [...DAKUON_DATA, ...HANDAKUON_DATA],
          title: '浊音 · 半浊音',
          subtitle: 'Dakuon & Handakuon',
        };
      case 'youon':
        return { data: YOUON_DATA, title: '拗音', subtitle: 'Yōon' };
      default:
        return { data: KANA_DATA, title: '五十音图', subtitle: 'Hiragana & Katakana' };
    }
  };

  const { data: currentData, title, subtitle } = getChartConfig();

  // 抽取表格渲染逻辑，避免重复；每格固定宽度以支持横向滚动兜底
  const renderTable = (data: KanaRow[]) => (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} bounces={false}>
      <View style={{ gap }}>
        {data.map((row, rowIndex) => (
          <View
            key={`row-${chartTab}-${rowIndex}`}
            style={{ flexDirection: "row", gap }}
          >
            {row.map((item, colIndex) => {
              if (!item) {
                return <View key={`empty-${rowIndex}-${colIndex}`} style={{ width: cellWidth }} />;
              }
              return (
                <View key={`kana-${chartTab}-${rowIndex}-${colIndex}`} style={{ width: cellWidth }}>
                  <KanaCard
                    item={item}
                    showHiragana={showHiragana}
                    showKatakana={showKatakana}
                    showRomaji={showRomaji}
                    compact={compact}
                    onPress={setSelectedKana}
                  />
                </View>
              );
            })}
          </View>
        ))}
      </View>
    </ScrollView>
  );

  return (
    <View onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}>
      {/* 顶部标题栏：紧凑模式下隐藏标题，只保留开关 */}
      <View style={{ marginBottom: compact ? 6 : 12, alignItems: "center" }}>
        {!compact && (
          <>
            <Text style={{ fontSize: 28, fontWeight: "bold", color: "#0c4a6e" }}>
              {title}
            </Text>
            <Text style={{ fontSize: 14, color: "#6b7280", marginTop: 4 }}>
              {subtitle}
            </Text>
          </>
        )}

        {/* 清音/浊音/拗音 选项卡 */}
        <View style={{ flexDirection: "row", gap: compact ? 4 : 8, marginTop: compact ? 0 : 8, justifyContent: "center" }}>
          <Button size="sm" label="清音" variant={chartTab === 'seion' ? 'default' : 'outline'} onPress={() => setChartTab('seion')} />
          <Button size="sm" label="浊音" variant={chartTab === 'dakuon' ? 'default' : 'outline'} onPress={() => setChartTab('dakuon')} />
          <Button size="sm" label="拗音" variant={chartTab === 'youon' ? 'default' : 'outline'} onPress={() => setChartTab('youon')} />
        </View>

        {/* 平/片/罗马音 显隐开关 */}
        <View style={{ flexDirection: "row", gap: compact ? 4 : 8, marginTop: compact ? 4 : 8, justifyContent: "center" }}>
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

      {/* 音表渲染区域 */}
      {renderTable(currentData)}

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
              <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 12, marginBottom: 24, paddingBottom: 16, borderBottomWidth: 1, borderColor: '#e0f2fe' }}>
                <Text style={{ fontSize: 48, fontWeight: 'bold', color: '#0c4a6e' }}>{selectedKana.h}</Text>
                <Text style={{ fontSize: 32, fontWeight: '500', color: '#0ea5e9', marginBottom: 6 }}>{selectedKana.k}</Text>
                <Text style={{ fontSize: 24, color: '#9ca3af', marginBottom: 8, marginLeft: 'auto' }}>{selectedKana.r}</Text>
              </View>

              <Text style={{ fontSize: 16, fontWeight: '600', color: '#0369a1', marginBottom: 12 }}>
                扩展单词记忆
              </Text>

              {/* 关联单词库渲染 */}
              {getExamples(selectedKana.h).map((vocab, index) => (
                <View key={index} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#f0f9ff', padding: 16, borderRadius: 12, marginBottom: 8 }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#0c4a6e' }}>{vocab.word}</Text>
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
