import React from "react";
import { Pressable } from "react-native";
import Animated, { FadeIn, FadeOut, useSharedValue, useAnimatedStyle, withSpring } from "react-native-reanimated";
import * as Speech from "expo-speech";

// 只保留淡入淡出，移除 LinearTransition（布局测量是性能瓶颈）
const FAST_IN = FadeIn.duration(150);
const FAST_OUT = FadeOut.duration(100);

interface KanaCardProps {
  item: { h: string; k: string; r: string };
  showHiragana: boolean;
  showKatakana: boolean;
  showRomaji: boolean;
  compact?: boolean; // 紧凑模式：用于练习页侧边对照表
  onPress: (item: { h: string; k: string; r: string }) => void;
}

export const KanaCard = React.memo(function KanaCard({
  item,
  showHiragana,
  showKatakana,
  showRomaji,
  compact = false,
  onPress,
}: KanaCardProps) {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));
  const springConfig = { damping: 12, stiffness: 300 };

  const kanaSize = compact ? 11 : 16;
  const romajiSize = compact ? 10 : 16;
  const cardPadding = compact ? 3 : 6;

  return (
    <Pressable
      style={{ flex: 1 }}
      onPressIn={() => { scale.value = withSpring(0.9, springConfig); }}
      onPressOut={() => { scale.value = withSpring(1, springConfig); }}
      onPress={() => {
        Speech.stop();
        Speech.speak(item.h, { language: 'ja-JP', rate: 0.4, pitch: 1.0, volume: 1.0 });
        onPress(item);
      }}
    >
      <Animated.View
        style={[
          {
            flex: 1,
            paddingVertical: cardPadding,
            backgroundColor: "#ffffff",
            borderRadius: compact ? 4 : 8,
            alignItems: "center",
            justifyContent: "center",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.05,
            shadowRadius: 2,
            elevation: 1,
          },
          animatedStyle,
        ]}
      >
        {(showHiragana || showKatakana) && (
          <Animated.View style={{ flexDirection: "row", alignItems: "center", gap: compact ? 2 : 4 }}>
            {showHiragana && (
              <Animated.Text
                entering={FAST_IN}
                exiting={FAST_OUT}
                style={{ fontSize: kanaSize, fontWeight: "600", color: "#111827" }}
              >
                {item.h}
              </Animated.Text>
            )}
            {showKatakana && (
              <Animated.Text
                entering={FAST_IN}
                exiting={FAST_OUT}
                style={{ fontSize: kanaSize, fontWeight: "600", color: showHiragana ? "#6b7280" : "#111827" }}
              >
                {item.k}
              </Animated.Text>
            )}
          </Animated.View>
        )}

        {showRomaji && (
          <Animated.Text
            entering={FAST_IN}
            exiting={FAST_OUT}
            style={{
              fontSize: romajiSize,
              fontWeight: "600",
              color: "#9ca3af",
              marginTop: (showHiragana || showKatakana) ? 1 : 0,
            }}
          >
            {item.r}
          </Animated.Text>
        )}
      </Animated.View>
    </Pressable>
  );
});
