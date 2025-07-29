import { pgTable, timestamp, uuid, text, unique } from "drizzle-orm/pg-core";

// Define the 'users' table schema
export const users = pgTable("users", {
  // Primary key UUID for the user, generated randomly
  id: uuid("id").primaryKey().defaultRandom().notNull(),
  // Timestamp for when the user was created, defaults to current time
  createdAt: timestamp("created_at").notNull().defaultNow(),
  // Timestamp for when the user was last updated, auto-updated on any changes
  updatedAt: timestamp("updated_at")
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
  // Unique name for the user, required field
  name: text("name").notNull().unique(),
});

// TypeScript type inferred from the 'users' table schema
export type User = typeof users.$inferSelect;

// Define the 'feeds' table schema
export const feeds = pgTable("feeds", {
  // Primary key UUID for the feed, generated randomly
  id: uuid("id").primaryKey().defaultRandom().notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at")
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),

  // Name of the feed, required
  name: text("name").notNull(),
  // Unique URL of the feed
  url: text("url").notNull().unique(),
  // Foreign key reference to the user who owns this feed
  userId: uuid("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
});

// TypeScript type inferred from the 'feeds' table schema
export type Feed = typeof feeds.$inferSelect;

// Define the 'feed_follows' join table schema
export const feedFollows = pgTable(
  "feed_follows",
  {
    // Primary key UUID for the feed follow record
    id: uuid("id").primaryKey().defaultRandom().notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
    // Foreign key reference to the user who follows the feed
    userId: uuid("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    // Foreign key reference to the followed feed
    feedId: uuid("feed_id")
      .notNull()
      .references(() => feeds.id, { onDelete: "cascade" }),
  },
  // Add a unique constraint to ensure each user can follow a feed only once
  (t) => ({ unq: unique().on(t.userId, t.feedId) })
);

// TypeScript type inferred from the 'feedFollows' table schema
export type FeedFollow = typeof feedFollows.$inferSelect;
