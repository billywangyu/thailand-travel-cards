import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Filter } from 'lucide-react';
import VocabularyCard from '@/components/VocabularyCard';
import { VOCABULARY_ITEMS } from '@/../../shared/vocabulary-data';
import type { VocabularyItem } from '@/../../shared/vocabulary-data';
import { useAuth } from '@/_core/hooks/useAuth';

const CATEGORIES = [
  { id: 'entry', name: '入境', color: '#D4AF37' },
  { id: 'entertainment', name: '娱乐', color: '#FF6B6B' },
  { id: 'accommodation', name: '住宿', color: '#4ECDC4' },
  { id: 'attractions', name: '景点', color: '#95E1D3' },
  { id: 'return', name: '回程', color: '#A8D8EA' },
];

export default function VocabularyLearning() {
  const { user, loading: authLoading } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [learnedWords, setLearnedWords] = useState<Set<string>>(new Set());
  const [filteredWords, setFilteredWords] = useState<VocabularyItem[]>(VOCABULARY_ITEMS);

  // Load learned words from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('learned-words');
    if (saved) {
      setLearnedWords(new Set(JSON.parse(saved)));
    }
  }, []);

  // Filter words by category
  useEffect(() => {
    if (selectedCategory) {
      setFilteredWords(
        VOCABULARY_ITEMS.filter((word) => word.category === selectedCategory)
      );
    } else {
      setFilteredWords(VOCABULARY_ITEMS);
    }
  }, [selectedCategory]);

  const handleToggleLearned = (word: string) => {
    const updated = new Set(learnedWords);
    if (updated.has(word)) {
      updated.delete(word);
    } else {
      updated.add(word);
    }
    setLearnedWords(updated);
    localStorage.setItem('learned-words', JSON.stringify(Array.from(updated)));
  };

  const learnedCount = learnedWords.size;
  const totalCount = VOCABULARY_ITEMS.length;
  const progress = Math.round((learnedCount / totalCount) * 100);

  if (authLoading) {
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
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-gradient-to-r from-primary/10 to-accent/10 border-b border-border p-6"
      >
        <div className="container mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="text-primary" size={32} />
            <div>
              <h1 className="text-3xl font-bold text-foreground">英文单词学习</h1>
              <p className="text-sm text-muted-foreground">泰国旅行相关的实用英文词汇</p>
            </div>
          </div>

          {/* Progress */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-foreground">学习进度</span>
              <span className="text-2xl font-bold text-primary">{progress}%</span>
            </div>
            <div className="w-full bg-secondary/30 rounded-full h-3 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              已学习 {learnedCount} / {totalCount} 个单词
            </p>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Category Filter */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <Filter size={20} className="text-primary" />
            <h2 className="text-lg font-bold text-foreground">按类别筛选</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-full font-medium transition-all ${
                selectedCategory === null
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-secondary/30 text-foreground hover:bg-secondary/50'
              }`}
            >
              全部
            </motion.button>
            {CATEGORIES.map((cat) => (
              <motion.button
                key={cat.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === cat.id
                    ? 'text-white shadow-lg'
                    : 'bg-secondary/30 text-foreground hover:bg-secondary/50'
                }`}
                style={{
                  backgroundColor:
                    selectedCategory === cat.id ? cat.color : undefined,
                }}
              >
                {cat.name}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Vocabulary Cards Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredWords.map((word, idx) => (
            <motion.div
              key={word.word}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
            >
              <VocabularyCard
                word={word}
                isLearned={learnedWords.has(word.word)}
                onToggleLearned={() => handleToggleLearned(word.word)}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {filteredWords.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-muted-foreground">该类别暂无单词</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
