import React from "react";
import { Pressable } from "react-native";
import Animated, { LinearTransition, FadeIn, FadeOut, useSharedValue, useAnimatedStyle, withSpring } from "react-native-reanimated";
import * as Speech from "expo-speech";

// 配置全局急速动画参数 (150ms 的爽快感)
const FAST_LAYOUT = LinearTransition.duration(150);
const FAST_IN = FadeIn.duration(150);
const FAST_OUT = FadeOut.duration(100);

interface KanaCardProps {
  item: { h: string; k: string; r: string };
  showHiragana: boolean;
  showKatakana: boolean;
  showRomaji: boolean;
  onPress: (item: { h: string; k: string; r: string }) => void;
}

export function KanaCard({
  item,
  showHiragana,
  showKatakana,
  showRomaji,
  onPress,
}: KanaCardProps) {
  // 定义控制卡片缩放比例的共享动画变量
  const scale = useSharedValue(1);

  // 绑定动画样式
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  // 物理弹簧参数：刚度高，阻尼合适，手感脆
  const springConfig = { damping: 12, stiffness: 300 };

  return (
    <Pressable
      style={{ flex: 1 }}
      onPressIn={() => {
        scale.value = withSpring(0.9, springConfig); // 按下时缩小到 90%
      }}
      onPressOut={() => {
        scale.value = withSpring(1, springConfig); // 松开时回弹
      }}
      onPress={() => {
        // 1. 瞬间掐断
        Speech.stop();
        // 2. 将语速降低到 0.4（极度慢且清晰），音量最大 1.0
        Speech.speak(item.h, { 
          language: 'ja-JP',
          rate: 0.4,   // 巨幅降速，专门用来感受清晰度
          pitch: 1.0,  // 平稳音调
          volume: 1.0  // 音量拉满
        });
        // 3. 同时把当前点中的卡片数据抛给首页去弹大抽屉！
        onPress(item);
      }}
    >
      <Animated.View
        style={[
          {
            flex: 1,
            paddingVertical: 6,
            backgroundColor: "#ffffff",
            borderRadius: 8,
            alignItems: "center",
            justifyContent: "center",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.05,
            shadowRadius: 2,
            elevation: 1,
          },
          animatedStyle, // 将绑定了 scale 的缩放样式注入
        ]}
      >
      {(showHiragana || showKatakana) && (
        <Animated.View
          layout={FAST_LAYOUT}
          style={{ flexDirection: "row", alignItems: "center", gap: 4 }}
        >
          {showHiragana && (
            <Animated.Text
              layout={FAST_LAYOUT}
              entering={FAST_IN}
              exiting={FAST_OUT}
              style={{ fontSize: 16, fontWeight: "600", color: "#111827" }}
            >
              {item.h}
            </Animated.Text>
          )}
          {showKatakana && (
            <Animated.Text
              layout={FAST_LAYOUT}
              entering={FAST_IN}
              exiting={FAST_OUT}
              style={{
                fontSize: 16,
                fontWeight: "600",
                // 当平假名被藏起时，“升级”为主角色，用回 27 深度黑色
                color: showHiragana ? "#6b7280" : "#111827",
              }}
            >
              {item.k}
            </Animated.Text>
          )}
        </Animated.View>
      )}

      {showRomaji && (
        <Animated.Text
          layout={FAST_LAYOUT}
          entering={FAST_IN}
          exiting={FAST_OUT}
          style={{
            fontSize: 16,
            fontWeight: "600",
            color: "#9ca3af",
            marginTop: (showHiragana || showKatakana) ? 2 : 0,
          }}
        >
          {item.r}
        </Animated.Text>
      )}
      </Animated.View>
    </Pressable>
  );
}
