// 给每一个假名关联高频、具象化的初阶日语词汇
export const VOCAB_DATA: Record<string, { word: string; romaji: string; translation: string }[]> = {
  // A 行
  "あ": [{ word: "あめ", romaji: "a me", translation: "雨 / 糖果" }, { word: "あか", romaji: "a ka", translation: "红色" }],
  "い": [{ word: "いぬ", romaji: "i nu", translation: "狗" }, { word: "いま", romaji: "i ma", translation: "现在" }],
  "う": [{ word: "うみ", romaji: "u mi", translation: "海" }, { word: "うた", romaji: "u ta", translation: "歌曲" }],
  "え": [{ word: "えき", romaji: "e ki", translation: "车站" }, { word: "えん", romaji: "e n", translation: "日元" }],
  "お": [{ word: "おかね", romaji: "o ka ne", translation: "钱" }, { word: "おとこ", romaji: "o to ko", translation: "男人" }],

  // Ka 行
  "か": [{ word: "かさ", romaji: "ka sa", translation: "雨伞" }, { word: "かぞく", romaji: "ka zo ku", translation: "家人" }],
  "き": [{ word: "きのう", romaji: "ki no u", translation: "昨天" }, { word: "きせつ", romaji: "ki se tsu", translation: "季节" }],
  "く": [{ word: "くつ", romaji: "ku tsu", translation: "鞋子" }, { word: "くるま", romaji: "ku ru ma", translation: "汽车" }],
  "け": [{ word: "けさ", romaji: "ke sa", translation: "今天早上" }, { word: "けっこん", romaji: "ke kkon", translation: "结婚" }],
  "こ": [{ word: "こども", romaji: "ko do mo", translation: "孩子" }, { word: "こころ", romaji: "ko ko ro", translation: "心" }],

  // Sa 行
  "さ": [{ word: "さくら", romaji: "sa ku ra", translation: "樱花" }, { word: "さかな", romaji: "sa ka na", translation: "鱼" }],
  "し": [{ word: "しろい", romaji: "shi ro i", translation: "白色的" }, { word: "しごと", romaji: "shi go to", translation: "工作" }],
  "す": [{ word: "すし", romaji: "su shi", translation: "寿司" }, { word: "すいか", romaji: "su i ka", translation: "西瓜" }],
  "せ": [{ word: "せかい", romaji: "se ka i", translation: "世界" }, { word: "せんせい", romaji: "se n se i", translation: "老师" }],
  "そ": [{ word: "そら", romaji: "so ra", translation: "天空" }, { word: "そと", romaji: "so to", translation: "外面" }],

  // Ta 行
  "た": [{ word: "たべもの", romaji: "ta be mo no", translation: "食物" }, { word: "たまご", romaji: "ta ma go", translation: "鸡蛋" }],
  "ち": [{ word: "ちち", romaji: "chi chi", translation: "爸爸" }, { word: "ちかてつ", romaji: "chi ka te tsu", translation: "地铁" }],
  "つ": [{ word: "つき", romaji: "tsu ki", translation: "月亮" }, { word: "つくえ", romaji: "tsu ku e", translation: "桌子" }],
  "て": [{ word: "てがみ", romaji: "te ga mi", translation: "信件" }, { word: "てんき", romaji: "te n ki", translation: "天气" }],
  "と": [{ word: "ともだち", romaji: "to mo da chi", translation: "朋友" }, { word: "とけい", romaji: "to ke i", translation: "钟表" }],

  // Na 行
  "な": [{ word: "なまえ", romaji: "na ma e", translation: "名字" }, { word: "なつ", romaji: "na tsu", translation: "夏天" }],
  "に": [{ word: "にく", romaji: "ni ku", translation: "肉" }, { word: "にほん", romaji: "ni ho n", translation: "日本" }],
  "ぬ": [{ word: "ぬいぐるみ", romaji: "nu i gu ru mi", translation: "毛绒玩具" }, { word: "ぬの", romaji: "nu no", translation: "布料" }],
  "ね": [{ word: "ねこ", romaji: "ne ko", translation: "猫" }, { word: "ねむい", romaji: "ne mu i", translation: "困倦的" }],
  "の": [{ word: "のみもの", romaji: "no mi mo no", translation: "饮料" }, { word: "のりもの", romaji: "no ri mo no", translation: "交通工具" }],

  // Ha 行
  "は": [{ word: "はな", romaji: "ha na", translation: "花 / 鼻子" }, { word: "はる", romaji: "ha ru", translation: "春天" }],
  "ひ": [{ word: "ひこうき", romaji: "hi ko u ki", translation: "飞机" }, { word: "ひかり", romaji: "hi ka ri", translation: "光" }],
  "ふ": [{ word: "ふね", romaji: "fu ne", translation: "船" }, { word: "ふゆ", romaji: "fu yu", translation: "冬天" }],
  "へ": [{ word: "へや", romaji: "he ya", translation: "房间" }, { word: "へいわ", romaji: "he i wa", translation: "和平" }],
  "ほ": [{ word: "ほん", romaji: "ho n", translation: "书" }, { word: "ほし", romaji: "ho shi", translation: "星星" }],

  // Ma 行
  "ま": [{ word: "まち", romaji: "ma chi", translation: "城市 / 街道" }, { word: "まど", romaji: "ma do", translation: "窗户" }],
  "み": [{ word: "みず", romaji: "mi zu", translation: "水" }, { word: "みせ", romaji: "mi se", translation: "商店" }],
  "む": [{ word: "むし", romaji: "mu shi", translation: "虫子" }, { word: "むずかしい", romaji: "mu zu ka shi i", translation: "困难的" }],
  "め": [{ word: "めがね", romaji: "me ga ne", translation: "眼镜" }, { word: "め", romaji: "me", translation: "眼睛" }],
  "も": [{ word: "もも", romaji: "mo mo", translation: "桃子" }, { word: "もり", romaji: "mo ri", translation: "森林" }],

  // Ya 行
  "や": [{ word: "やま", romaji: "ya ma", translation: "山" }, { word: "やすみ", romaji: "ya su mi", translation: "休息 / 假期" }],
  "ゆ": [{ word: "ゆき", romaji: "yu ki", translation: "雪" }, { word: "ゆめ", romaji: "yu me", translation: "梦" }],
  "よ": [{ word: "よる", romaji: "yo ru", translation: "夜晚" }, { word: "よむ", romaji: "yo mu", translation: "阅读" }],

  // Ra 行
  "ら": [{ word: "らいねん", romaji: "ra i ne n", translation: "明年" }, { word: "ラーメン", romaji: "ra a me n", translation: "拉面" }],
  "り": [{ word: "りんご", romaji: "ri n go", translation: "苹果" }, { word: "りょこう", romaji: "ryo ko u", translation: "旅行" }],
  "る": [{ word: "るす", romaji: "ru su", translation: "不在家" }, { word: "ルール", romaji: "ru u ru", translation: "规则" }],
  "れ": [{ word: "れいぞうこ", romaji: "re i zo u ko", translation: "冰箱" }, { word: "れきし", romaji: "re ki shi", translation: "历史" }],
  "ろ": [{ word: "ろく", romaji: "ro ku", translation: "六" }, { word: "ろうそく", romaji: "ro u so ku", translation: "蜡烛" }],

  // Wa, Wo, N
  "わ": [{ word: "わたし", romaji: "wa ta shi", translation: "我" }, { word: "わかる", romaji: "wa ka ru", translation: "明白 / 懂" }],
  "を": [{ word: "空を飛ぶ", romaji: "so ra *o to bu", translation: "在天空中飞 (を通常做助词)" }],
  "ん": [{ word: "しんかんせん", romaji: "shi n ka n se n", translation: "新干线" }, { word: "ほん", romaji: "ho n", translation: "书 (末尾)" }],
};

// 智能词库提取函数
export function getExamples(hiragana: string) {
  return VOCAB_DATA[hiragana] || [{ word: "暂无例词", romaji: "-", translation: `可以尝试搜索包含 ${hiragana} 的词汇` }];
}
