/**
 * Firebase-compatible TypeScript interfaces
 * Replaces the old Supabase schema types
 */

export interface Bill {
    id: string;
    user_id: string;
    bill_type: string;
    amount: number;
    currency: string;
    due_date: string;
    status: 'pending' | 'paid' | 'overdue';
    paid_at?: string;
    payment_method?: string;
    payment_reference?: string;
    provider?: string;
    account_number?: string;
    period_start?: string;
    period_end?: string;
    units_consumed?: number;
    created_at: string;
    updated_at: string;
}

export interface RegenCredit {
    id: string;
    user_id: string;
    balance: number;
    total_earned: number;
    total_spent: number;
    updated_at: string;
}

export interface MarketplaceListing {
    id: string;
    owner_id: string;
    resource_type: string;
    listing_type: 'buy' | 'sell';
    quantity: number;
    unit: string;
    price: number;
    currency: string;
    is_active: boolean;
    description?: string;
    latitude?: number;
    longitude?: number;
    address?: string;
    created_at: string;
    updated_at: string;
}

export interface MarketplaceTransaction {
    id: string;
    listing_id: string;
    buyer_id: string;
    seller_id: string;
    amount: number;
    credits_earned: number;
    status: string;
    created_at: string;
}

export interface Payment {
    id: string;
    user_id: string;
    bill_id: string;
    amount: number;
    currency: string;
    payment_method: string;
    status: string;
    payment_provider: string;
    provider_payment_id: string;
    receipt_url?: string | null;
    created_at: string;
}

export interface UserProfile {
    id: string;
    email: string;
    full_name?: string;
    organization?: string;
    resource_type?: string;
    created_at: string;
    updated_at: string;
}
