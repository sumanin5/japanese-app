import React, { useState, useRef, useEffect } from 'react';
import { Text, View, TextInput, KeyboardAvoidingView, Platform, ScrollView, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5 } from '@expo/vector-icons';
import { Button } from '../../components/ui/button';
import { KanaChart } from '../../components/KanaChart';
import { HIRAGANA_SENTENCES, KATAKANA_SENTENCES, generateRandomKana, kanaToRomaji } from '../../constants/sentences';

// 打字模式
type TypingMode = 'hiragana_sentence' | 'katakana_sentence' | 'random_hiragana' | 'random_katakana';

// 当前正在打的一道题
interface TypingItem {
  display: string;  // 显示的假名文字
  romaji: string;   // 正确的罗马音
}

// 随机打乱数组
function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 根据模式生成下一题
function generateItem(mode: TypingMode, pool: string[], poolIndex: number): { item: TypingItem, nextIndex: number } {
  if (mode === 'random_hiragana') {
    const g = generateRandomKana('h');
    return { item: { display: g.display, romaji: g.romaji }, nextIndex: poolIndex };
  }
  if (mode === 'random_katakana') {
    const g = generateRandomKana('k');
    return { item: { display: g.display, romaji: g.romaji }, nextIndex: poolIndex };
  }

  // 句子模式：从洗好的牌堆里依次抽取，用完了重新洗
  const sentence = pool[poolIndex % pool.length];
  return {
    item: { display: sentence, romaji: kanaToRomaji(sentence) },
    nextIndex: poolIndex + 1,
  };
}

export default function TypingScreen() {
  const [phase, setPhase] = useState<'setup' | 'playing'>('setup');
  const [mode, setMode] = useState<TypingMode>('hiragana_sentence');
  const [showHint, setShowHint] = useState(false);
  const [isChartVisible, setIsChartVisible] = useState(false);

  // 无限流控制
  const [pool, setPool] = useState<string[]>([]);
  const [poolIndex, setPoolIndex] = useState(0);
  const [currentItem, setCurrentItem] = useState<TypingItem | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [totalCount, setTotalCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');

  // 标记当前题是否曾答错（答错重试后答对不计分）
  const [hasTriedWrong, setHasTriedWrong] = useState(false);

  const { width } = useWindowDimensions();
  const isSmallScreen = width < 768;

  const inputRef = useRef<TextInput>(null);

  // 答错或切到新题时立即聚焦输入框，只有答对（等待跳题）时不抢焦点
  useEffect(() => {
    if (phase === 'playing' && feedback !== 'correct') {
      inputRef.current?.focus();
    }
  }, [feedback, phase]);

  // 开始练习
  const startPractice = () => {
    let shuffled: string[] = [];
    if (mode === 'hiragana_sentence') {
      shuffled = shuffleArray(HIRAGANA_SENTENCES);
    } else if (mode === 'katakana_sentence') {
      shuffled = shuffleArray(KATAKANA_SENTENCES);
    }
    setPool(shuffled);

    const { item, nextIndex } = generateItem(mode, shuffled, 0);
    setCurrentItem(item);
    setPoolIndex(nextIndex);
    setTotalCount(0);
    setCorrectCount(0);
    setInputValue('');
    setFeedback('none');
    setHasTriedWrong(false);
    setPhase('playing');
  };

  // 加载下一题
  const loadNext = () => {
    const { item, nextIndex } = generateItem(mode, pool, poolIndex);
    setCurrentItem(item);
    setPoolIndex(nextIndex);
    setInputValue('');
    setFeedback('none');
    setHasTriedWrong(false);
  };

  // 提交检查
  const checkAnswer = () => {
    if (!inputValue.trim() || !currentItem || feedback !== 'none') return;

    // 去掉空格后比较（允许用户不打空格）
    const userClean = inputValue.trim().toLowerCase().replace(/\s+/g, '');
    const answerClean = currentItem.romaji.toLowerCase().replace(/\s+/g, '');
    const isCorrect = userClean === answerClean;

    if (isCorrect) {
      setFeedback('correct');
      // 只有首次答对才计分
      if (!hasTriedWrong) {
        setTotalCount((prev: number) => prev + 1);
        setCorrectCount((prev: number) => prev + 1);
      }
      // 答对后自动跳下一题
      setTimeout(loadNext, 600);
    } else {
      // 答错：仅在首次答错时计入总题数
      if (!hasTriedWrong) {
        setTotalCount((prev: number) => prev + 1);
      }
      setFeedback('wrong');
      setHasTriedWrong(true);
    }
  };

  // 答错后重试：清空输入，恢复可编辑状态
  const retry = () => {
    setInputValue('');
    setFeedback('none');
  };

  const OptionButton = ({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) => (
    <Button label={label} onPress={onPress} variant={active ? 'default' : 'secondary'} />
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f0f9ff' }}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView
          scrollEnabled={isSmallScreen || !(phase === 'playing' && isChartVisible)}
          contentContainerStyle={{
            flexGrow: 1,
            padding: phase === 'playing' ? 16 : 24,
            justifyContent: 'center',
            ...(phase === 'playing' ? {} : { maxWidth: 480, alignSelf: 'center' }),
            width: '100%',
          }}
        >

          {/* ===== 设置页 ===== */}
          {phase === 'setup' && (
            <View style={{ backgroundColor: 'white', padding: 24, borderRadius: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 }}>
              <FontAwesome5 name="keyboard" size={32} color="#0ea5e9" style={{ marginBottom: 16, alignSelf: 'center' }} />
              <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#0c4a6e', textAlign: 'center', marginBottom: 24 }}>
                打字道场
              </Text>
              <Text style={{ fontSize: 14, color: '#6b7280', textAlign: 'center', marginBottom: 24 }}>
                无限流模式 · 不设终点 · 随时退出
              </Text>

              {/* 模式选择 */}
              <Text style={{ fontSize: 16, fontWeight: '600', color: '#0369a1', marginBottom: 12 }}>练习模式</Text>
              <View style={{ gap: 8, marginBottom: 32 }}>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  <View style={{ flex: 1 }}><OptionButton active={mode === 'hiragana_sentence'} label="平假名句子" onPress={() => setMode('hiragana_sentence')} /></View>
                  <View style={{ flex: 1 }}><OptionButton active={mode === 'katakana_sentence'} label="片假名句子" onPress={() => setMode('katakana_sentence')} /></View>
                </View>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  <View style={{ flex: 1 }}><OptionButton active={mode === 'random_hiragana'} label="平假名随机组合" onPress={() => setMode('random_hiragana')} /></View>
                  <View style={{ flex: 1 }}><OptionButton active={mode === 'random_katakana'} label="片假名随机组合" onPress={() => setMode('random_katakana')} /></View>
                </View>
              </View>

              <Button label="开始练习" variant="default" onPress={startPractice} />
            </View>
          )}

          {/* ===== 练习页 ===== */}
          {phase === 'playing' && currentItem && (
            <View style={{ flex: 1, flexDirection: isSmallScreen ? 'column' : 'row', gap: 16, justifyContent: 'center', alignItems: isSmallScreen ? 'stretch' : 'flex-start' }}>

              {/* 主区域，大屏固定宽度，小屏撑满 */}
              <View style={{ width: isSmallScreen ? '100%' : 480 }}>
                {/* 顶部状态栏 */}
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <Button label="退出" variant="outline" size="sm" onPress={() => setPhase('setup')} />

                  {/* 辅助工具栏：练习中随时切换 */}
                  <View style={{ flexDirection: 'row', gap: 8 }}>
                    <Button
                      label={isChartVisible ? '隐藏对照表' : '对照表'}
                      variant="outline"
                      size="sm"
                      onPress={() => setIsChartVisible(!isChartVisible)}
                    />
                    <Button
                      label={showHint ? '隐藏提示' : '罗马音提示'}
                      variant={showHint ? 'default' : 'outline'}
                      size="sm"
                      onPress={() => setShowHint(!showHint)}
                    />
                  </View>

                  <View style={{ flexDirection: 'row', gap: 12 }}>
                    <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#10b981' }}>✓ {correctCount}</Text>
                    <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#ef4444' }}>✗ {totalCount - correctCount}</Text>
                  </View>
                </View>

                {/* 出题卡片 */}
                <View style={{
                  backgroundColor: 'white',
                  padding: 32,
                  borderRadius: 24,
                  alignItems: 'center',
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.05,
                  shadowRadius: 10,
                  elevation: 2,
                  borderWidth: 3,
                  borderColor: feedback === 'correct' ? '#10b981' : feedback === 'wrong' ? '#ef4444' : 'transparent',
                }}>
                  {/* 假名展示区 */}
                  <Text style={{
                    fontSize: currentItem.display.length > 10 ? 28 : currentItem.display.length > 5 ? 42 : 64,
                    fontWeight: 'bold',
                    color: '#0c4a6e',
                    marginBottom: showHint ? 8 : 24,
                    textAlign: 'center',
                    letterSpacing: 4,
                  }}>
                    {currentItem.display}
                  </Text>

                  {/* 罗马音抄写提示 */}
                  {showHint && (
                    <Text style={{ fontSize: 20, color: '#9ca3af', marginBottom: 24, letterSpacing: 2, textAlign: 'center' }}>
                      {currentItem.romaji}
                    </Text>
                  )}

                  {/* 输入框 */}
                  <TextInput
                    ref={inputRef}
                    value={inputValue}
                    onChangeText={setInputValue}
                    onSubmitEditing={feedback === 'wrong' ? retry : checkAnswer}
                    placeholder="输入罗马音后按回车"
                    autoCapitalize="none"
                    autoCorrect={false}
                    editable={feedback !== 'correct'}
                    style={{
                      width: '100%',
                      backgroundColor: '#f9fafb',
                      padding: 16,
                      borderRadius: 12,
                      fontSize: 20,
                      textAlign: 'center',
                      borderWidth: 2,
                      borderColor: feedback === 'correct' ? '#10b981' : feedback === 'wrong' ? '#ef4444' : '#e5e7eb',
                      color: feedback === 'correct' ? '#10b981' : feedback === 'wrong' ? '#ef4444' : '#111827',
                      marginBottom: 16,
                    }}
                  />

                  {/* 错误时显示正确答案 */}
                  {feedback === 'wrong' && (
                    <Text style={{ color: '#ef4444', fontSize: 16, fontWeight: 'bold', textAlign: 'center', marginBottom: 12 }}>
                      正确答案: {currentItem.romaji}
                    </Text>
                  )}

                  {feedback === 'wrong' ? (
                    <Button
                      label="重试"
                      variant="default"
                      onPress={retry}
                      style={{ width: '100%', backgroundColor: '#f59e0b' }}
                    />
                  ) : (
                    <Button
                      label={feedback === 'none' ? '确认 (或按回车)' : '正确!'}
                      variant="default"
                      onPress={checkAnswer}
                      disabled={feedback !== 'none'}
                      style={{
                        width: '100%',
                        backgroundColor: feedback === 'correct' ? '#10b981' : '#0ea5e9',
                      }}
                    />
                  )}
                </View>

                {/* 无限流提示 */}
                <Text style={{ fontSize: 14, color: '#9ca3af', textAlign: 'center', marginTop: 16 }}>
                  ∞ 无限流模式 · 已完成 {totalCount} 题 · 正确率 {totalCount > 0 ? Math.round(correctCount / totalCount * 100) : 0}%
                </Text>
              </View>

              {/* 对照表：小屏在下方铺满，大屏在右侧固定宽度 */}
              {isChartVisible && (
                <View style={{ width: isSmallScreen ? '100%' : 420, backgroundColor: 'white', padding: 10, borderRadius: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 }}>
                  <KanaChart compact />
                </View>
              )}

            </View>
          )}

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
