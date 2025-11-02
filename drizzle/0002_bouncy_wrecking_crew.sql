CREATE TABLE `tool_categories` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`description` text,
	`icon` varchar(50),
	`order` int DEFAULT 0,
	`createdAt` timestamp NOT NULL,
	CONSTRAINT `tool_categories_id` PRIMARY KEY(`id`),
	CONSTRAINT `tool_categories_name_unique` UNIQUE(`name`)
);
--> statement-breakpoint
CREATE TABLE `tool_category_relations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`toolId` int NOT NULL,
	`categoryId` int NOT NULL,
	CONSTRAINT `tool_category_relations_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `tool_search_index` (
	`id` int AUTO_INCREMENT NOT NULL,
	`toolId` int NOT NULL,
	`searchText` text,
	`createdAt` timestamp NOT NULL,
	`updatedAt` timestamp NOT NULL,
	CONSTRAINT `tool_search_index_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `tool_tag_relations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`toolId` int NOT NULL,
	`tagId` int NOT NULL,
	CONSTRAINT `tool_tag_relations_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `tool_tags` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`description` text,
	`color` varchar(20) DEFAULT '#83e700',
	`createdAt` timestamp NOT NULL,
	CONSTRAINT `tool_tags_id` PRIMARY KEY(`id`),
	CONSTRAINT `tool_tags_name_unique` UNIQUE(`name`)
);