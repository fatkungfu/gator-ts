// Import necessary database query functions and configuration
import { getFeedByURL } from "src/lib/db/queries/feeds";
import {
  createFeedFollow,
  deleteFeedFollow,
  getFeedFollowsForUser,
} from "../lib/db/queries/feed-follows";
import { User } from "src/lib/db/schema";

/**
 * Handles the "follow" command for a user to follow a feed by its URL.
 * @param cmdName - The name of the command being run (used in error messages)
 * @param args - Array of arguments, expects one item: the feed URL
 */
export async function handlerFollow(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  // Validate input arguments
  if (args.length !== 1) {
    throw new Error(`usage: ${cmdName} <feed_url>`);
  }

  const feedURL = args[0];
  // Try to find the feed by its URL
  const feed = await getFeedByURL(feedURL);
  if (!feed) {
    throw new Error(`Feed not found: ${feedURL}`);
  }

  // Create a follow relationship between the user and the feed
  const ffRow = await createFeedFollow(user.id, feed.id);

  // Output success message
  console.log(`Feed follow created:`);
  printFeedFollow(ffRow.userName, ffRow.feedName);
}

/**
 * Lists all feeds followed by the current user.
 * @param _ - Placeholder for the command name (not used here)
 */
export async function handlerListFeedFollows(_: string, user: User) {
  // Fetch all feed follows for this user
  const feedFollows = await getFeedFollowsForUser(user.id);

  // If no feeds are followed, inform the user
  if (feedFollows.length === 0) {
    console.log(`No feed follows found for this user.`);
    return;
  }

  // Print each followed feed
  console.log(`Feed follows for user %s:`, user.id);
  for (let ff of feedFollows) {
    console.log(`* %s`, ff.feedname);
  }
}

/**
 * Utility function to print a user-feed follow relationship.
 * @param username - Name of the user
 * @param feedname - Name of the followed feed
 */
export function printFeedFollow(username: string, feedname: string) {
  console.log(`* User:          ${username}`);
  console.log(`* Feed:          ${feedname}`);
}

export async function handlerUnfollow(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  // Validate input arguments
  if (args.length !== 1) {
    throw new Error(`usage: ${cmdName} <feed_url>`);
  }

  const feedURL = args[0];
  // Try to find the feed by its URL
  let feed = await getFeedByURL(feedURL);
  if (!feed) {
    throw new Error(`Feed not found for url: ${feedURL}`);
  }

  // Delete the follow relationship between the user and the feed
  const result = await deleteFeedFollow(feed.id, user.id);
  if (!result) {
    throw new Error(`Failed to unfollow feed: ${feedURL}`);
  }

  // Output success message
  console.log(`%s unfollowed successfully!`, feed.name);
}
