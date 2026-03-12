import React, { useState, useRef, useEffect } from 'react';
import { Text, View, TextInput, KeyboardAvoidingView, Platform, ScrollView, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5 } from '@expo/vector-icons';
import { Button } from '../../components/ui/button';
import { KANA_DATA, KanaNode } from '../../constants/data';
import { KanaChart } from '../../components/KanaChart';

type QuizMode = 'hiragana' | 'katakana' | 'mixed';

interface QuizQuestion {
  node: KanaNode;
  displayType: 'h' | 'k'; // display either hiragana or katakana
}

// 提取并清洗有效数据
const FLAT_KANA_LIST = KANA_DATA.flat().filter((k): k is KanaNode => k !== null);

// 随机打乱数组
function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function PracticeScreen() {
  // 阶段状态: 'setup' | 'playing' | 'result'
  const [phase, setPhase] = useState<'setup' | 'playing' | 'result'>('setup');

  const [mode, setMode] = useState<QuizMode>('hiragana');
  const [count, setCount] = useState<number>(10);
  const [showRomajiHint, setShowRomajiHint] = useState<boolean>(false);

  // 测验数据与进程
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);

  // 用户输入与反馈
  const [inputValue, setInputValue] = useState('');
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [isChartVisible, setIsChartVisible] = useState<boolean>(false);

  // 标记当前题是否曾答错（答错重试后答对不计分）
  const [hasTriedWrong, setHasTriedWrong] = useState(false);

  const { width } = useWindowDimensions();
  const isSmallScreen = width < 768;

  // 输入框 ref，用于切题后主动重新聚焦
  const inputRef = useRef<TextInput>(null);

  // 答错或切到新题时立即聚焦输入框，只有答对（等待跳题）时不抢焦点
  useEffect(() => {
    if (phase === 'playing' && feedback !== 'correct') {
      inputRef.current?.focus();
    }
  }, [feedback, phase]);

  // 初始化题库
  const startQuiz = () => {
    const shuffled = shuffleArray(FLAT_KANA_LIST);
    const selected = shuffled.slice(0, count);

    const quizList = selected.map((node) => {
      let displayType: 'h' | 'k' = 'h';
      if (mode === 'katakana') displayType = 'k';
      else if (mode === 'mixed') displayType = Math.random() > 0.5 ? 'h' : 'k';

      return { node, displayType };
    });

    setQuestions(quizList);
    setCurrentIndex(0);
    setCorrectCount(0);
    setInputValue('');
    setFeedback('none');
    setHasTriedWrong(false);
    setPhase('playing');
  };

  // 提交检查
  const checkAnswer = () => {
    if (!inputValue.trim() || feedback !== 'none') return;

    const currentQ = questions[currentIndex];
    const isCorrect = inputValue.trim().toLowerCase() === currentQ.node.r.toLowerCase();

    if (isCorrect) {
      setFeedback('correct');
      // 只有首次答对才计分
      if (!hasTriedWrong) {
        setCorrectCount((prev: number) => prev + 1);
      }
      // 答对后自动跳下一题
      setTimeout(() => {
        if (currentIndex + 1 < questions.length) {
          setCurrentIndex((prev: number) => prev + 1);
          setInputValue('');
          setFeedback('none');
          setHasTriedWrong(false);
        } else {
          setPhase('result');
        }
      }, 800);
    } else {
      setFeedback('wrong');
      setHasTriedWrong(true);
    }
  };

  // 答错后重试：清空输入，恢复可编辑状态
  const retry = () => {
    setInputValue('');
    setFeedback('none');
  };

  const OptionButton = ({ label, active, onPress }: { label: string, active: boolean, onPress: () => void }) => (
    <Button
      label={label}
      onPress={onPress}
      variant={active ? 'default' : 'secondary'}
    />
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f0f9ff' }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          scrollEnabled={isSmallScreen || !(phase === 'playing' && isChartVisible)}
          contentContainerStyle={{
            flexGrow: 1,
            padding: phase === 'playing' ? 16 : 24,
            justifyContent: 'center',
            // 答题+对照表模式：放开宽度限制，让两列并排
            ...(phase === 'playing' ? {} : { maxWidth: 480, alignSelf: 'center' }),
            width: '100%',
          }}
        >

          {phase === 'setup' && (
            <View style={{ backgroundColor: 'white', padding: 24, borderRadius: 24, shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 }}>
              <FontAwesome5 name="swords" size={32} color="#0ea5e9" style={{ marginBottom: 16, alignSelf: 'center' }} />
              <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#0c4a6e', textAlign: 'center', marginBottom: 24 }}>
                设置你的记忆测验
              </Text>

              {/* 模式选择 */}
              <Text style={{ fontSize: 16, fontWeight: '600', color: '#0369a1', marginBottom: 12 }}>测验假名种类</Text>
              <View style={{ flexDirection: 'row', gap: 8, marginBottom: 24 }}>
                <View style={{ flex: 1 }}><OptionButton active={mode === 'hiragana'} label="平假名" onPress={() => setMode('hiragana')} /></View>
                <View style={{ flex: 1 }}><OptionButton active={mode === 'katakana'} label="片假名" onPress={() => setMode('katakana')} /></View>
                <View style={{ flex: 1 }}><OptionButton active={mode === 'mixed'} label="随机混合" onPress={() => setMode('mixed')} /></View>
              </View>

              {/* 数量选择 */}
              <Text style={{ fontSize: 16, fontWeight: '600', color: '#0369a1', marginBottom: 12 }}>题目数量</Text>
              <View style={{ flexDirection: 'row', gap: 8, marginBottom: 32 }}>
                <View style={{ flex: 1 }}><OptionButton active={count === 10} label="10题" onPress={() => setCount(10)} /></View>
                <View style={{ flex: 1 }}><OptionButton active={count === 20} label="20题" onPress={() => setCount(20)} /></View>
                <View style={{ flex: 1 }}><OptionButton active={count === 46} label="全部" onPress={() => setCount(FLAT_KANA_LIST.length)} /></View>
              </View>

              <Button label="开始挑战" variant="default" onPress={startQuiz} style={{ paddingVertical: 14 }} />
            </View>
          )}

          {phase === 'playing' && questions.length > 0 && (
            <View style={{ flex: 1, flexDirection: isSmallScreen ? 'column' : 'row', gap: 16, justifyContent: 'center', alignItems: isSmallScreen ? 'stretch' : 'flex-start' }}>

              {/* 答题区，大屏固定宽度，小屏撑满 */}
              <View style={{ width: isSmallScreen ? '100%' : 380 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16, alignItems: 'center' }}>
                  <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#6b7280' }}>
                    进度: {currentIndex + 1} / {questions.length}
                  </Text>
                  <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#10b981' }}>
                    得分: {correctCount}
                  </Text>
                </View>

                {/* 辅助工具栏：对照表 + 罗马音提示，练习中可随时切换 */}
                <View style={{ flexDirection: 'row', gap: 8, marginBottom: 16 }}>
                  <View style={{ flex: 1 }}>
                    <Button
                      label={isChartVisible ? "隐藏对照表" : "对照表"}
                      variant="outline"
                      size="sm"
                      onPress={() => setIsChartVisible(!isChartVisible)}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Button
                      label={showRomajiHint ? "隐藏提示" : "罗马音提示"}
                      variant={showRomajiHint ? "default" : "outline"}
                      size="sm"
                      onPress={() => setShowRomajiHint(!showRomajiHint)}
                    />
                  </View>
                </View>

                <View style={{ backgroundColor: 'white', padding: 24, borderRadius: 24, alignItems: 'center', shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 }}>
                  <Text style={{ fontSize: 96, fontWeight: 'bold', color: '#0c4a6e', marginBottom: showRomajiHint ? 8 : 24 }}>
                    {questions[currentIndex].displayType === 'h' ? questions[currentIndex].node.h : questions[currentIndex].node.k}
                  </Text>

                  {/* 初学者：抄写提示 */}
                  {showRomajiHint && (
                    <Text style={{ fontSize: 32, fontWeight: 'bold', color: '#9ca3af', marginBottom: 32, letterSpacing: 2 }}>
                      {questions[currentIndex].node.r}
                    </Text>
                  )}

                  <TextInput
                  ref={inputRef}
                  value={inputValue}
                  onChangeText={setInputValue}
                  onSubmitEditing={feedback === 'wrong' ? retry : checkAnswer}
                  placeholder="输入罗马音，比如 'ka'"
                  autoCapitalize="none"
                  autoCorrect={false}
                  editable={feedback !== 'correct'}
                  style={{
                    width: '100%',
                    backgroundColor: '#f3f4f6',
                    padding: 16,
                    borderRadius: 12,
                    fontSize: 20,
                    textAlign: 'center',
                    borderWidth: 2,
                    borderColor: feedback === 'correct' ? '#10b981' : feedback === 'wrong' ? '#ef4444' : '#e5e7eb',
                    color: feedback === 'correct' ? '#10b981' : feedback === 'wrong' ? '#ef4444' : '#111827',
                    marginBottom: 16
                  }}
                />

                {feedback === 'wrong' && (
                  <Text style={{ color: '#ef4444', fontSize: 18, fontWeight: 'bold', marginBottom: 16 }}>
                    正确的罗马音是: {questions[currentIndex].node.r}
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
                    label={feedback === 'none' ? "确认答案" : "正确！"}
                    variant="default"
                    onPress={checkAnswer}
                    disabled={feedback !== 'none'}
                    style={{
                      width: '100%',
                      backgroundColor: feedback === 'correct' ? '#10b981' : '#0ea5e9'
                    }}
                  />
                )}
              </View>
            </View>

            {/* 对照表：小屏在下方铺满，大屏在右侧固定宽度 */}
            {isChartVisible && (
              <View style={{ width: isSmallScreen ? '100%' : 420, backgroundColor: 'white', padding: 10, borderRadius: 16, shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 }}>
                <KanaChart compact />
              </View>
            )}

          </View>
          )}

          {phase === 'result' && (
            <View style={{ backgroundColor: 'white', padding: 32, borderRadius: 24, alignItems: 'center', shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 }}>
              <FontAwesome5 name="medal" size={64} color="#fbbf24" style={{ marginBottom: 24 }} />
              <Text style={{ fontSize: 32, fontWeight: 'bold', color: '#1f2937', marginBottom: 8 }}>
                挑战完成!
              </Text>
              <Text style={{ fontSize: 20, color: '#4b5563', marginBottom: 32 }}>
                你答对了 {correctCount} / {questions.length} 题
              </Text>

              <View style={{ width: '100%', gap: 12 }}>
                <Button label="再来一局" variant="default" onPress={() => setPhase('setup')} />
              </View>
            </View>
          )}

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
