/**
 * Payment Processing Module (Firebase)
 *
 * Handles bill payments with multiple payment methods.
 * Designed for Firestore with proper audit trail.
 */

import { db } from "./firebaseClient";
import { getCurrentUser } from "./auth";
import { doc, getDoc, updateDoc, increment, collection, addDoc, query, where, getDocs } from "firebase/firestore";
import type { Bill } from "../types/database.types";

export type PaymentMethod = "credit_card" | "debit_card" | "upi" | "net_banking" | "regen_credits";

export interface PaymentRequest {
  billId: string;
  amount: number;
  method: PaymentMethod;
  cardDetails?: {
    number?: string;
    cvv?: string;
    expiry?: string;
  };
  upiId?: string;
}

export interface PaymentResult {
  success: boolean;
  transactionId?: string;
  message: string;
  bill?: Bill;
}

export async function processBillPayment(request: PaymentRequest): Promise<PaymentResult> {
  try {
    const user = await getCurrentUser();
    if (!user) {
      throw new Error("Authentication required");
    }

    // 1. Fetch and validate bill
    const billRef = doc(db, "bills", request.billId);
    const billSnap = await getDoc(billRef);

    if (!billSnap.exists() || billSnap.data().user_id !== user.uid) {
      return { success: false, message: "Bill not found or access denied" };
    }

    const billData = billSnap.data() as Bill;

    if (billData.status === "paid") {
      return { success: false, message: "Bill has already been paid" };
    }

    if (request.amount !== billData.amount) {
      return { success: false, message: "Payment amount does not match bill amount" };
    }

    // 2. Handle ReGenCredits payment
    if (request.method === "regen_credits") {
      const creditsRef = doc(db, "regen_credits", user.uid);
      const creditsSnap = await getDoc(creditsRef);

      if (!creditsSnap.exists()) {
        return { success: false, message: "Unable to fetch ReGenCredits balance" };
      }

      const creditsData = creditsSnap.data();

      if (creditsData.balance < request.amount) {
        return { success: false, message: `Insufficient ReGenCredits. You have ₹${creditsData.balance}, but need ₹${request.amount}` };
      }

      await updateDoc(creditsRef, {
        balance: increment(-request.amount),
        total_spent: increment(request.amount),
      });
    }

    // 3. Simulate payment gateway
    await simulatePaymentGateway(request);

    // 4. Create payment record
    const transactionId = generateTransactionId();

    const paymentsRef = collection(db, "payments");
    await addDoc(paymentsRef, {
      user_id: user.uid,
      bill_id: billRef.id,
      amount: request.amount,
      currency: "INR",
      payment_method: request.method,
      status: "completed",
      payment_provider: "mock_gateway",
      provider_payment_id: transactionId,
      receipt_url: null,
      created_at: new Date().toISOString()
    });

    // 5. Update bill
    await updateDoc(billRef, {
      status: "paid",
      paid_at: new Date().toISOString(),
      payment_method: request.method,
      payment_reference: transactionId,
      updated_at: new Date().toISOString()
    });

    const updatedBillSnap = await getDoc(billRef);

    return {
      success: true,
      transactionId,
      message: "Payment successful",
      bill: { ...updatedBillSnap.data(), id: billRef.id } as Bill,
    };
  } catch (error) {
    console.error("Payment processing error:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Payment processing failed",
    };
  }
}

async function simulatePaymentGateway(request: PaymentRequest): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 1200));

  switch (request.method) {
    case "credit_card":
    case "debit_card":
      if (!request.cardDetails?.number || request.cardDetails.number.length < 16) {
        throw new Error("Invalid card details");
      }
      break;
    case "upi":
      if (!request.upiId || !request.upiId.includes("@")) {
        throw new Error("Invalid UPI ID");
      }
      break;
    case "net_banking":
    case "regen_credits":
      break;
  }

  if (Math.random() < 0.03) {
    throw new Error("Payment gateway declined the transaction");
  }
}

function generateTransactionId(): string {
  const time = Date.now().toString(36);
  const rand = Math.random().toString(36).substring(2, 10);
  return `TXN-${time}-${rand}`.toUpperCase();
}

export async function getPaymentHistory(): Promise<Bill[]> {
  try {
    const user = await getCurrentUser();
    if (!user) return [];

    const billsRef = collection(db, "bills");
    // No orderBy — avoids requiring a composite index on a fresh Firebase project
    const q = query(billsRef, where("user_id", "==", user.uid), where("status", "==", "paid"));
    const querySnapshot = await getDocs(q);

    return querySnapshot.docs
      .map(doc => ({ ...doc.data(), id: doc.id }) as Bill)
      .sort((a, b) => new Date(b.paid_at || b.updated_at).getTime() - new Date(a.paid_at || a.updated_at).getTime());
  } catch {
    return [];
  }
}

export async function checkRegenCreditsBalance(amount: number): Promise<{ sufficient: boolean; balance: number }> {
  try {
    const user = await getCurrentUser();
    if (!user) return { sufficient: false, balance: 0 };

    const creditsRef = doc(db, "regen_credits", user.uid);
    const creditsSnap = await getDoc(creditsRef);

    if (!creditsSnap.exists()) {
      return { sufficient: false, balance: 0 };
    }

    const balance = creditsSnap.data().balance;
    return {
      sufficient: balance >= amount,
      balance: balance,
    };
  } catch {
    return { sufficient: false, balance: 0 };
  }
}