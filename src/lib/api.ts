import { GoogleGenAI } from '@google/genai';
import Replicate from 'replicate';

/**
 * Google GenAI Client (Nano Banana models)
 * Note: Initialize on server-side only for security
 */
export const createGeminiClient = (apiKey: string) => {
    return new GoogleGenAI({ apiKey });
};

/**
 * Replicate Client (Sora 2 Pro model)
 * Note: Initialize on server-side only for security
 */
export const createReplicateClient = (apiToken: string) => {
    return new Replicate({ auth: apiToken });
};

/**
 * Model identifiers for easy reference
 */
export const AI_MODELS = {
    IMAGE: {
        // Google GenAI image models
        NANO_BANANA: 'gemini-2.0-flash-exp', // Placeholder - update with actual model
    },
    VIDEO: {
        // Replicate video models
        SORA_2_PRO: 'openai/sora', // Placeholder - update with actual model identifier
    },
} as const;
