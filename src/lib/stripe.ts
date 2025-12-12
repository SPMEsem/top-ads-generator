import Stripe from 'stripe';

/**
 * Stripe Client
 * Note: This should only be used on the server-side
 * Never expose STRIPE_SECRET_KEY to the client
 */
export const createStripeClient = (secretKey: string) => {
    return new Stripe(secretKey, {
        apiVersion: '2025-02-24.acacia',
        typescript: true,
    });
};

/**
 * Subscription tiers for the application
 */
export const SUBSCRIPTION_TIERS = {
    FREE: {
        id: 'free',
        name: 'Free',
        price: 0,
        features: [
            '5 video ads per month',
            'Basic templates',
            'Watermark included',
        ],
    },
    PRO: {
        id: 'pro',
        name: 'Pro',
        price: 29,
        priceId: 'price_pro_monthly', // Update with actual Stripe price ID
        features: [
            '50 video ads per month',
            'All templates',
            'No watermark',
            'Priority rendering',
        ],
    },
    ENTERPRISE: {
        id: 'enterprise',
        name: 'Enterprise',
        price: 99,
        priceId: 'price_enterprise_monthly', // Update with actual Stripe price ID
        features: [
            'Unlimited video ads',
            'Custom templates',
            'API access',
            'Dedicated support',
        ],
    },
} as const;
