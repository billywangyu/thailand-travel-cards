import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import TravelCard from '@/components/TravelCard';
import { TRAVEL_CARDS, CATEGORIES } from '@/../../shared/travel-data';
import type { TravelCard as TravelCardType } from '@/../../shared/travel-data';
import { useAuth } from '@/_core/hooks/useAuth';

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  const { user, loading, error, isAuthenticated, logout } = useAuth();

  const [cards, setCards] = useState<TravelCardType[]>(TRAVEL_CARDS);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  // Load saved progress from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('thailand-travel-progress');
    if (saved) {
      const savedCards = JSON.parse(saved);
      setCards(savedCards);
      calculateProgress(savedCards);
    } else {
      calculateProgress(cards);
    }
  }, []);

  const calculateProgress = (cardList: TravelCardType[]) => {
    const completed = cardList.filter((c) => c.completed).length;
    const percentage = Math.round((completed / cardList.length) * 100);
    setProgress(percentage);
  };

  const handleToggleComplete = (id: string) => {
    const updated = cards.map((card) =>
      card.id === id ? { ...card, completed: !card.completed } : card
    );
    setCards(updated);
    calculateProgress(updated);
    localStorage.setItem('thailand-travel-progress', JSON.stringify(updated));
  };

  const filteredCards = selectedCategory
    ? cards.filter((card) => card.category === selectedCategory)
    : cards;

  const completedCount = cards.filter((c) => c.completed).length;

  // Show loading state while checking auth
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-foreground">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative h-96 md:h-[500px] overflow-hidden rounded-b-3xl"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663505674044/T5jfh22m8WTLXw3vy8hdVq/thailand-hero-bg-Tq7FgNw8WFfNYWcRGxT4fe.webp')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/40" />

        {/* Content */}
        <div className="relative h-full flex flex-col justify-center items-center text-center px-4">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="space-y-4"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
              泰国旅行全攻略
            </h1>
            <p className="text-lg md:text-xl text-white/90 drop-shadow-md max-w-2xl">
              从登机入境到回程，一站式旅行指南
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Progress Section */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-12"
        >
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-foreground">学习进度</h2>
              <span className="text-3xl font-bold text-primary">{progress}%</span>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-muted rounded-full h-4 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
              />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{completedCount}</p>
                <p className="text-sm text-muted-foreground">已完成</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-accent">{cards.length - completedCount}</p>
                <p className="text-sm text-muted-foreground">待完成</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-secondary">{cards.length}</p>
                <p className="text-sm text-muted-foreground">总计</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-wrap gap-3 mb-12 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedCategory(null)}
            className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
              selectedCategory === null
                ? 'bg-primary text-primary-foreground shadow-lg'
                : 'bg-white text-foreground border-2 border-border hover:border-primary'
            }`}
          >
            全部
          </motion.button>
          {CATEGORIES.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-200 flex items-center gap-2 ${
                selectedCategory === category.id
                  ? 'text-white shadow-lg'
                  : 'bg-white text-foreground border-2 border-border hover:border-primary'
              }`}
              style={{
                backgroundColor:
                  selectedCategory === category.id ? category.color : undefined,
              }}
            >
              <span>{category.icon}</span>
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {filteredCards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 * idx, duration: 0.4 }}
            >
              <TravelCard
                card={card}
                onToggleComplete={handleToggleComplete}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Learning Modules */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
        >
          <a href="/vocabulary" className="group">
            <motion.div
              whileHover={{ y: -4 }}
              className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 border-2 border-primary/30 hover:border-primary/60 transition-all duration-300 cursor-pointer"
            >
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-xl font-bold text-foreground mb-2">英文单词学习</h3>
              <p className="text-sm text-muted-foreground mb-4">
                学习25个泰国旅行相关的英文词汇，包含发音、定义和例句
              </p>
              <div className="text-xs font-semibold text-primary group-hover:translate-x-2 transition-transform">
                开始学习 →
              </div>
            </motion.div>
          </a>

          <a href="/conversation" className="group">
            <motion.div
              whileHover={{ y: -4 }}
              className="bg-gradient-to-br from-secondary/10 to-accent/10 rounded-2xl p-8 border-2 border-secondary/30 hover:border-secondary/60 transition-all duration-300 cursor-pointer"
            >
              <div className="text-4xl mb-4">💬</div>
              <h3 className="text-xl font-bold text-foreground mb-2">AI对话学习</h3>
              <p className="text-sm text-muted-foreground mb-4">
                与AI助手进行英语对话，学习实用的旅行表达和知识
              </p>
              <div className="text-xs font-semibold text-secondary group-hover:translate-x-2 transition-transform">
                开始对话 →
              </div>
            </motion.div>
          </a>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center py-8 border-t border-border"
        >
          <p className="text-muted-foreground mb-2">
            {progress === 100
              ? '🎉 恭喜！您已完成所有泰国旅行指南！'
              : `还有 ${cards.length - completedCount} 个卡片等待您探索`}
          </p>
          <p className="text-sm text-muted-foreground">
            点击卡片翻转查看详细信息，标记为完成以追踪进度
          </p>
        </motion.div>
      </div>
    </div>
  );
}
