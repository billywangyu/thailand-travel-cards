import { useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, Check } from 'lucide-react';
import type { VocabularyItem } from '@/../../shared/vocabulary-data';

interface VocabularyCardProps {
  word: VocabularyItem;
  isLearned?: boolean;
  onToggleLearned?: () => void;
}

export default function VocabularyCard({ word, isLearned = false, onToggleLearned }: VocabularyCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handlePlayAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    const utterance = new SpeechSynthesisUtterance(word.word);
    utterance.lang = 'en-US';
    utterance.rate = 0.8;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="h-64 cursor-pointer perspective"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        style={{
          transformStyle: 'preserve-3d',
          perspective: '1000px',
        } as React.CSSProperties}
        className="w-full h-full"
      >
        {/* Front Side */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          } as React.CSSProperties}
          className="w-full h-full"
        >
          <div className="relative w-full h-full bg-gradient-to-br from-primary/15 via-primary/5 to-accent/10 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 border-2 border-primary/30 p-6 flex flex-col justify-between">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12" />
            <div className="absolute bottom-0 left-0 w-20 h-20 bg-accent/5 rounded-full -ml-10 -mb-10" />

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full gap-3">
              {/* Category badge */}
              <span className="px-3 py-1 bg-primary/25 text-primary rounded-full text-xs font-bold uppercase">
                {word.category === 'entry' && '入境'}
                {word.category === 'entertainment' && '娱乐'}
                {word.category === 'accommodation' && '住宿'}
                {word.category === 'attractions' && '景点'}
                {word.category === 'return' && '回程'}
              </span>

              {/* Main word */}
              <div className="text-center">
                <h3 className="text-3xl font-bold text-foreground mb-1">{word.word}</h3>
                <p className="text-xs text-muted-foreground italic">{word.pronunciation}</p>
              </div>

              {/* Part of speech */}
              <p className="text-xs font-semibold text-accent uppercase tracking-wide">{word.partOfSpeech}</p>

              {/* Audio button */}
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={handlePlayAudio}
                className="p-2 bg-primary/30 hover:bg-primary/50 rounded-full transition-colors"
              >
                <Volume2 size={18} className="text-primary" />
              </motion.button>

              {/* Flip indicator */}
              <p className="text-xs text-muted-foreground opacity-60 mt-1">点击翻转</p>
            </div>

            {/* Learned badge */}
            {isLearned && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-4 right-4 bg-green-500 text-white rounded-full p-1.5 z-20"
              >
                <Check size={14} />
              </motion.div>
            )}
          </div>
        </div>

        {/* Back Side */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          } as React.CSSProperties}
          className="w-full h-full"
        >
          <div className="relative w-full h-full bg-gradient-to-br from-secondary/15 via-secondary/5 to-accent/10 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 border-2 border-secondary/30 p-5 flex flex-col justify-between">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/5 rounded-full -mr-12 -mt-12" />
            <div className="absolute bottom-0 left-0 w-20 h-20 bg-accent/5 rounded-full -ml-10 -mb-10" />

            {/* Content */}
            <div className="relative z-10 flex flex-col gap-3 h-full overflow-y-auto">
              {/* Chinese translation */}
              <div>
                <p className="text-xs font-bold text-muted-foreground mb-1 uppercase">中文</p>
                <p className="text-xl font-bold text-foreground">{word.chineseTranslation}</p>
              </div>

              {/* Definition - truncated */}
              <div>
                <p className="text-xs font-bold text-muted-foreground mb-1 uppercase">定义</p>
                <p className="text-xs text-foreground leading-snug line-clamp-2">{word.definition}</p>
              </div>

              {/* Example - truncated */}
              <div>
                <p className="text-xs font-bold text-muted-foreground mb-1 uppercase">例句</p>
                <p className="text-xs text-foreground italic bg-secondary/20 p-2 rounded line-clamp-2">
                  {word.example}
                </p>
              </div>

              {/* Difficulty */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-muted-foreground">难度:</span>
                <div className="flex gap-1">
                  {[1, 2, 3].map((level) => (
                    <div
                      key={level}
                      className={`w-1.5 h-1.5 rounded-full ${
                        (word.difficulty === 'beginner' && level <= 1) ||
                        (word.difficulty === 'intermediate' && level <= 2) ||
                        (word.difficulty === 'advanced' && level <= 3)
                          ? 'bg-accent'
                          : 'bg-border'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Mark as learned button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation();
                onToggleLearned?.();
              }}
              className={`w-full py-1.5 px-3 rounded-lg font-semibold text-xs transition-colors duration-200 mt-2 ${
                isLearned
                  ? 'bg-green-500 text-white'
                  : 'bg-primary text-primary-foreground hover:bg-opacity-90'
              }`}
            >
              {isLearned ? '✓ 已学习' : '标记为已学习'}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
