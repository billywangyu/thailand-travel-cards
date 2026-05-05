CREATE TABLE `conversation_history` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`conversationId` varchar(100) NOT NULL,
	`userMessage` text NOT NULL,
	`aiResponse` text NOT NULL,
	`relatedCardId` varchar(100),
	`relatedWordIds` json,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `conversation_history_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `knowledge_links` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sourceType` enum('word','card','conversation') NOT NULL,
	`sourceId` varchar(100) NOT NULL,
	`targetType` enum('word','card','conversation') NOT NULL,
	`targetId` varchar(100) NOT NULL,
	`relationship` varchar(100) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `knowledge_links_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `travel_card_progress` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`cardId` varchar(100) NOT NULL,
	`isCompleted` boolean DEFAULT false,
	`completedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `travel_card_progress_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_vocabulary_progress` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`wordId` int NOT NULL,
	`isLearned` boolean DEFAULT false,
	`reviewCount` int DEFAULT 0,
	`lastReviewedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `user_vocabulary_progress_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `vocabulary_words` (
	`id` int AUTO_INCREMENT NOT NULL,
	`word` varchar(100) NOT NULL,
	`pronunciation` varchar(200),
	`partOfSpeech` varchar(50),
	`definition` text NOT NULL,
	`chineseTranslation` text NOT NULL,
	`example` text,
	`category` varchar(50) NOT NULL,
	`imageUrl` varchar(500),
	`audioUrl` varchar(500),
	`difficulty` enum('beginner','intermediate','advanced') DEFAULT 'beginner',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `vocabulary_words_id` PRIMARY KEY(`id`),
	CONSTRAINT `vocabulary_words_word_unique` UNIQUE(`word`)
);
