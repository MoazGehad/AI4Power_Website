CREATE TABLE `ideas` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text NOT NULL,
	`userId` int NOT NULL,
	`votes` int DEFAULT 1,
	`status` enum('submitted','reviewed','implemented') DEFAULT 'submitted',
	`createdAt` timestamp NOT NULL,
	`updatedAt` timestamp NOT NULL,
	CONSTRAINT `ideas_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `key_users` (
	`id` int AUTO_INCREMENT NOT NULL,
	`toolId` int NOT NULL,
	`name` varchar(255) NOT NULL,
	`role` varchar(255) NOT NULL,
	`order` int DEFAULT 0,
	`createdAt` timestamp NOT NULL,
	CONSTRAINT `key_users_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `kpis` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`value` int NOT NULL,
	`unit` varchar(100),
	`description` text,
	`icon` varchar(50),
	`order` int DEFAULT 0,
	`isPublished` boolean DEFAULT false,
	`createdAt` timestamp NOT NULL,
	`updatedAt` timestamp NOT NULL,
	CONSTRAINT `kpis_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `news` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text NOT NULL,
	`type` enum('release','success','update','article') NOT NULL,
	`author` varchar(255),
	`publishedDate` timestamp NOT NULL,
	`likes` int DEFAULT 0,
	`comments` int DEFAULT 0,
	`isPublished` boolean DEFAULT false,
	`createdAt` timestamp NOT NULL,
	`updatedAt` timestamp NOT NULL,
	CONSTRAINT `news_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `tool_faqs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`toolId` int NOT NULL,
	`question` varchar(500) NOT NULL,
	`answer` text NOT NULL,
	`order` int DEFAULT 0,
	`createdAt` timestamp NOT NULL,
	CONSTRAINT `tool_faqs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `tool_reviews` (
	`id` int AUTO_INCREMENT NOT NULL,
	`toolId` int NOT NULL,
	`userId` int NOT NULL,
	`rating` int NOT NULL,
	`review` text,
	`createdAt` timestamp NOT NULL,
	CONSTRAINT `tool_reviews_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `tools` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`description` text NOT NULL,
	`icon` varchar(50),
	`fullDescription` text,
	`useCases` text,
	`downloadUrl` varchar(500),
	`documentationUrl` varchar(500),
	`isPublished` boolean DEFAULT false,
	`createdAt` timestamp NOT NULL,
	`updatedAt` timestamp NOT NULL,
	CONSTRAINT `tools_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `training_feedback` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sessionId` int NOT NULL,
	`userId` int NOT NULL,
	`rating` int NOT NULL,
	`feedback` text,
	`createdAt` timestamp NOT NULL,
	CONSTRAINT `training_feedback_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `training_sessions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`instructor` varchar(255) NOT NULL,
	`sessionDate` timestamp NOT NULL,
	`duration` varchar(50),
	`maxAttendees` int,
	`registeredAttendees` int DEFAULT 0,
	`materials` text,
	`isPublished` boolean DEFAULT false,
	`createdAt` timestamp NOT NULL,
	`updatedAt` timestamp NOT NULL,
	CONSTRAINT `training_sessions_id` PRIMARY KEY(`id`)
);