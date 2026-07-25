/**
 * Database Access Layer (Firebase)
 * 
 * Provides type-safe data access functions for all database operations.
 */

import { auth } from './firebaseClient';

/**
 * Ensures user is authenticated before making database calls
 * @throws Error if user is not authenticated
 */
export async function requireAuth(): Promise<string> {
  const user = auth.currentUser;

  if (!user) {
    throw new Error('Authentication required. Please sign in to continue.');
  }

  return user.uid;
}