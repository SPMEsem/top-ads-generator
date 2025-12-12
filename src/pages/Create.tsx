import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowLeft,
    Sparkles,
    ImageIcon,
    Video,
    Wand2,
    Loader2,
    Download,
    RefreshCw,
    Upload,
    X,
    Instagram,
    Linkedin,
    FacebookIcon as Facebook
} from 'lucide-react';

// API base URL
const API_URL = 'http://localhost:3001/api';

type GenerationType = 'image' | 'video';
type GenerationStatus = 'idle' | 'generating' | 'success' | 'error';

// Style presets for ad generation
const AD_STYLES = [
    {
        id: 'minimalist',
        name: 'Minimalistisk',
        description: 'Rent, enkelt, mycket luft',
        gradient: 'from-gray-100 to-white',
        prompt: 'minimalist clean design with lots of whitespace'
    },
    {
        id: 'bold',
        name: 'Kraftfull',
        description: 'Starka färger, hög kontrast',
        gradient: 'from-red-500 to-orange-500',
        prompt: 'bold vibrant colors with high contrast and eye-catching design'
    },
    {
        id: 'lifestyle',
        name: 'Livsstil',
        description: 'Verklig miljö, autentiskt',
        gradient: 'from-green-400 to-teal-500',
        prompt: 'lifestyle setting with authentic real-world environment'
    },
    {
        id: 'product',
        name: 'Produktfokus',
        description: 'Professionella produktbilder',
        gradient: 'from-purple-400 to-indigo-500',
        prompt: 'clean professional product photography with studio lighting'
    },
    {
        id: 'dynamic',
        name: 'Dynamisk',
        description: 'Rörelse, energi, action',
        gradient: 'from-yellow-400 to-pink-500',
        prompt: 'dynamic movement with energy and motion blur effects'
    },
];

// Platform configurations with aspect ratios
const PLATFORMS = [
    {
        id: 'instagram-reels',
        name: 'Instagram Reels',
        icon: Instagram,
        aspectRatio: '9:16',
        description: 'Vertikal video, 9:16'
    },
    {
        id: 'tiktok',
        name: 'TikTok',
        icon: Video,
        aspectRatio: '9:16',
        description: 'Vertikal video, 9:16'
    },
    {
        id: 'instagram-feed',
        name: 'Instagram Feed',
        icon: Instagram,
        aspectRatio: '1:1',
        description: 'Kvadratisk, 1:1'
    },
    {
        id: 'instagram-story',
        name: 'Instagram Story',
        icon: Instagram,
        aspectRatio: '9:16',
        description: 'Vertikal, 9:16'
    },
    {
        id: 'facebook-feed',
        name: 'Facebook Feed',
        icon: Facebook,
        aspectRatio: '16:9',
        description: 'Horisontell, 16:9'
    },
    {
        id: 'linkedin',
        name: 'LinkedIn',
        icon: Linkedin,
        aspectRatio: '16:9',
        description: 'Horisontell, 16:9'
    },
    {
        id: 'youtube-shorts',
        name: 'YouTube Shorts',
        icon: Video,
        aspectRatio: '9:16',
        description: 'Vertikal video, 9:16'
    },
];

interface GeneratedContent {
    type: GenerationType;
    imageData?: { data: string; mimeType: string };
    videoUrl?: string;
    text?: string;
}

const Create = () => {
    const [generationType, setGenerationType] = useState<GenerationType>('image');
    const [selectedPlatform, setSelectedPlatform] = useState<string>('instagram-reels');
    const [selectedStyle, setSelectedStyle] = useState<string>('minimalist');
    const [prompt, setPrompt] = useState('');
    const [referenceImage, setReferenceImage] = useState<string | null>(null);
    const [referenceImageName, setReferenceImageName] = useState<string>('');
    const [status, setStatus] = useState<GenerationStatus>('idle');
    const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            if (file.size > 10 * 1024 * 1024) { // 10MB limit
                setError('Bilden är för stor. Max 10MB.');
                return;
            }

            const reader = new FileReader();
            reader.onloadend = () => {
                const base64 = (reader.result as string).split(',')[1];
                setReferenceImage(base64);
                setReferenceImageName(file.name);
            };
            reader.readAsDataURL(file);
        }
    };

    const removeReferenceImage = () => {
        setReferenceImage(null);
        setReferenceImageName('');
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const getSelectedPlatform = () => {
        return PLATFORMS.find(p => p.id === selectedPlatform);
    };

    const handleGenerate = async () => {
        if (!prompt.trim()) {
            setError('Vänligen ange en beskrivning för din annons');
            return;
        }

        setStatus('generating');
        setError(null);
        setGeneratedContent(null);

        const platform = getSelectedPlatform();

        try {
            if (generationType === 'image') {
                const response = await fetch(`${API_URL}/generate/image`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        prompt: prompt,
                        aspectRatio: platform?.aspectRatio || '9:16',
                        referenceImage: referenceImage,
                    }),
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error || 'Kunde inte generera bild');
                }

                setGeneratedContent({
                    type: 'image',
                    imageData: data.image,
                    text: data.text,
                });
                setStatus('success');

            } else {
                const response = await fetch(`${API_URL}/generate/video`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        prompt: prompt,
                        duration: 4,
                        aspectRatio: platform?.aspectRatio || '9:16',
                        referenceImage: referenceImage,
                    }),
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error || 'Kunde inte generera video');
                }

                setGeneratedContent({
                    type: 'video',
                    videoUrl: data.video,
                    text: data.prompt,
                });
                setStatus('success');
            }
        } catch (err) {
            console.error('Generation error:', err);
            setError(err instanceof Error ? err.message : 'Ett fel uppstod');
            setStatus('error');
        }
    };

    const handleDownload = () => {
        if (!generatedContent) return;

        if (generatedContent.type === 'image' && generatedContent.imageData) {
            const link = document.createElement('a');
            link.href = `data:${generatedContent.imageData.mimeType};base64,${generatedContent.imageData.data}`;
            link.download = `top-ads-${selectedPlatform}-${Date.now()}.png`;
            link.click();
        } else if (generatedContent.type === 'video' && generatedContent.videoUrl) {
            window.open(generatedContent.videoUrl, '_blank');
        }
    };

    const handleReset = () => {
        setStatus('idle');
        setGeneratedContent(null);
        setError(null);
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-primary-100">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2 text-primary-600 hover:text-primary-900 transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                        <span className="font-medium">Tillbaka</span>
                    </Link>
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary-900 rounded-lg flex items-center justify-center">
                            <Sparkles className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-semibold text-primary-900 text-lg">Top Ads</span>
                    </div>
                    <div className="w-24" />
                </div>
            </nav>

            {/* Main Content */}
            <main className="pt-28 pb-20 px-6">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-10 animate-fade-in">
                        <h1 className="text-4xl md:text-5xl font-bold text-primary-900 tracking-tight">
                            Skapa din annons
                        </h1>
                        <p className="mt-3 text-lg text-primary-500">
                            Välj plattform, ladda upp referensbild och beskriv din vision
                        </p>
                    </div>

                    {/* Step 1: Format Selection */}
                    <div className="mb-8">
                        <h2 className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-4">
                            1. Välj format
                        </h2>
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                onClick={() => setGenerationType('image')}
                                className={`group p-6 rounded-2xl border-2 transition-all text-left ${generationType === 'image'
                                    ? 'border-primary-900 bg-primary-50'
                                    : 'border-primary-200 hover:border-primary-400 bg-white'
                                    }`}
                            >
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${generationType === 'image' ? 'bg-primary-900' : 'bg-primary-100'
                                    }`}>
                                    <ImageIcon className={`w-6 h-6 ${generationType === 'image' ? 'text-white' : 'text-primary-600'}`} />
                                </div>
                                <h3 className="text-lg font-semibold text-primary-900">Stillbild</h3>
                                <p className="text-sm text-primary-500 mt-1">Perfekt för feed-inlägg</p>
                            </button>

                            <button
                                onClick={() => setGenerationType('video')}
                                className={`group p-6 rounded-2xl border-2 transition-all text-left ${generationType === 'video'
                                    ? 'border-primary-900 bg-primary-50'
                                    : 'border-primary-200 hover:border-primary-400 bg-white'
                                    }`}
                            >
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${generationType === 'video' ? 'bg-primary-900' : 'bg-primary-100'
                                    }`}>
                                    <Video className={`w-6 h-6 ${generationType === 'video' ? 'text-white' : 'text-primary-600'}`} />
                                </div>
                                <h3 className="text-lg font-semibold text-primary-900">Video</h3>
                                <p className="text-sm text-primary-500 mt-1">Engagerande videoannonser</p>
                            </button>
                        </div>
                    </div>

                    {/* Step 2: Style Selection */}
                    <div className="mb-8">
                        <h2 className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-4">
                            2. Välj stil
                        </h2>
                        <p className="text-sm text-primary-500 mb-4">
                            Välj en visuell stil baserad på våra tidigare skapade annonser
                        </p>
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                            {AD_STYLES.map((style) => (
                                <button
                                    key={style.id}
                                    onClick={() => setSelectedStyle(style.id)}
                                    className={`p-4 rounded-xl border-2 transition-all text-left ${selectedStyle === style.id
                                        ? 'border-primary-900 bg-primary-50'
                                        : 'border-primary-200 hover:border-primary-400 bg-white'
                                        }`}
                                >
                                    {/* Visual preview gradient */}
                                    <div className={`w-full aspect-square rounded-lg mb-3 bg-gradient-to-br ${style.gradient} border border-primary-100`} />
                                    <div className="font-medium text-primary-900 text-sm">{style.name}</div>
                                    <div className="text-xs text-primary-400 mt-0.5">{style.description}</div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Step 3: Platform Selection */}
                    <div className="mb-8">
                        <h2 className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-4">
                            3. Välj plattform
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {PLATFORMS.map((platform) => {
                                const Icon = platform.icon;
                                return (
                                    <button
                                        key={platform.id}
                                        onClick={() => setSelectedPlatform(platform.id)}
                                        className={`p-4 rounded-xl border-2 transition-all text-left ${selectedPlatform === platform.id
                                            ? 'border-primary-900 bg-primary-50'
                                            : 'border-primary-200 hover:border-primary-400 bg-white'
                                            }`}
                                    >
                                        <Icon className={`w-5 h-5 mb-2 ${selectedPlatform === platform.id ? 'text-primary-900' : 'text-primary-400'
                                            }`} />
                                        <div className="font-medium text-primary-900 text-sm">{platform.name}</div>
                                        <div className="text-xs text-primary-400 mt-0.5">{platform.description}</div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Step 4: Reference Image */}
                    <div className="mb-8">
                        <h2 className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-4">
                            4. Referensbild (valfritt)
                        </h2>
                        <p className="text-sm text-primary-500 mb-4">
                            Ladda upp din produkt, logotyp, app-screenshot eller annat som ska vara med i annonsen
                        </p>

                        {referenceImage ? (
                            <div className="relative inline-block">
                                <img
                                    src={`data:image/jpeg;base64,${referenceImage}`}
                                    alt="Reference"
                                    className="h-32 w-auto rounded-xl border border-primary-200 object-cover"
                                />
                                <button
                                    onClick={removeReferenceImage}
                                    className="absolute -top-2 -right-2 w-6 h-6 bg-primary-900 text-white rounded-full flex items-center justify-center hover:bg-primary-700 transition-colors"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                                <p className="text-xs text-primary-500 mt-2">{referenceImageName}</p>
                            </div>
                        ) : (
                            <button
                                onClick={() => fileInputRef.current?.click()}
                                className="w-full p-8 border-2 border-dashed border-primary-300 rounded-2xl hover:border-primary-400 transition-colors bg-primary-50/50"
                            >
                                <Upload className="w-8 h-8 text-primary-400 mx-auto mb-3" />
                                <p className="text-primary-600 font-medium">Klicka för att ladda upp</p>
                                <p className="text-sm text-primary-400 mt-1">PNG, JPG eller WEBP (max 10MB)</p>
                            </button>
                        )}
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            onChange={handleFileUpload}
                            className="hidden"
                        />
                    </div>

                    {/* Step 5: Prompt */}
                    <div className="mb-8">
                        <h2 className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-4">
                            5. Beskriv din annons
                        </h2>
                        <textarea
                            id="prompt"
                            rows={4}
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="Beskriv vad du vill skapa. T.ex. 'En modern annons för vårt kafé med varm belysning och en inbjudande atmosfär. Visa en kopp kaffe och vårt namn Café Stockholm...'"
                            className="w-full px-6 py-4 rounded-xl border border-primary-200 focus:border-primary-900 focus:ring-2 focus:ring-primary-900/10 outline-none transition-all text-primary-900 placeholder:text-primary-400 resize-none"
                            disabled={status === 'generating'}
                        />
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                            {error}
                        </div>
                    )}

                    {/* Generate Button */}
                    <div className="text-center mb-12">
                        {status === 'success' ? (
                            <div className="flex justify-center gap-4">
                                <button
                                    onClick={handleDownload}
                                    className="group inline-flex items-center gap-3 bg-primary-900 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-primary-800 transition-all"
                                >
                                    <Download className="w-5 h-5" />
                                    Ladda ner
                                </button>
                                <button
                                    onClick={handleReset}
                                    className="group inline-flex items-center gap-3 bg-primary-100 text-primary-900 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-primary-200 transition-all"
                                >
                                    <RefreshCw className="w-5 h-5" />
                                    Skapa ny
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={handleGenerate}
                                disabled={status === 'generating' || !prompt.trim()}
                                className="group inline-flex items-center gap-3 bg-primary-900 text-white px-10 py-4 rounded-xl text-lg font-semibold hover:bg-primary-800 transition-all hover:shadow-xl hover:shadow-primary-900/20 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {status === 'generating' ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Skapar din annons...
                                    </>
                                ) : (
                                    <>
                                        <Wand2 className="w-5 h-5" />
                                        Skapa {generationType === 'image' ? 'bild' : 'video'}
                                    </>
                                )}
                            </button>
                        )}
                        {status === 'generating' && (
                            <p className="mt-4 text-sm text-primary-400">
                                Detta kan ta upp till 30 sekunder...
                            </p>
                        )}
                    </div>

                    {/* Preview Area */}
                    <div className="animate-fade-in">
                        <div className={`aspect-[9/16] max-w-xs mx-auto rounded-2xl overflow-hidden ${generatedContent ? 'bg-primary-900' : 'bg-primary-100 border-2 border-dashed border-primary-300'
                            } flex items-center justify-center`}>
                            {status === 'generating' ? (
                                <div className="text-center p-8">
                                    <Loader2 className="w-12 h-12 text-primary-400 animate-spin mx-auto mb-4" />
                                    <p className="text-primary-500 font-medium">Skapar din {generationType === 'image' ? 'bild' : 'video'}...</p>
                                    <p className="text-sm text-primary-400 mt-2">Det här kan ta en stund</p>
                                </div>
                            ) : generatedContent?.type === 'image' && generatedContent.imageData ? (
                                <img
                                    src={`data:${generatedContent.imageData.mimeType};base64,${generatedContent.imageData.data}`}
                                    alt="Generated ad"
                                    className="w-full h-full object-cover"
                                />
                            ) : generatedContent?.type === 'video' && generatedContent.videoUrl ? (
                                <video
                                    src={generatedContent.videoUrl}
                                    controls
                                    autoPlay
                                    loop
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="text-center p-8">
                                    <div className="w-14 h-14 bg-primary-200 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Sparkles className="w-7 h-7 text-primary-400" />
                                    </div>
                                    <p className="text-primary-500 font-medium">Förhandsvisning</p>
                                    <p className="text-sm text-primary-400 mt-1">Din annons visas här</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Create;
