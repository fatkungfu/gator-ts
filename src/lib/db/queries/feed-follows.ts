import { eq, and } from "drizzle-orm";
import { db } from "..";
import { feeds, feedFollows, users } from "../schema";

// Creates a new feed follow relationship and returns enriched details
export async function createFeedFollow(userId: string, feedId: string) {
  // Insert a new record into the feedFollows table
  const [newFeedFollow] = await db
    .insert(feedFollows)
    .values({ feedId, userId })
    .returning(); // Returns the newly created record

  // Query the joined tables to retrieve additional info like feed and user names
  const [result] = await db
    .select({
      id: feedFollows.id,
      createdAt: feedFollows.createdAt,
      updatedAT: feedFollows.updatedAt,
      userId: feedFollows.userId,
      feedId: feedFollows.feedId,
      feedName: feeds.name,
      userName: users.name,
    })
    .from(feedFollows)
    .innerJoin(feeds, eq(feedFollows.feedId, feeds.id)) // Join with feeds to get feed name
    .innerJoin(users, eq(feedFollows.userId, users.id)) // Join with users to get user name
    .where(
      and(
        eq(feedFollows.id, newFeedFollow.id), // Match the newly created feedFollow
        eq(users.id, newFeedFollow.userId) // Match the user
      )
    );

  return result; // Return the enriched follow info
}

// Retrieves all feed follows for a specific user
export async function getFeedFollowsForUser(userId: string) {
  const result = await db
    .select({
      id: feedFollows.id,
      createdAt: feedFollows.createdAt,
      updatedAT: feedFollows.updatedAt,
      userId: feedFollows.userId,
      feedId: feedFollows.feedId,
      feedname: feeds.name, // Include feed name in result
    })
    .from(feedFollows)
    .innerJoin(feeds, eq(feedFollows.feedId, feeds.id)) // Join with feeds table
    .where(eq(feedFollows.userId, userId)); // Filter by the provided user ID

  return result; // Return the list of follows
}

export async function deleteFeedFollow(feedId: string, userId: string) {
  const [result] = await db
    .delete(feedFollows)
    .where(and(eq(feedFollows.feedId, feedId), eq(feedFollows.userId, userId)))
    .returning();

  return result; // Return the deleted follow record
}
