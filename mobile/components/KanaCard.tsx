import React from "react";
import { Pressable, Alert } from "react-native";
import Animated, { FadeIn, FadeOut, useSharedValue, useAnimatedStyle, withSpring } from "react-native-reanimated";
import * as Speech from "expo-speech";

// 模块级 TTS 语音检测缓存，只在首次调用时异步检测一次
let _voiceChecked = false;
let _hasJapaneseVoice = false;
let _alertShown = false;

async function speakJapanese(text: string) {
  Speech.stop();
  if (!_voiceChecked) {
    try {
      const voices = await Speech.getAvailableVoicesAsync();
      _hasJapaneseVoice = voices.some(v => v.language?.startsWith('ja'));
    } catch {
      _hasJapaneseVoice = false;
    }
    _voiceChecked = true;

    if (!_hasJapaneseVoice && !_alertShown) {
      _alertShown = true;
      Alert.alert(
        '日语发音不可用',
        '您的设备未安装日语语音包，无法朗读假名。\n\n请前往：系统设置 → 语言与输入法 → 文字转语音 → Google TTS → 安装日语语音数据。',
        [{ text: '知道了' }]
      );
      return;
    }
  }

  if (_hasJapaneseVoice) {
    Speech.speak(text, { language: 'ja-JP', rate: 0.4, pitch: 1.0, volume: 1.0 });
  }
}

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
        speakJapanese(item.h);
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
                style={{ fontSize: kanaSize, fontWeight: "600", color: "#0c4a6e" }}
              >
                {item.h}
              </Animated.Text>
            )}
            {showKatakana && (
              <Animated.Text
                entering={FAST_IN}
                exiting={FAST_OUT}
                style={{ fontSize: kanaSize, fontWeight: "600", color: showHiragana ? "#0ea5e9" : "#0c4a6e" }}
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
              color: "#7dd3fc",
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
