/**
 * Marketplace Transaction Module (Firebase)
 *
 * Handles buying and selling of resources in the marketplace.
 * After each transaction, writes to:
 *   - marketplace_transactions (the core ledger)
 *   - marketplace_payments     (reflected in Bills/Payments section)
 *   - receipts                 (metadata for downloadable receipts)
 */

import { db } from './firebaseClient';
import { getCurrentUser } from './auth';
import {
  doc, getDoc, updateDoc, setDoc, increment,
  collection, addDoc, query, where, getDocs, orderBy
} from 'firebase/firestore';
import type { MarketplaceListing, MarketplaceTransaction } from '../types/database.types';

export interface BuyRequest { listingId: string; quantity: number; }
export interface SellRequest { listingId: string; quantity: number; }
export interface TransactionResult {
  success: boolean;
  message: string;
  transaction?: MarketplaceTransaction;
  creditsEarned?: number;
  paymentId?: string;
}

// ─── BUY ────────────────────────────────────────────────────────────────────
export async function buyResource(request: BuyRequest): Promise<TransactionResult> {
  try {
    const user = await getCurrentUser();
    if (!user) throw new Error('Authentication required');

    const listingRef = doc(db, 'marketplace_listings', request.listingId);
    const listingSnap = await getDoc(listingRef);

    if (!listingSnap.exists() || !listingSnap.data().is_active) {
      return { success: false, message: 'Listing not found or no longer available' };
    }

    const listing = listingSnap.data() as MarketplaceListing;
    if (listing.listing_type !== 'buy') return { success: false, message: 'This is not a buy listing' };
    if (request.quantity > listing.quantity) return { success: false, message: `Only ${listing.quantity} ${listing.unit} available` };

    const totalCost = listing.price * request.quantity;
    const creditsEarned = Math.floor(totalCost * 0.05);
    const now = new Date().toISOString();
    const transactionId = `MKT-${Date.now().toString(36).toUpperCase()}`;

    // 1. Update listing quantity
    const newQty = listing.quantity - request.quantity;
    await updateDoc(listingRef, { quantity: newQty, is_active: newQty > 0, updated_at: now });

    // 2. Core marketplace transaction record
    const txRef = collection(db, 'marketplace_transactions');
    const transactionDoc = await addDoc(txRef, {
      listing_id: request.listingId,
      buyer_id: user.uid,
      seller_id: listing.owner_id,
      amount: totalCost,
      credits_earned: creditsEarned,
      status: 'completed',
      created_at: now,
    });

    // 3. Write to marketplace_payments (shows in Bills/Payments page)
    const mpRef = collection(db, 'marketplace_payments');
    const paymentDoc = await addDoc(mpRef, {
      user_id: user.uid,
      transaction_id: transactionDoc.id,
      listing_id: request.listingId,
      type: 'purchase',
      resource_type: listing.resource_type,
      quantity: request.quantity,
      unit: listing.unit,
      price_per_unit: listing.price,
      amount: totalCost,
      credits_earned: creditsEarned,
      status: 'completed',
      description: listing.description || listing.resource_type,
      created_at: now,
    });

    // 4. Write receipt metadata to receipts collection
    const receiptsRef = collection(db, 'receipts');
    await addDoc(receiptsRef, {
      user_id: user.uid,
      payment_id: paymentDoc.id,
      payment_type: 'marketplace_purchase',
      transaction_id: transactionId,
      amount: totalCost,
      resource_type: listing.resource_type,
      quantity: request.quantity,
      unit: listing.unit,
      credits_earned: creditsEarned,
      generated_at: now,
    });

    // 5. Update buyer regen_credits
    const buyerCreditsRef = doc(db, 'regen_credits', user.uid);
    const buyerCreditsSnap = await getDoc(buyerCreditsRef);
    if (!buyerCreditsSnap.exists()) {
      await setDoc(buyerCreditsRef, { user_id: user.uid, balance: creditsEarned, total_earned: creditsEarned, total_spent: 0, updated_at: now });
    } else {
      await updateDoc(buyerCreditsRef, { balance: increment(creditsEarned), total_earned: increment(creditsEarned), updated_at: now });
    }

    // 6. Update seller regen_credits
    const sellerAmt = Math.floor(totalCost * 0.1);
    const sellerCreditsRef = doc(db, 'regen_credits', listing.owner_id);
    const sellerSnap = await getDoc(sellerCreditsRef);
    if (sellerSnap.exists()) {
      await updateDoc(sellerCreditsRef, { balance: increment(sellerAmt), total_earned: increment(sellerAmt), updated_at: now });
    }

    const updatedTx = await getDoc(transactionDoc);
    return {
      success: true,
      message: `Successfully purchased ${request.quantity} ${listing.unit} of ${listing.resource_type}`,
      transaction: { ...updatedTx.data(), id: transactionDoc.id } as MarketplaceTransaction,
      creditsEarned,
      paymentId: paymentDoc.id,
    };
  } catch (error) {
    console.error('Buy transaction error:', error);
    return { success: false, message: error instanceof Error ? error.message : 'Transaction failed' };
  }
}

// ─── SELL ───────────────────────────────────────────────────────────────────
export async function sellResource(request: SellRequest): Promise<TransactionResult> {
  try {
    const user = await getCurrentUser();
    if (!user) throw new Error('Authentication required');

    const listingRef = doc(db, 'marketplace_listings', request.listingId);
    const listingSnap = await getDoc(listingRef);

    if (!listingSnap.exists() || !listingSnap.data().is_active) {
      return { success: false, message: 'Listing not found or no longer available' };
    }

    const listing = listingSnap.data() as MarketplaceListing;
    if (listing.listing_type !== 'sell') return { success: false, message: 'This is not a sell listing' };
    if (request.quantity > listing.quantity) return { success: false, message: `Only ${listing.quantity} ${listing.unit} can be sold` };

    const totalEarnings = listing.price * request.quantity;
    const creditsEarned = Math.floor(totalEarnings * 0.15);
    const now = new Date().toISOString();
    const transactionId = `MKT-${Date.now().toString(36).toUpperCase()}`;

    // 1. Update listing
    const newQty = listing.quantity - request.quantity;
    await updateDoc(listingRef, { quantity: newQty, is_active: newQty > 0, updated_at: now });

    // 2. Core transaction record
    const txRef = collection(db, 'marketplace_transactions');
    const transactionDoc = await addDoc(txRef, {
      listing_id: request.listingId,
      buyer_id: listing.owner_id,
      seller_id: user.uid,
      amount: totalEarnings,
      credits_earned: creditsEarned,
      status: 'completed',
      created_at: now,
    });

    // 3. Write to marketplace_payments
    const mpRef = collection(db, 'marketplace_payments');
    const paymentDoc = await addDoc(mpRef, {
      user_id: user.uid,
      transaction_id: transactionDoc.id,
      listing_id: request.listingId,
      type: 'sale',
      resource_type: listing.resource_type,
      quantity: request.quantity,
      unit: listing.unit,
      price_per_unit: listing.price,
      amount: totalEarnings,
      credits_earned: creditsEarned,
      status: 'completed',
      description: listing.description || listing.resource_type,
      created_at: now,
    });

    // 4. Receipt metadata
    const receiptsRef = collection(db, 'receipts');
    await addDoc(receiptsRef, {
      user_id: user.uid,
      payment_id: paymentDoc.id,
      payment_type: 'marketplace_sale',
      transaction_id: transactionId,
      amount: totalEarnings,
      resource_type: listing.resource_type,
      quantity: request.quantity,
      unit: listing.unit,
      credits_earned: creditsEarned,
      generated_at: now,
    });

    // 5. Update seller regen_credits
    const sellerCreditsRef = doc(db, 'regen_credits', user.uid);
    const sellerSnap = await getDoc(sellerCreditsRef);
    if (!sellerSnap.exists()) {
      await setDoc(sellerCreditsRef, { user_id: user.uid, balance: creditsEarned, total_earned: creditsEarned, total_spent: 0, updated_at: now });
    } else {
      await updateDoc(sellerCreditsRef, { balance: increment(creditsEarned), total_earned: increment(creditsEarned), updated_at: now });
    }

    const updatedTx = await getDoc(transactionDoc);
    return {
      success: true,
      message: `Successfully sold ${request.quantity} ${listing.unit} of ${listing.resource_type}`,
      transaction: { ...updatedTx.data(), id: transactionDoc.id } as MarketplaceTransaction,
      creditsEarned,
      paymentId: paymentDoc.id,
    };
  } catch (error) {
    console.error('Sell transaction error:', error);
    return { success: false, message: error instanceof Error ? error.message : 'Transaction failed' };
  }
}

// ─── QUERIES ─────────────────────────────────────────────────────────────────
export async function getUserTransactions(): Promise<MarketplaceTransaction[]> {
  try {
    const user = await getCurrentUser();
    if (!user) return [];
    const txRef = collection(db, 'marketplace_transactions');
    const [buyerSnap, sellerSnap] = await Promise.all([
      getDocs(query(txRef, where('buyer_id', '==', user.uid))),
      getDocs(query(txRef, where('seller_id', '==', user.uid))),
    ]);
    const map = new Map<string, MarketplaceTransaction>();
    buyerSnap.docs.forEach(d => map.set(d.id, { ...d.data(), id: d.id } as MarketplaceTransaction));
    sellerSnap.docs.forEach(d => map.set(d.id, { ...d.data(), id: d.id } as MarketplaceTransaction));
    return Array.from(map.values()).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  } catch (error) {
    console.error('Error in getUserTransactions:', error);
    return [];
  }
}

export async function getActiveListings(): Promise<MarketplaceListing[]> {
  try {
    const listingRef = collection(db, 'marketplace_listings');
    // No orderBy — avoids requiring a composite index on a fresh Firebase project
    const q = query(listingRef, where('is_active', '==', true));
    const snap = await getDocs(q);
    return snap.docs
      .map(d => ({ ...d.data(), id: d.id } as MarketplaceListing))
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  } catch (error) {
    console.error('Error in getActiveListings:', (error as Error).message);
    return [];
  }
}

export async function getUserMarketplacePayments() {
  try {
    const user = await getCurrentUser();
    if (!user) return [];
    const mpRef = collection(db, 'marketplace_payments');
    // No orderBy — avoids requiring a composite index on a fresh Firebase project
    const q = query(mpRef, where('user_id', '==', user.uid));
    const snap = await getDocs(q);
    return snap.docs
      .map(d => ({ ...d.data(), id: d.id }))
      .sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  } catch (error) {
    console.error('Error in getUserMarketplacePayments:', (error as Error).message);
    return [];
  }
}
