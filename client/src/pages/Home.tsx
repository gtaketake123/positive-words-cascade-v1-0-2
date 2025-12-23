import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Pause, Play, Settings, X, ArrowDown, ArrowUp, Upload, Plus, Trash2, Palette, RefreshCw, Sparkles, Waves } from "lucide-react";

// ポジティブな日本語の言葉
const DEFAULT_POSITIVE_WORDS = [
  'あなたは素晴らしい', '今この瞬間を楽しもう', '幸運が訪れる', 'できる', 'ありがとう', '大丈夫', 'やれば出来る', '笑顔で過ごそう', '前向きに', 'チャレンジしよう',
  '成功する', '愛される', '幸せ', '感謝', '希望', '心が安らぐ', 'リラックス', '落ち着こう', 'やる気が出る', '元気が出る',
  '明るく', '楽しく', '優しく', '強く', '自信を持とう', '今を生きる', '最高の一日', 'ありのまま', '心配ない', 'うまくいく',
  '信じよう', '輝いている', '素敵', '美しい', '愛してる', '応援してる', '頑張って', 'ファイト', '負けないで', '勇気を出して',
  '一歩ずつ', '焦らないで', 'ゆっくりでいい', '自分らしく', '自分を信じて', '自分を大切に', '自分を愛して', '今日も良い日', '明日はもっと良くなる', 'きっと大丈夫',
  '必ずできる', 'あなたならできる', '可能性は無限', '夢は叶う', '奇跡は起こる', '運が良い', 'ツイてる', 'ラッキー', 'ハッピー', 'ピース',
  'あなたはあなたであればいい', '自分なんかダメだなんて思わない', '他人と比べなくていい', '自分の良さに気づこう', '幸せだと思えることを続けよう', '明けない夜はない',
  'やまない雨はない', '良いことが必ずやってくる', '自分で自分を褒めてあげよう', '今日がよくなかっただけ', '生まれたことに感謝', '自分らしい人生を歩もう', 'その人にしか出せない輝きがある', '自分を信じてあげよう', '自分が持っているものを大切に', '小さな幸せを実感しよう',
  '自分のやりたいようにやってみよう', 'いくつになっても可能性は無限', '過去にとらわれすぎない', '前を向いて進おう', '自分の魅力や才能に自信を持とう', '身体をいたわる時間を作ろう', '当たり前の日々の大切さを感じよう', '普通の幸せのありがたさ', '前に進んでみよう', '新しい景色が見えてくる',
  'ぶれない芯を持とう', '幸せは周りにあふれている', '助けてくれる人が近くにいる', '自分らしさを見失わない', '一人ではない', '支え合って生きている', '心を整える', '自分を好きになる', '心豊かに生きる', '希望を持ち続ける',
  'ありのままの自分を受け入れる', 'ありのままの自分を愛する', '内側から美しく輝く', '一日の始まりを丁寧に', '本当の自分を見つける', '楽しいことに想いをはせる', '感謝の気持ちを持つ', '幸せを実感する', '心を磨く', 'きっと良くなる',
  '生きているだけで価値がある', '前向きに気持ちを向上させる', '心が軽くなる', '自分の心のコップを満たす', '深呼吸しよう', '肩の力を抜こう', '今日生きていることに感謝', 'すべて上手くいっている', '自分は運がいい', '今日もいい日だった',
  'おはよう、素敵な一日を', 'おやすみ、良い夢を', '今日もお疲れ様', 'よく頑張ったね', 'えらいね', 'すごいね', 'さすがだね', '素晴らしい', '最高', '完璧',
  'あなたがいると場が和む', '一緒にいるとポジティブになれる', '癒されるよ', '笑顔が素敵だね', '気が利くよね', '気配りが上手だね', 'キラキラしているね', '行動力があるね', '誰からも好かれるタイプだよね', 'ファッションセンスがいいよね', '勇気があるね',
  '前向きで励みになる', '意見が的確だよね', '集中力があるよね', '話し上手だよね', '聞き上手だよね', '信頼しているよ', '頼りになるよ', '器が大きいね', '存在感があるね', 'センスがあるね',
  '人間味があるね', '手際がいいね', '豪快だね', 'ひとりできたんだね', '今日も元気いっぱいだね', 'お友だちに優しいところが素敵だね', 'お手伝いしてくれて助かったよ、ありがとう', 'ママ（パパ）は◯◯ちゃんのことが正しいと思うよ', 'チャレンジしたことがすごいんだよ', 'よく気づくことができたね',
  'ママ（パパ）はどんなことがあっても◯◯ちゃんを応援するからね', '◯◯ちゃんがいるだけで幸せだよ', 'やればできるんだね', 'さすがだね', '最後までやり遂げたことがすごいことだよ', '諦めない姿が素敵だよ', 'みんなを元気にしてくれるね', '自分の意見を言えるのはすごいね', '努力しているのは知っているよ', 'すっかり大人になったね',
  '思い切ってやってごらん', 'がんばっているのは知っているからね', '本当に助かっているよ', 'よく気づいてくれるよね', 'がんばりすぎないことも大切だよ', '自分も◯◯さんみたいになりたいです', '本当になんでも知っていますよね',
  '自分を責めないで', '大丈夫、あなたは一人じゃない', 'ゆっくり休んでね', 'あなたのペースでいいよ', '無理しないでね', 'いつもありがとう', '感謝しています', 'あなたの存在が宝物', 'あなたは愛されている', 'あなたは大切な人',
  'あなたの笑顔が世界を救う', 'あなたは光だ', 'あなたは希望だ', 'あなたは奇跡だ', 'あなたは美しい', 'あなたは強い', 'あなたは優しい', 'あなたは賢い', 'あなたは正しい', 'あなたは自由だ',
  'あなたの未来は明るい', 'あなたの可能性は無限大', 'あなたの夢は叶う', 'あなたの願いは届く', 'あなたの心は清らか', 'あなたの魂は輝いている', 'あなたの人生は素晴らしい', 'あなたの選択は間違っていない', 'あなたの決断を信じる', 'あなたの直感を大切に',
  '自分を許すこと', '過去は変えられないが未来は変えられる', '失敗は成功のもと', 'ピンチはチャンス', '困難を乗り越えられる力がある', '試練は成長の機会', '雨のち晴れ', '明けない夜はない', '冬は必ず春となる', '塞翁が馬',
  '一期一会を大切に', '今を生きる', '感謝の気持ちを忘れずに', '愛と光に満たされている', 'すべてはうまくいっている', '宇宙はあなたを応援している', '神様はあなたを見守っている', 'ご先祖様に感謝', '生かされていることに感謝', 'ありがとうの魔法',
  '愛してるの力', '幸せはいつも自分の心が決める', '心が変われば行動が変わる', '行動が変われば習慣が変わる', '習慣が変われば人格が変わる', '人格が変われば運命が変わる', '運命が変われば人生が変わる', '人生は一度きり', '後悔のないように生きる', '自分らしく輝く',
  '自分を大切にする時間', '心と体を休める', '深呼吸でリフレッシュ', '自然の力に癒される', '音楽の力に癒される', 'アートの力に癒される', '読書の力に癒される', '映画の力に癒される', '旅の力に癒される', '食の力に癒される',
  '笑う門には福来る', '病は気から', '健康第一', '笑顔が一番', 'ポジティブ思考', 'ネガティブな感情も大切', '感情を解放する', '泣きたいときは泣けばいい', '怒りたいときは怒ればいい', 'ありのままの自分を表現',
  '他人の評価を気にしない', '自分軸で生きる', '自分の価値は自分で決める', '自分を愛する', '自分を尊重する', '自分を信頼する', '自分を信じる', '自分を許す', '自分を褒める', '自分を励ます',
  'あなたは唯一無二の存在', 'あなたはかけがえのない存在', 'あなたは特別な存在', 'あなたは愛されるために生まれてきた', 'あなたは幸せになるために生まれてきた', 'あなたは夢を叶えるために生まれてきた', 'あなたは使命を果たすために生まれてきた', 'あなたは光を放つ存在', 'あなたは愛の塊', 'あなたは無限の可能性',
  '今日も一日お疲れ様', 'ゆっくり休んでね', '明日も頑張ろう', '無理せず自分のペースで', 'いつも応援しているよ', 'あなたの味方だよ', '困ったらいつでも頼ってね', '一人で抱え込まないで', '一緒に乗り越えよう', '大丈夫、心配ないよ',
  'あなたは強いから大丈夫', 'あなたは乗り越えられる', 'あなたは成長している', 'あなたは進化している', 'あなたは変化している', 'あなたは輝いている', 'あなたは美しい', 'あなたは素敵だ', 'あなたは最高だ', 'あなたは完璧だ',
  'あなたは天才だ', 'あなたは才能に溢れている', 'あなたは創造性に富んでいる', 'あなたはインスピレーションの源', 'あなたは希望の星', 'あなたは未来の光', 'あなたは愛の使者', 'あなたは平和の象徴', 'あなたは幸せの配達人', 'あなたは喜びの種',
];

interface FallingWord {
  id: string;
  text: string;
  left: number;
  duration: number;
  fontSize: number;
  color: string;
}

export default function Home() {
  const [customWords, setCustomWords] = useState<string[]>([]);
  const [newWordInput, setNewWordInput] = useState('');
  const [words, setWords] = useState<FallingWord[]>([]);
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState(15000);
  const [frequency, setFrequency] = useState(600);
  const [showSettings, setShowSettings] = useState(false);
  const [wordDirection, setWordDirection] = useState<'down' | 'up'>('down');
  const [wordOpacity, setWordOpacity] = useState(100);
  const [randomSpeed, setRandomSpeed] = useState(false);
  const [wordDisplayMode, setWordDisplayMode] = useState<'falling' | 'breathing-sync'>('falling');
  const [wordStartY, setWordStartY] = useState(0);
  
  // 背景設定
  const [backgroundMode, setBackgroundMode] = useState<'gradient-auto' | 'gradient-custom' | 'white' | 'black' | 'image'>('gradient-auto');
  const [customBackgroundImage, setCustomBackgroundImage] = useState<string | null>(null);
  const [gradientColor1, setGradientColor1] = useState('#ee9ca7');
  const [gradientColor2, setGradientColor2] = useState('#ffdde1');
  const [gradientColor3, setGradientColor3] = useState('#ffffff');
  const [useThreeColors, setUseThreeColors] = useState(false);
  
  // 背景アニメーション設定
  const [bgAnimationType, setBgAnimationType] = useState<'none' | 'stars' | 'ripples'>('none');
  
  // 深呼吸設定
  const [breathingVisible, setBreathingVisible] = useState(false);
  const [breathingSpeed, setBreathingSpeed] = useState(10000);
  const [breathingOpacity, setBreathingOpacity] = useState(70);
  const [breathingMinSize, setBreathingMinSize] = useState(50);
  const [breathingMaxSize, setBreathingMaxSize] = useState(400);
  const [breathingColor1, setBreathingColor1] = useState('#FF69B4');
  const [breathingColor2, setBreathingColor2] = useState('#FF1493');
  const [breathingColor3, setBreathingColor3] = useState('#FFB6C1');
  const [breathingUseThreeColors, setBreathingUseThreeColors] = useState(false);

  const wordIdRef = useRef(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 深呼吸連動モード用の現在の言葉
  const [syncWord, setSyncWord] = useState(DEFAULT_POSITIVE_WORDS[0]);

  // 全ての言葉リスト（デフォルト + カスタム）
  const allWords = [...DEFAULT_POSITIVE_WORDS, ...customWords];

  // 星空アニメーション用の星データ
  const stars = useMemo(() => {
    return Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 5,
    }));
  }, []);

  // 波紋アニメーション用の波紋データ
  const ripples = useMemo(() => {
    return Array.from({ length: 5 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      delay: i * 2,
    }));
  }, []);

  // 言葉を生成
  const generateWord = (): FallingWord => {
    const text = allWords[Math.floor(Math.random() * allWords.length)];
    const fontSize = Math.random() * 20 + 32;
    const colors = ['#FF1493', '#FF69B4', '#FFB6C1', '#FF6347', '#4169E1', '#20B2AA'];
    
    const wordSpeed = randomSpeed 
      ? (Math.random() * (30000 - 10000) + 10000) 
      : speed;
    
    return {
      id: `word-${wordIdRef.current++}`,
      text,
      left: Math.random() * 80 + 10,
      duration: wordSpeed / 1000,
      fontSize,
      color: colors[Math.floor(Math.random() * colors.length)],
    };
  };

  // 言葉を追加するループ
  useEffect(() => {
    if (isPaused || wordDisplayMode === 'breathing-sync') return;

    intervalRef.current = setInterval(() => {
      setWords((prev) => {
        const newWords = [...prev, generateWord()];
        return newWords.length > 60 ? newWords.slice(-60) : newWords;
      });
    }, frequency);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [frequency, isPaused, speed, randomSpeed, wordDisplayMode, customWords]);

  // 深呼吸連動モードの言葉更新
  useEffect(() => {
    if (wordDisplayMode !== 'breathing-sync') return;
    
    const updateSyncWord = () => {
      setSyncWord(allWords[Math.floor(Math.random() * allWords.length)]);
    };

    const interval = setInterval(updateSyncWord, breathingSpeed);
    return () => clearInterval(interval);
  }, [wordDisplayMode, breathingSpeed, customWords]);

  const removeWord = (id: string) => {
    setWords((prev) => prev.filter((w) => w.id !== id));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setCustomBackgroundImage(event.target?.result as string);
        setBackgroundMode('image');
      };
      reader.readAsDataURL(file);
    }
  };

  const addCustomWord = () => {
    if (newWordInput.trim()) {
      setCustomWords([...customWords, newWordInput.trim()]);
      setNewWordInput('');
    }
  };

  const removeCustomWord = (index: number) => {
    setCustomWords(customWords.filter((_, i) => i !== index));
  };

  const generateRandomColors = (type: 'bg' | 'breathing') => {
    const randomHex = () => '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    if (type === 'bg') {
      setGradientColor1(randomHex());
      setGradientColor2(randomHex());
      setGradientColor3(randomHex());
      setBackgroundMode('gradient-custom');
    } else {
      setBreathingColor1(randomHex());
      setBreathingColor2(randomHex());
      setBreathingColor3(randomHex());
    }
  };

  const getBackgroundStyle = () => {
    if (backgroundMode === 'white') return { backgroundColor: '#FFFFFF' };
    if (backgroundMode === 'black') return { backgroundColor: '#000000' };
    if (backgroundMode === 'gradient-custom') {
      const colors = useThreeColors 
        ? `${gradientColor1}, ${gradientColor2}, ${gradientColor3}`
        : `${gradientColor1}, ${gradientColor2}`;
      return { background: `linear-gradient(to bottom, ${colors})` };
    }
    if (backgroundMode === 'image' && customBackgroundImage) {
      return {
        backgroundImage: `url(${customBackgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      };
    }
    return {};
  };

  const getBreathingStyle = () => {
    const colors = breathingUseThreeColors
      ? `${breathingColor1}, ${breathingColor2}, ${breathingColor3}`
      : `${breathingColor1}, ${breathingColor2}`;
    return {
      background: `radial-gradient(circle, ${colors})`,
      opacity: breathingOpacity / 100,
      transformOrigin: 'center center',
    };
  };

  return (
    <div 
      className={`relative w-full h-screen overflow-hidden transition-all duration-1000 ${backgroundMode === 'gradient-auto' ? 'animate-gradient-bg' : ''}`}
      style={getBackgroundStyle()}
    >
      {/* 背景アニメーション: 星空 */}
      {bgAnimationType === 'stars' && (
        <div className="absolute inset-0 pointer-events-none z-0">
          {stars.map((star) => (
            <motion.div
              key={star.id}
              className="absolute bg-white rounded-full"
              style={{
                top: star.top,
                left: star.left,
                width: star.size,
                height: star.size,
              }}
              animate={{
                opacity: [0.2, 1, 0.2],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: star.duration,
                repeat: Infinity,
                delay: star.delay,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      )}

      {/* 背景アニメーション: 波紋 */}
      {bgAnimationType === 'ripples' && (
        <div className="absolute inset-0 pointer-events-none z-0">
          {ripples.map((ripple) => (
            <motion.div
              key={ripple.id}
              className="absolute border border-white/20 rounded-full"
              style={{
                top: ripple.top,
                left: ripple.left,
                width: 10,
                height: 10,
              }}
              animate={{
                width: [10, 500],
                height: [10, 500],
                opacity: [0.5, 0],
                x: '-50%',
                y: '-50%',
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                delay: ripple.delay,
                ease: "easeOut",
              }}
            />
          ))}
        </div>
      )}

      {/* 降ってくる言葉 (最前面に配置) */}
      {wordDisplayMode === 'falling' && (
        <AnimatePresence>
          {words.map((word) => (
            <motion.div
              key={word.id}
              className="absolute whitespace-nowrap font-black select-none pointer-events-none"
              style={{
                left: `${word.left}%`,
                fontSize: `${word.fontSize}px`,
                color: word.color,
                opacity: wordOpacity / 100,
                textShadow: '0 4px 16px rgba(0,0,0,0.6)',
                zIndex: 100,
              }}
              initial={wordDirection === 'down' 
                ? { y: wordStartY } 
                : { y: '110vh' }
              }
              animate={wordDirection === 'down' 
                ? { y: '110vh' } 
                : { y: wordStartY - 100 }
              }
              transition={{ 
                duration: word.duration, 
                ease: 'linear',
              }}
              onAnimationComplete={() => removeWord(word.id)}
            >
              {word.text}
            </motion.div>
          ))}
        </AnimatePresence>
      )}

      {/* 深呼吸連動モードの言葉 */}
      {wordDisplayMode === 'breathing-sync' && (
        <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-[110]">
          <motion.div
            key={syncWord}
            className="text-center font-black px-4"
            style={{
              fontSize: '4rem',
              color: '#FFFFFF',
              textShadow: '0 4px 20px rgba(0,0,0,0.7)',
              opacity: wordOpacity / 100,
            }}
            animate={{ 
              opacity: [0, 1, 1, 0],
              scale: [0.8, 1.1, 1.1, 0.8]
            }}
            transition={{ 
              duration: breathingSpeed / 1000,
              times: [0, 0.4, 0.6, 1],
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {syncWord}
          </motion.div>
        </div>
      )}

      {/* 深呼吸ガイド */}
      {breathingVisible && (
        <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-10">
          <motion.div
            className="rounded-full shadow-lg"
            style={getBreathingStyle()}
            animate={{ 
              width: [breathingMinSize, breathingMaxSize, breathingMinSize],
              height: [breathingMinSize, breathingMaxSize, breathingMinSize],
            }}
            transition={{ 
              duration: breathingSpeed / 1000, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
      )}

      {/* コントロールボタン */}
      <div className="fixed top-6 left-6 z-[200] flex gap-3">
        <Button
          variant="secondary"
          size="icon"
          className="w-14 h-14 rounded-2xl shadow-lg bg-white/95 hover:bg-white text-slate-900 active:scale-90 transition-transform"
          onClick={() => setIsPaused(!isPaused)}
        >
          {isPaused ? <Play size={24} /> : <Pause size={24} />}
        </Button>
      </div>

      <div className="fixed top-6 right-6 z-[200]">
        <Button
          variant="secondary"
          size="icon"
          className="w-14 h-14 rounded-2xl shadow-lg bg-white/95 hover:bg-white text-slate-900 active:scale-90 transition-transform"
          onClick={() => setShowSettings(true)}
        >
          <Settings size={24} />
        </Button>
      </div>

      {/* 設定パネル */}
      <AnimatePresence>
        {showSettings && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 backdrop-blur-md z-[300]"
              onClick={() => setShowSettings(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 w-full max-w-md h-full bg-slate-50 shadow-2xl z-[301] flex flex-col"
            >
              <div className="flex items-center justify-between p-6 bg-white border-b">
                <h2 className="text-xl font-bold text-slate-900">設定</h2>
                <Button variant="ghost" size="icon" className="w-10 h-10 rounded-full hover:bg-slate-100" onClick={() => setShowSettings(false)}>
                  <X size={28} />
                </Button>
              </div>

              <Tabs defaultValue="words" className="flex-1 flex flex-col overflow-hidden">
                <TabsList className="grid grid-cols-3 w-full bg-white border-b rounded-none h-16">
                  <TabsTrigger value="words" className="text-sm font-bold data-[state=active]:text-blue-600">文字</TabsTrigger>
                  <TabsTrigger value="background" className="text-sm font-bold data-[state=active]:text-blue-600">背景</TabsTrigger>
                  <TabsTrigger value="breathing" className="text-sm font-bold data-[state=active]:text-blue-600">深呼吸</TabsTrigger>
                </TabsList>

                <div className="flex-1 overflow-y-auto p-6 space-y-10">
                  <TabsContent value="words" className="space-y-10 mt-0">
                    <div className="space-y-4">
                      <Label className="text-base font-bold text-slate-800">表示モード</Label>
                      <Select value={wordDisplayMode} onValueChange={(val: any) => setWordDisplayMode(val)}>
                        <SelectTrigger className="w-full h-14 rounded-2xl bg-white border-2 border-slate-100 shadow-sm text-base">
                          <SelectValue placeholder="モードを選択" />
                        </SelectTrigger>
                        <SelectContent className="rounded-2xl z-[400]">
                          <SelectItem value="falling" className="h-12">言葉が降る</SelectItem>
                          <SelectItem value="breathing-sync" className="h-12">深呼吸に連動</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-4">
                      <Label className="text-base font-bold text-slate-800">カスタムメッセージを追加</Label>
                      <div className="flex gap-2">
                        <Input 
                          value={newWordInput} 
                          onChange={(e) => setNewWordInput(e.target.value)}
                          placeholder="自分へのメッセージ..."
                          className="h-14 rounded-2xl border-2 border-slate-100 shadow-sm text-base"
                          onKeyDown={(e) => e.key === 'Enter' && addCustomWord()}
                        />
                        <Button onClick={addCustomWord} className="h-14 w-14 rounded-2xl">
                          <Plus size={24} />
                        </Button>
                      </div>
                      {customWords.length > 0 && (
                        <div className="mt-4 space-y-2">
                          <Label className="text-sm font-bold text-slate-500">追加済みの言葉</Label>
                          <div className="flex flex-wrap gap-2">
                            {customWords.map((word, index) => (
                              <div key={index} className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-slate-100 shadow-sm">
                                <span className="text-sm font-medium">{word}</span>
                                <button onClick={() => removeCustomWord(index)} className="text-slate-400 hover:text-red-500">
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {wordDisplayMode === 'falling' && (
                      <>
                        <div className="space-y-6">
                          <Label className="text-base font-bold text-slate-800">出現頻度 ({frequency}ms)</Label>
                          <Slider value={[frequency]} min={100} max={2000} step={100} onValueChange={(val) => setFrequency(val[0])} className="py-4" />
                        </div>
                        <div className="space-y-6">
                          <Label className="text-base font-bold text-slate-800">開始位置 ({wordStartY}px)</Label>
                          <Slider value={[wordStartY]} min={-5000} max={0} step={100} onValueChange={(val) => setWordStartY(val[0])} className="py-4" />
                        </div>
                        <div className="space-y-6">
                          <Label className="text-base font-bold text-slate-800">速度 ({(speed / 1000).toFixed(1)}秒)</Label>
                          <Slider value={[speed]} min={10000} max={30000} step={1000} onValueChange={(val) => setSpeed(val[0])} className="py-4" />
                        </div>
                        <div className="flex items-center justify-between p-4 bg-white rounded-2xl border-2 border-slate-50 shadow-sm">
                          <Label className="text-base font-bold text-slate-800">ランダム速度</Label>
                          <Switch checked={randomSpeed} onCheckedChange={setRandomSpeed} className="scale-125" />
                        </div>
                        <div className="space-y-4">
                          <Label className="text-base font-bold text-slate-800">降下方向</Label>
                          <div className="grid grid-cols-2 gap-4">
                            <Button variant={wordDirection === 'down' ? 'default' : 'outline'} className="h-14 rounded-2xl text-base font-bold" onClick={() => setWordDirection('down')}>上から下</Button>
                            <Button variant={wordDirection === 'up' ? 'default' : 'outline'} className="h-14 rounded-2xl text-base font-bold" onClick={() => setWordDirection('up')}>下から上</Button>
                          </div>
                        </div>
                      </>
                    )}

                    <div className="space-y-6">
                      <Label className="text-base font-bold text-slate-800">文字の透明度 ({wordOpacity}%)</Label>
                      <Slider value={[wordOpacity]} min={0} max={100} onValueChange={(val) => setWordOpacity(val[0])} className="py-4" />
                    </div>
                  </TabsContent>

                  <TabsContent value="background" className="space-y-10 mt-0">
                    <div className="space-y-4">
                      <Label className="text-base font-bold text-slate-800">背景モード</Label>
                      <Select value={backgroundMode} onValueChange={(val: any) => setBackgroundMode(val)}>
                        <SelectTrigger className="w-full h-14 rounded-2xl bg-white border-2 border-slate-100 shadow-sm text-base">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="rounded-2xl z-[400]">
                          <SelectItem value="gradient-auto" className="h-12">グラデーション（アニメ）</SelectItem>
                          <SelectItem value="gradient-custom" className="h-12">グラデーション（自由設定）</SelectItem>
                          <SelectItem value="white" className="h-12">白単色</SelectItem>
                          <SelectItem value="black" className="h-12">黒単色</SelectItem>
                          <SelectItem value="image" className="h-12">カスタム画像</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-4">
                      <Label className="text-base font-bold text-slate-800">背景アニメーション</Label>
                      <div className="grid grid-cols-3 gap-3">
                        <Button 
                          variant={bgAnimationType === 'none' ? 'default' : 'outline'} 
                          className="h-14 rounded-2xl text-sm font-bold" 
                          onClick={() => setBgAnimationType('none')}
                        >
                          なし
                        </Button>
                        <Button 
                          variant={bgAnimationType === 'stars' ? 'default' : 'outline'} 
                          className="h-14 rounded-2xl text-sm font-bold" 
                          onClick={() => setBgAnimationType('stars')}
                        >
                          <Sparkles size={16} className="mr-1" /> 星空
                        </Button>
                        <Button 
                          variant={bgAnimationType === 'ripples' ? 'default' : 'outline'} 
                          className="h-14 rounded-2xl text-sm font-bold" 
                          onClick={() => setBgAnimationType('ripples')}
                        >
                          <Waves size={16} className="mr-1" /> 波紋
                        </Button>
                      </div>
                    </div>

                    {backgroundMode === 'gradient-custom' && (
                      <div className="space-y-6 p-6 bg-white rounded-2xl border-2 border-slate-50 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                          <Label className="text-base font-bold text-slate-800">3色を使用する</Label>
                          <Switch checked={useThreeColors} onCheckedChange={setUseThreeColors} />
                        </div>
                        
                        <div className="space-y-6">
                          <div className="space-y-3">
                            <Label className="text-sm font-bold text-slate-500">カラー 1</Label>
                            <div className="flex gap-3 items-center">
                              <input type="color" value={gradientColor1} onChange={(e) => setGradientColor1(e.target.value)} className="w-14 h-14 rounded-xl cursor-pointer border-2 border-slate-100 p-1" />
                              <Input value={gradientColor1} onChange={(e) => setGradientColor1(e.target.value)} className="h-12 rounded-xl border-2 border-slate-100 font-mono" />
                            </div>
                          </div>
                          <div className="space-y-3">
                            <Label className="text-sm font-bold text-slate-500">カラー 2</Label>
                            <div className="flex gap-3 items-center">
                              <input type="color" value={gradientColor2} onChange={(e) => setGradientColor2(e.target.value)} className="w-14 h-14 rounded-xl cursor-pointer border-2 border-slate-100 p-1" />
                              <Input value={gradientColor2} onChange={(e) => setGradientColor2(e.target.value)} className="h-12 rounded-xl border-2 border-slate-100 font-mono" />
                            </div>
                          </div>
                          {useThreeColors && (
                            <div className="space-y-3">
                              <Label className="text-sm font-bold text-slate-500">カラー 3</Label>
                              <div className="flex gap-3 items-center">
                                <input type="color" value={gradientColor3} onChange={(e) => setGradientColor3(e.target.value)} className="w-14 h-14 rounded-xl cursor-pointer border-2 border-slate-100 p-1" />
                                <Input value={gradientColor3} onChange={(e) => setGradientColor3(e.target.value)} className="h-12 rounded-xl border-2 border-slate-100 font-mono" />
                              </div>
                            </div>
                          )}
                        </div>

                        <Button onClick={() => generateRandomColors('bg')} className="w-full h-14 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold mt-4">
                          <RefreshCw size={20} className="mr-2" /> ランダムに生成
                        </Button>
                      </div>
                    )}

                    {backgroundMode === 'image' && (
                      <div className="space-y-4">
                        <Label className="text-base font-bold text-slate-800">画像をアップロード</Label>
                        <Button variant="outline" className="w-full h-14 rounded-2xl border-2 border-slate-200 text-base font-bold" onClick={() => fileInputRef.current?.click()}>
                          <Upload size={20} className="mr-2" /> 画像を選択
                        </Button>
                        <input ref={fileInputRef} type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                      </div>
                    )}
                  </TabsContent>

                  <TabsContent value="breathing" className="space-y-10 mt-0">
                    <div className="flex items-center justify-between p-4 bg-white rounded-2xl border-2 border-slate-50 shadow-sm">
                      <Label className="text-base font-bold text-slate-800">深呼吸ガイドを表示</Label>
                      <Switch checked={breathingVisible} onCheckedChange={setBreathingVisible} className="scale-125" />
                    </div>
                    {breathingVisible && (
                      <>
                        <div className="space-y-6">
                          <Label className="text-base font-bold text-slate-800">速度 ({(breathingSpeed / 1000).toFixed(1)}秒)</Label>
                          <Slider value={[breathingSpeed]} min={5000} max={30000} step={1000} onValueChange={(val) => setBreathingSpeed(val[0])} className="py-4" />
                        </div>
                        <div className="space-y-6">
                          <Label className="text-base font-bold text-slate-800">収縮サイズ ({breathingMinSize}px)</Label>
                          <Slider value={[breathingMinSize]} min={0} max={500} step={50} onValueChange={(val) => setBreathingMinSize(val[0])} className="py-4" />
                        </div>
                        <div className="space-y-6">
                          <Label className="text-base font-bold text-slate-800">膨張サイズ ({breathingMaxSize}px)</Label>
                          <Slider value={[breathingMaxSize]} min={0} max={500} step={50} onValueChange={(val) => setBreathingMaxSize(val[0])} className="py-4" />
                        </div>
                        
                        <div className="space-y-6 p-6 bg-white rounded-2xl border-2 border-slate-50 shadow-sm">
                          <div className="flex items-center justify-between mb-4">
                            <Label className="text-base font-bold text-slate-800">3色グラデーション</Label>
                            <Switch checked={breathingUseThreeColors} onCheckedChange={setBreathingUseThreeColors} />
                          </div>
                          
                          <div className="space-y-6">
                            <div className="space-y-3">
                              <Label className="text-sm font-bold text-slate-500">カラー 1</Label>
                              <div className="flex gap-3 items-center">
                                <input type="color" value={breathingColor1} onChange={(e) => setBreathingColor1(e.target.value)} className="w-14 h-14 rounded-xl cursor-pointer border-2 border-slate-100 p-1" />
                                <Input value={breathingColor1} onChange={(e) => setBreathingColor1(e.target.value)} className="h-12 rounded-xl border-2 border-slate-100 font-mono" />
                              </div>
                            </div>
                            <div className="space-y-3">
                              <Label className="text-sm font-bold text-slate-500">カラー 2</Label>
                              <div className="flex gap-3 items-center">
                                <input type="color" value={breathingColor2} onChange={(e) => setBreathingColor2(e.target.value)} className="w-14 h-14 rounded-xl cursor-pointer border-2 border-slate-100 p-1" />
                                <Input value={breathingColor2} onChange={(e) => setBreathingColor2(e.target.value)} className="h-12 rounded-xl border-2 border-slate-100 font-mono" />
                              </div>
                            </div>
                            {breathingUseThreeColors && (
                              <div className="space-y-3">
                                <Label className="text-sm font-bold text-slate-500">カラー 3</Label>
                                <div className="flex gap-3 items-center">
                                  <input type="color" value={breathingColor3} onChange={(e) => setBreathingColor3(e.target.value)} className="w-14 h-14 rounded-xl cursor-pointer border-2 border-slate-100 p-1" />
                                  <Input value={breathingColor3} onChange={(e) => setBreathingColor3(e.target.value)} className="h-12 rounded-xl border-2 border-slate-100 font-mono" />
                                </div>
                              </div>
                            )}
                          </div>

                          <Button onClick={() => generateRandomColors('breathing')} className="w-full h-14 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold mt-4">
                            <RefreshCw size={20} className="mr-2" /> ランダムに生成
                          </Button>
                        </div>

                        <div className="space-y-6">
                          <Label className="text-base font-bold text-slate-800">透明度 ({breathingOpacity}%)</Label>
                          <Slider value={[breathingOpacity]} min={0} max={100} onValueChange={(val) => setBreathingOpacity(val[0])} className="py-4" />
                        </div>
                      </>
                    )}
                  </TabsContent>
                </div>
              </Tabs>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
