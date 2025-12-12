import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import Replicate from 'replicate';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Initialize AI clients
const geminiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const replicateClient = new Replicate({ auth: process.env.REPLICATE_API_TOKEN });

/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

/**
 * Generate Image with Gemini 3 Pro Image Preview
 * POST /api/generate/image
 * Body: { prompt: string, aspectRatio?: string, referenceImage?: string }
 */
app.post('/api/generate/image', async (req, res) => {
    try {
        const { prompt, aspectRatio = '9:16', referenceImage } = req.body;

        if (!prompt) {
            return res.status(400).json({ error: 'Prompt is required' });
        }

        console.log(`Generating image with Gemini 3 Pro Image Preview...`);
        console.log(`Prompt: ${prompt}`);
        console.log(`Aspect Ratio: ${aspectRatio}`);
        console.log(`Has Reference Image: ${!!referenceImage}`);

        // Build content array
        let contents;

        if (referenceImage) {
            // Include reference image in the prompt
            contents = [
                { text: prompt },
                {
                    inlineData: {
                        mimeType: 'image/jpeg',
                        data: referenceImage,
                    },
                },
            ];
        } else {
            contents = prompt;
        }

        const response = await geminiClient.models.generateContent({
            model: 'gemini-3-pro-image-preview',
            contents: contents,
            config: {
                responseModalities: ['TEXT', 'IMAGE'],
                imageConfig: {
                    aspectRatio: aspectRatio,
                    imageSize: '2K', // High quality output
                },
            },
        });

        // Extract image from response
        const parts = response.candidates?.[0]?.content?.parts || [];
        let imageData = null;
        let textResponse = '';

        for (const part of parts) {
            // Skip thought parts
            if (part.thought) continue;

            if (part.text) {
                textResponse += part.text;
            } else if (part.inlineData) {
                imageData = {
                    data: part.inlineData.data,
                    mimeType: part.inlineData.mimeType,
                };
            }
        }

        if (!imageData) {
            return res.status(500).json({ error: 'No image generated', text: textResponse });
        }

        res.json({
            success: true,
            image: imageData,
            text: textResponse,
        });

    } catch (error) {
        console.error('Image generation error:', error);
        res.status(500).json({
            error: 'Kunde inte skapa bilden. Försök igen.',
            details: error.message
        });
    }
});

/**
 * Generate Video with SORA 2 Pro via Replicate
 * POST /api/generate/video
 * Body: { prompt: string, duration?: number, aspectRatio?: string, referenceImage?: string }
 */
app.post('/api/generate/video', async (req, res) => {
    try {
        const { prompt, aspectRatio = '9:16', referenceImage } = req.body;

        if (!prompt) {
            return res.status(400).json({ error: 'Prompt is required' });
        }

        console.log(`Generating video with SORA 2 Pro...`);
        console.log(`Prompt: ${prompt}`);
        console.log(`Aspect Ratio: ${aspectRatio}`);
        console.log(`Has Reference Image: ${!!referenceImage}`);

        // Use SORA 2 Pro on Replicate
        const input = {
            prompt: prompt,
        };

        // Add reference image if provided (as first frame)
        if (referenceImage) {
            input.image = `data:image/jpeg;base64,${referenceImage}`;
        }

        const output = await replicateClient.run(
            "openai/sora-2-pro",
            { input }
        );

        // Get the video URL from output
        const videoUrl = output.url ? output.url() : output;

        res.json({
            success: true,
            video: videoUrl,
            prompt: prompt,
        });

    } catch (error) {
        console.error('Video generation error:', error);

        // Check for billing/credit errors
        if (error.message?.includes('402') || error.message?.includes('Insufficient credit') || error.message?.includes('Payment Required')) {
            return res.status(402).json({
                error: 'Videogenerering kräver betalning på Replicate.',
                details: 'Gå till https://replicate.com/account/billing för att lägga till betalning.',
                billingUrl: 'https://replicate.com/account/billing'
            });
        }

        res.status(500).json({
            error: 'Kunde inte skapa videon. Försök igen.',
            details: error.message
        });
    }
});

/**
 * List available platforms
 * GET /api/platforms
 */
app.get('/api/platforms', (req, res) => {
    const platforms = [
        { id: 'instagram-reels', name: 'Instagram Reels', aspectRatio: '9:16' },
        { id: 'tiktok', name: 'TikTok', aspectRatio: '9:16' },
        { id: 'instagram-feed', name: 'Instagram Feed', aspectRatio: '1:1' },
        { id: 'instagram-story', name: 'Instagram Story', aspectRatio: '9:16' },
        { id: 'facebook-feed', name: 'Facebook Feed', aspectRatio: '16:9' },
        { id: 'linkedin', name: 'LinkedIn', aspectRatio: '16:9' },
        { id: 'youtube-shorts', name: 'YouTube Shorts', aspectRatio: '9:16' },
    ];

    res.json({ platforms });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📸 Image generation: POST /api/generate/image`);
    console.log(`🎬 Video generation: POST /api/generate/video`);
});
