import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, vocabularyWords, userVocabularyProgress, conversationHistory } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

/**
 * Get vocabulary words by category
 */
export async function getVocabularyByCategory(category: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get vocabulary: database not available");
    return [];
  }

  try {
    const result = await db
      .select()
      .from(vocabularyWords)
      .where(eq(vocabularyWords.category, category));
    return result;
  } catch (error) {
    console.error("[Database] Failed to get vocabulary:", error);
    return [];
  }
}

/**
 * Get all vocabulary words
 */
export async function getAllVocabulary() {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get vocabulary: database not available");
    return [];
  }

  try {
    const result = await db.select().from(vocabularyWords);
    return result;
  } catch (error) {
    console.error("[Database] Failed to get vocabulary:", error);
    return [];
  }
}

/**
 * Get user's vocabulary progress
 */
export async function getUserVocabularyProgress(userId: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get vocabulary progress: database not available");
    return [];
  }

  try {
    const result = await db
      .select()
      .from(userVocabularyProgress)
      .where(eq(userVocabularyProgress.userId, userId));
    return result;
  } catch (error) {
    console.error("[Database] Failed to get vocabulary progress:", error);
    return [];
  }
}

/**
 * Save conversation to history
 */
export async function saveConversation(
  userId: number,
  conversationId: string,
  userMessage: string,
  aiResponse: string,
  relatedCardId?: string,
  relatedWordIds?: number[]
) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot save conversation: database not available");
    return null;
  }

  try {
    const result = await db.insert(conversationHistory).values({
      userId,
      conversationId,
      userMessage,
      aiResponse,
      relatedCardId,
      relatedWordIds: relatedWordIds ? JSON.stringify(relatedWordIds) : null,
    });
    return result;
  } catch (error) {
    console.error("[Database] Failed to save conversation:", error);
    return null;
  }
}

/**
 * Get conversation history for a user
 */
export async function getConversationHistory(userId: number, conversationId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get conversation history: database not available");
    return [];
  }

  try {
    const result = await db
      .select()
      .from(conversationHistory)
      .where(eq(conversationHistory.userId, userId));
    
    // Filter by conversationId in memory
    return result.filter(msg => msg.conversationId === conversationId);
  } catch (error) {
    console.error("[Database] Failed to get conversation history:", error);
    return [];
  }
}
