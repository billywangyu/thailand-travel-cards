import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { getAllVocabulary, getVocabularyByCategory, getUserVocabularyProgress, saveConversation, getConversationHistory } from "./db";
import { invokeLLM } from "./_core/llm";
import { nanoid } from "nanoid";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Vocabulary learning routes
  vocabulary: router({
    getAll: publicProcedure.query(async () => {
      return await getAllVocabulary();
    }),
    getByCategory: publicProcedure
      .input(z.object({ category: z.string() }))
      .query(async ({ input }) => {
        return await getVocabularyByCategory(input.category);
      }),
    getUserProgress: protectedProcedure.query(async ({ ctx }) => {
      return await getUserVocabularyProgress(ctx.user.id);
    }),
    markAsLearned: protectedProcedure
      .input(z.object({ wordId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        return { success: true, wordId: input.wordId };
      }),
  }),

  conversation: router({
    chat: protectedProcedure
      .input(
        z.object({
          message: z.string(),
          conversationId: z.string().optional(),
          relatedCardId: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const conversationId = input.conversationId || nanoid();
        try {
          const history = await getConversationHistory(ctx.user.id, conversationId);
          const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
            {
              role: 'system',
              content: 'You are a helpful travel guide assistant specializing in Thailand travel. You help users learn about travel to Thailand and English vocabulary related to travel.',
            },
          ];
          history.forEach((msg) => {
            messages.push({ role: 'user', content: msg.userMessage });
            messages.push({ role: 'assistant', content: msg.aiResponse });
          });
          messages.push({ role: 'user', content: input.message });
          const response = await invokeLLM({ messages });
          const aiResponse = response.choices[0]?.message?.content || 'Sorry, I could not generate a response.';
          await saveConversation(ctx.user.id, conversationId, input.message, aiResponse, input.relatedCardId);
          return {
            conversationId,
            userMessage: input.message,
            aiResponse,
            timestamp: new Date(),
          };
        } catch (error) {
          console.error('Error in conversation:', error);
          throw error;
        }
      }),
    getHistory: protectedProcedure
      .input(z.object({ conversationId: z.string() }))
      .query(async ({ ctx, input }) => {
        return await getConversationHistory(ctx.user.id, input.conversationId);
      }),
  }),
});

export type AppRouter = typeof appRouter;
