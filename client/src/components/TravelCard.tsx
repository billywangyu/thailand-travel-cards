import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import type { TravelCard as TravelCardType } from '@/../../shared/travel-data';

interface TravelCardProps {
  card: TravelCardType;
  onToggleComplete: (id: string) => void;
}

export default function TravelCard({ card, onToggleComplete }: TravelCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="h-full perspective">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="h-full"
      >
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6 }}
          style={{ transformStyle: 'preserve-3d' as const }}
          onClick={handleFlip}
          className="h-full cursor-pointer"
        >
          {/* Front of card */}
          <motion.div
            style={{
              backfaceVisibility: 'hidden' as const,
              WebkitBackfaceVisibility: 'hidden' as const,
            }}
            className="h-full"
          >
            <div className="relative h-full bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 hover:translate-y-[-4px] transform">
              {/* Background image */}
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage: `url('${card.image}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white" />

              {/* Content */}
              <div className="relative h-full flex flex-col justify-between p-6">
                {/* Top section with icon and category */}
                <div className="flex items-start justify-between">
                  <div className="text-5xl">{card.icon}</div>
                  {card.completed && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="bg-green-500 text-white rounded-full p-2"
                    >
                      <Check size={20} />
                    </motion.div>
                  )}
                </div>

                {/* Bottom section with title and subtitle */}
                <div className="space-y-2">
                  <h3 className="card-title text-2xl">{card.title}</h3>
                  <p className="card-subtitle text-sm text-muted-foreground">
                    {card.subtitle}
                  </p>
                  <p className="text-sm text-foreground line-clamp-2 mt-3">
                    {card.frontContent}
                  </p>
                </div>

                {/* Click hint */}
                <div className="absolute bottom-4 right-4 text-xs text-muted-foreground opacity-50">
                  点击翻转
                </div>
              </div>

              {/* Border accent */}
              <div
                className="absolute top-0 left-0 right-0 h-1"
                style={{ backgroundColor: card.category === 'entry' ? '#1B3A6B' : card.category === 'entertainment' ? '#FF6B6B' : card.category === 'accommodation' ? '#D4AF37' : card.category === 'attractions' ? '#FF8C42' : '#2C3E50' }}
              />
            </div>
          </motion.div>

          {/* Back of card */}
          <motion.div
            style={{
              backfaceVisibility: 'hidden' as const,
              WebkitBackfaceVisibility: 'hidden' as const,
              transform: 'rotateY(180deg)',
            }}
            className="h-full"
          >
            <div className="relative h-full bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 hover:translate-y-[-4px] transform">
              {/* Gradient background */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundColor: card.category === 'entry' ? '#1B3A6B' : card.category === 'entertainment' ? '#FF6B6B' : card.category === 'accommodation' ? '#D4AF37' : card.category === 'attractions' ? '#FF8C42' : '#2C3E50',
                }}
              />

              {/* Content */}
              <div className="relative h-full flex flex-col justify-between p-6 overflow-y-auto">
                {/* Title */}
                <div className="space-y-4">
                  <h4 className="card-title text-xl">{card.title}</h4>

                  {/* Back content */}
                  <div className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                    {card.backContent}
                  </div>
                </div>

                {/* Key points */}
                <div className="space-y-3 mt-4">
                  <div className="flex flex-wrap gap-2">
                    {card.keyPoints.map((point, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-medium"
                      >
                        {point}
                      </span>
                    ))}
                  </div>

                  {/* Mark as complete button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleComplete(card.id);
                    }}
                    className={`w-full py-2 px-4 rounded-lg font-medium transition-colors duration-200 ${
                      card.completed
                        ? 'bg-green-500 text-white'
                        : 'bg-primary text-primary-foreground hover:bg-opacity-90'
                    }`}
                  >
                    {card.completed ? '✓ 已完成' : '标记为完成'}
                  </motion.button>
                </div>

                {/* Click hint */}
                <div className="absolute bottom-4 right-4 text-xs text-muted-foreground opacity-50">
                  点击翻转
                </div>
              </div>

              {/* Border accent */}
              <div
                className="absolute top-0 left-0 right-0 h-1"
                style={{ backgroundColor: card.category === 'entry' ? '#1B3A6B' : card.category === 'entertainment' ? '#FF6B6B' : card.category === 'accommodation' ? '#D4AF37' : card.category === 'attractions' ? '#FF8C42' : '#2C3E50' }}
              />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
