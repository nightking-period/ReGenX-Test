/**
 * Authentication Helper Functions (Firebase)
 *
 * Handles all authentication operations using Firebase Auth.
 * Automatically creates user profiles on signup in Firestore.
 */

import { auth, db } from "./firebaseClient";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
  updatePassword as firebaseUpdatePassword,
  User as FirebaseUser
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

// Re-export User type to keep compatibility with components expecting a User object
export type User = FirebaseUser;
export type Session = any; // Firebase doesn't use the explicit session object in the same way 
export type AuthError = Error;

export interface AuthResult {
  user: User | null;
  session: Session | null;
  error: AuthError | null;
}

export interface SignUpData {
  email: string;
  password: string;
  fullName: string;
}

export async function signUp(data: SignUpData): Promise<AuthResult> {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
    const user = userCredential.user;

    // Create profile in Firestore
    await setDoc(doc(db, "profiles", user.uid), {
      id: user.uid,
      full_name: data.fullName,
      email: data.email,
    });

    // Initialize ReGen credits
    await setDoc(doc(db, "regen_credits", user.uid), {
      user_id: user.uid,
      balance: 0,
      total_earned: 0,
      total_spent: 0,
    });

    return { user, session: null, error: null };
  } catch (error) {
    return { user: null, session: null, error: error as Error };
  }
}

export async function signIn(email: string, password: string): Promise<AuthResult> {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { user: userCredential.user, session: null, error: null };
  } catch (error) {
    return { user: null, session: null, error: error as Error };
  }
}

export async function signOut(): Promise<{ error: AuthError | null }> {
  try {
    await firebaseSignOut(auth);
    return { error: null };
  } catch (error) {
    return { error: error as Error };
  }
}

export async function getSession(): Promise<Session | null> {
  // Firebase handles session automatically under the hood
  return auth.currentUser ? {} : null;
}

export async function getCurrentUser(): Promise<User | null> {
  // This might return null immediately if Firebase hasn't initialized state, 
  // but matches the synchronous grab pattern often used.
  return auth.currentUser;
}

export function onAuthStateChange(callback: (user: User | null, session: Session | null) => void): () => void {
  const unsubscribe = onAuthStateChanged(auth, (user) => {
    // We pass a dummy session if user exists
    callback(user, user ? {} : null);
  });
  return unsubscribe;
}

export async function resetPassword(email: string): Promise<{ error: AuthError | null }> {
  try {
    // Will use Firebase default action URL handler
    await sendPasswordResetEmail(auth, email);
    return { error: null };
  } catch (error) {
    return { error: error as Error };
  }
}

export async function updatePassword(newPassword: string): Promise<{ error: AuthError | null }> {
  try {
    if (auth.currentUser) {
      await firebaseUpdatePassword(auth.currentUser, newPassword);
    }
    return { error: null };
  } catch (error) {
    return { error: error as Error };
  }
}