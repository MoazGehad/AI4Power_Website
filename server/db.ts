import { eq, like, inArray } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, tools, toolCategories, toolTags, toolCategoryRelations, toolTagRelations } from "../drizzle/schema";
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

// TODO: add feature queries here as your schema grows.

/**
 * Search and filter tools by query, categories, and tags
 */
export async function searchAndFilterTools({
  searchQuery = "",
  categoryIds = [],
  tagIds = [],
  limit = 50,
  offset = 0,
}: {
  searchQuery?: string;
  categoryIds?: number[];
  tagIds?: number[];
  limit?: number;
  offset?: number;
} = {}) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot search tools: database not available");
    return [];
  }

  try {
    // Start with base query
    let baseQuery = db.select().from(tools);
    const conditions: any[] = [eq(tools.isPublished, true)];

    // Add search filter
    if (searchQuery.trim()) {
      const searchTerm = `%${searchQuery}%`;
      conditions.push(like(tools.name, searchTerm));
    }

    // Handle category filter
    let toolIdsByCategory: number[] | null = null;
    if (categoryIds.length > 0) {
      const toolsInCategories = await db
        .select({ toolId: toolCategoryRelations.toolId })
        .from(toolCategoryRelations)
        .where(inArray(toolCategoryRelations.categoryId, categoryIds));
      toolIdsByCategory = toolsInCategories.map((t) => t.toolId);
      if (toolIdsByCategory.length === 0) return [];
    }

    // Handle tag filter
    let toolIdsByTag: number[] | null = null;
    if (tagIds.length > 0) {
      const toolsWithTags = await db
        .select({ toolId: toolTagRelations.toolId })
        .from(toolTagRelations)
        .where(inArray(toolTagRelations.tagId, tagIds));
      toolIdsByTag = toolsWithTags.map((t) => t.toolId);
      if (toolIdsByTag.length === 0) return [];
    }

    // Combine category and tag filters
    if (toolIdsByCategory && toolIdsByTag) {
      const commonIds = toolIdsByCategory.filter((id) => toolIdsByTag!.includes(id));
      if (commonIds.length === 0) return [];
      conditions.push(inArray(tools.id, commonIds));
    } else if (toolIdsByCategory) {
      conditions.push(inArray(tools.id, toolIdsByCategory));
    } else if (toolIdsByTag) {
      conditions.push(inArray(tools.id, toolIdsByTag));
    }

    const results = await baseQuery
      .where(conditions.length > 1 ? conditions[0] : conditions[0])
      .limit(limit)
      .offset(offset);
    return results;
  } catch (error) {
    console.error("[Database] Failed to search tools:", error);
    return [];
  }
}

/**
 * Get all tool categories
 */
export async function getAllToolCategories() {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get categories: database not available");
    return [];
  }

  try {
    const results = await db
      .select()
      .from(toolCategories)
      .orderBy(toolCategories.order);
    return results;
  } catch (error) {
    console.error("[Database] Failed to get categories:", error);
    return [];
  }
}

/**
 * Get all tool tags
 */
export async function getAllToolTags() {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get tags: database not available");
    return [];
  }

  try {
    const results = await db.select().from(toolTags);
    return results;
  } catch (error) {
    console.error("[Database] Failed to get tags:", error);
    return [];
  }
}

/**
 * Get published tools
 */
export async function getPublishedTools() {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get tools: database not available");
    return [];
  }

  try {
    const results = await db
      .select()
      .from(tools)
      .where(eq(tools.isPublished, true));
    return results;
  } catch (error) {
    console.error("[Database] Failed to get tools:", error);
    return [];
  }
}
