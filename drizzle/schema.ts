import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean, json } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * English vocabulary words related to Thailand travel
 * Each word is associated with travel categories and includes pronunciation, definition, and examples
 */
export const vocabularyWords = mysqlTable("vocabulary_words", {
  id: int("id").autoincrement().primaryKey(),
  word: varchar("word", { length: 100 }).notNull().unique(),
  pronunciation: varchar("pronunciation", { length: 200 }),
  partOfSpeech: varchar("partOfSpeech", { length: 50 }), // noun, verb, adjective, etc.
  definition: text("definition").notNull(),
  chineseTranslation: text("chineseTranslation").notNull(),
  example: text("example"),
  category: varchar("category", { length: 50 }).notNull(), // entry, entertainment, accommodation, attractions, return
  imageUrl: varchar("imageUrl", { length: 500 }),
  audioUrl: varchar("audioUrl", { length: 500 }), // URL for pronunciation audio
  difficulty: mysqlEnum("difficulty", ["beginner", "intermediate", "advanced"]).default("beginner"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type VocabularyWord = typeof vocabularyWords.$inferSelect;
export type InsertVocabularyWord = typeof vocabularyWords.$inferInsert;

/**
 * User vocabulary progress - tracks which words the user has learned
 */
export const userVocabularyProgress = mysqlTable("user_vocabulary_progress", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  wordId: int("wordId").notNull(),
  isLearned: boolean("isLearned").default(false),
  reviewCount: int("reviewCount").default(0),
  lastReviewedAt: timestamp("lastReviewedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UserVocabularyProgress = typeof userVocabularyProgress.$inferSelect;
export type InsertUserVocabularyProgress = typeof userVocabularyProgress.$inferInsert;

/**
 * Travel card completion progress - tracks user progress through travel guide cards
 */
export const travelCardProgress = mysqlTable("travel_card_progress", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  cardId: varchar("cardId", { length: 100 }).notNull(),
  isCompleted: boolean("isCompleted").default(false),
  completedAt: timestamp("completedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type TravelCardProgress = typeof travelCardProgress.$inferSelect;
export type InsertTravelCardProgress = typeof travelCardProgress.$inferInsert;

/**
 * AI conversation history - stores user conversations with AI about travel topics
 */
export const conversationHistory = mysqlTable("conversation_history", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  conversationId: varchar("conversationId", { length: 100 }).notNull(),
  userMessage: text("userMessage").notNull(),
  aiResponse: text("aiResponse").notNull(),
  relatedCardId: varchar("relatedCardId", { length: 100 }), // which travel card this conversation relates to
  relatedWordIds: json("relatedWordIds"), // array of vocabulary word IDs mentioned in this conversation
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ConversationHistory = typeof conversationHistory.$inferSelect;
export type InsertConversationHistory = typeof conversationHistory.$inferInsert;

/**
 * Knowledge links - connects vocabulary words, travel cards, and conversation topics
 */
export const knowledgeLinks = mysqlTable("knowledge_links", {
  id: int("id").autoincrement().primaryKey(),
  sourceType: mysqlEnum("sourceType", ["word", "card", "conversation"]).notNull(),
  sourceId: varchar("sourceId", { length: 100 }).notNull(),
  targetType: mysqlEnum("targetType", ["word", "card", "conversation"]).notNull(),
  targetId: varchar("targetId", { length: 100 }).notNull(),
  relationship: varchar("relationship", { length: 100 }).notNull(), // "related_to", "example_of", "prerequisite_for", etc.
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type KnowledgeLink = typeof knowledgeLinks.$inferSelect;
export type InsertKnowledgeLink = typeof knowledgeLinks.$inferInsert;