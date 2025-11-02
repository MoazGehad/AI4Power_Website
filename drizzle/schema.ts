import {
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
  decimal,
  boolean,
} from "drizzle-orm/mysql-core";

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
  createdAt: timestamp("createdAt").notNull(),
  updatedAt: timestamp("updatedAt").notNull(),
  lastSignedIn: timestamp("lastSignedIn").notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * AI Tools table
 */
export const tools = mysqlTable("tools", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description").notNull(),
  icon: varchar("icon", { length: 50 }).default("⚙️"),
  fullDescription: text("fullDescription"),
  useCases: text("useCases"), // JSON array stored as text
  downloadUrl: varchar("downloadUrl", { length: 500 }),
  documentationUrl: varchar("documentationUrl", { length: 500 }),
  isPublished: boolean("isPublished").default(false),
  createdAt: timestamp("createdAt").notNull(),
  updatedAt: timestamp("updatedAt").notNull(),
});

export type Tool = typeof tools.$inferSelect;
export type InsertTool = typeof tools.$inferInsert;

/**
 * Tool Categories table
 */
export const toolCategories = mysqlTable("tool_categories", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull().unique(),
  description: text("description"),
  icon: varchar("icon", { length: 50 }),
  order: int("order").default(0),
  createdAt: timestamp("createdAt").notNull(),
});

export type ToolCategory = typeof toolCategories.$inferSelect;
export type InsertToolCategory = typeof toolCategories.$inferInsert;

/**
 * Tool Tags table
 */
export const toolTags = mysqlTable("tool_tags", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull().unique(),
  description: text("description"),
  color: varchar("color", { length: 20 }).default("#83e700"),
  createdAt: timestamp("createdAt").notNull(),
});

export type ToolTag = typeof toolTags.$inferSelect;
export type InsertToolTag = typeof toolTags.$inferInsert;

/**
 * Tool-Category relationship table
 */
export const toolCategoryRelations = mysqlTable("tool_category_relations", {
  id: int("id").autoincrement().primaryKey(),
  toolId: int("toolId").notNull(),
  categoryId: int("categoryId").notNull(),
});

export type ToolCategoryRelation = typeof toolCategoryRelations.$inferSelect;
export type InsertToolCategoryRelation = typeof toolCategoryRelations.$inferInsert;

/**
 * Tool-Tag relationship table
 */
export const toolTagRelations = mysqlTable("tool_tag_relations", {
  id: int("id").autoincrement().primaryKey(),
  toolId: int("toolId").notNull(),
  tagId: int("tagId").notNull(),
});

export type ToolTagRelation = typeof toolTagRelations.$inferSelect;
export type InsertToolTagRelation = typeof toolTagRelations.$inferInsert;

/**
 * Tool FAQs table
 */
export const toolFaqs = mysqlTable("tool_faqs", {
  id: int("id").autoincrement().primaryKey(),
  toolId: int("toolId").notNull(),
  question: varchar("question", { length: 500 }).notNull(),
  answer: text("answer").notNull(),
  order: int("order").default(0),
  createdAt: timestamp("createdAt").notNull(),
});

export type ToolFaq = typeof toolFaqs.$inferSelect;
export type InsertToolFaq = typeof toolFaqs.$inferInsert;

/**
 * KPIs table
 */
export const kpis = mysqlTable("kpis", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  value: int("value").notNull(),
  unit: varchar("unit", { length: 100 }),
  description: text("description"),
  icon: varchar("icon", { length: 50 }),
  order: int("order").default(0),
  isPublished: boolean("isPublished").default(false),
  createdAt: timestamp("createdAt").notNull(),
  updatedAt: timestamp("updatedAt").notNull(),
});

export type Kpi = typeof kpis.$inferSelect;
export type InsertKpi = typeof kpis.$inferInsert;

/**
 * Training Sessions table
 */
export const trainingSessions = mysqlTable("training_sessions", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  instructor: varchar("instructor", { length: 255 }).notNull(),
  sessionDate: timestamp("sessionDate").notNull(),
  duration: varchar("duration", { length: 50 }), // e.g., "2 hours"
  maxAttendees: int("maxAttendees"),
  registeredAttendees: int("registeredAttendees").default(0),
  materials: text("materials"), // JSON array of material links
  isPublished: boolean("isPublished").default(false),
  createdAt: timestamp("createdAt").notNull(),
  updatedAt: timestamp("updatedAt").notNull(),
});

export type TrainingSession = typeof trainingSessions.$inferSelect;
export type InsertTrainingSession = typeof trainingSessions.$inferInsert;

/**
 * Training Feedback table
 */
export const trainingFeedback = mysqlTable("training_feedback", {
  id: int("id").autoincrement().primaryKey(),
  sessionId: int("sessionId").notNull(),
  userId: int("userId").notNull(),
  rating: int("rating").notNull(), // 1-5
  feedback: text("feedback"),
  createdAt: timestamp("createdAt").notNull(),
});

export type TrainingFeedback = typeof trainingFeedback.$inferSelect;
export type InsertTrainingFeedback = typeof trainingFeedback.$inferInsert;

/**
 * News/Updates table
 */
export const news = mysqlTable("news", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  type: mysqlEnum("type", ["release", "success", "update", "article"]).notNull(),
  author: varchar("author", { length: 255 }),
  publishedDate: timestamp("publishedDate").notNull(),
  likes: int("likes").default(0),
  comments: int("comments").default(0),
  isPublished: boolean("isPublished").default(false),
  createdAt: timestamp("createdAt").notNull(),
  updatedAt: timestamp("updatedAt").notNull(),
});

export type News = typeof news.$inferSelect;
export type InsertNews = typeof news.$inferInsert;

/**
 * Ideas/Suggestions table
 */
export const ideas = mysqlTable("ideas", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  userId: int("userId").notNull(),
  votes: int("votes").default(1),
  status: mysqlEnum("status", ["submitted", "reviewed", "implemented"]).default(
    "submitted"
  ),
  createdAt: timestamp("createdAt").notNull(),
  updatedAt: timestamp("updatedAt").notNull(),
});

export type Idea = typeof ideas.$inferSelect;
export type InsertIdea = typeof ideas.$inferInsert;

/**
 * Tool Reviews table
 */
export const toolReviews = mysqlTable("tool_reviews", {
  id: int("id").autoincrement().primaryKey(),
  toolId: int("toolId").notNull(),
  userId: int("userId").notNull(),
  rating: int("rating").notNull(), // 1-5
  review: text("review"),
  createdAt: timestamp("createdAt").notNull(),
});

export type ToolReview = typeof toolReviews.$inferSelect;
export type InsertToolReview = typeof toolReviews.$inferInsert;

/**
 * Key Users/Champions table
 */
export const keyUsers = mysqlTable("key_users", {
  id: int("id").autoincrement().primaryKey(),
  toolId: int("toolId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  role: varchar("role", { length: 255 }).notNull(),
  order: int("order").default(0),
  createdAt: timestamp("createdAt").notNull(),
});

export type KeyUser = typeof keyUsers.$inferSelect;
export type InsertKeyUser = typeof keyUsers.$inferInsert;

/**
 * Tool Search Index (for optimized searching)
 */
export const toolSearchIndex = mysqlTable("tool_search_index", {
  id: int("id").autoincrement().primaryKey(),
  toolId: int("toolId").notNull(),
  searchText: text("searchText"), // Denormalized search text for full-text search
  createdAt: timestamp("createdAt").notNull(),
  updatedAt: timestamp("updatedAt").notNull(),
});

export type ToolSearchIndex = typeof toolSearchIndex.$inferSelect;
export type InsertToolSearchIndex = typeof toolSearchIndex.$inferInsert;