import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowLeft,
    Sparkles,
    Upload,
    X,
    Wand2,
    Loader2,
    Download,
    RefreshCw,
    ShoppingBag,
    Check
} from 'lucide-react';

// API base URL
const API_URL = 'http://localhost:3001/api';

type GenerationStatus = 'idle' | 'generating' | 'success' | 'error';

// Product image styles
const PRODUCT_STYLES = [
    {
        id: 'white-bg',
        name: 'Vit bakgrund',
        description: 'Ren vit bakgrund, perfekt för produktlistor',
        gradient: 'from-gray-100 to-white',
        prompt: 'professional product photography on pure white background, e-commerce style, clean and minimal'
    },
    {
        id: 'lifestyle',
        name: 'Livsstilsbild',
        description: 'Produkten i naturlig miljö',
        gradient: 'from-amber-200 to-orange-300',
        prompt: 'lifestyle product photography in natural setting, warm lighting, authentic feel'
    },
    {
        id: 'studio',
        name: 'Studio',
        description: 'Professionell studioljusting',
        gradient: 'from-slate-300 to-gray-400',
        prompt: 'professional studio product photography with dramatic lighting and shadows'
    },
    {
        id: 'flat-lay',
        name: 'Flat Lay',
        description: 'Ovanifrån med tillbehör',
        gradient: 'from-pink-200 to-purple-300',
        prompt: 'flat lay product photography from above with complementary props and accessories'
    },
];

// Aspect ratio options for e-commerce
const ASPECT_RATIOS = [
    { id: '1:1', name: 'Kvadrat', description: 'Instagram & Shopify' },
    { id: '4:5', name: 'Porträtt', description: 'Instagram Feed' },
    { id: '3:4', name: 'Produkt', description: 'E-handel standard' },
    { id: '16:9', name: 'Liggande', description: 'Banner & Hero' },
];

interface GeneratedContent {
    imageData?: { data: string; mimeType: string };
    text?: string;
}

const ProductImages = () => {
    const [selectedStyle, setSelectedStyle] = useState<string>('white-bg');
    const [selectedRatio, setSelectedRatio] = useState<string>('1:1');
    const [productDescription, setProductDescription] = useState('');
    const [referenceImage, setReferenceImage] = useState<string | null>(null);
    const [referenceImageName, setReferenceImageName] = useState<string>('');
    const [status, setStatus] = useState<GenerationStatus>('idle');
    const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            if (file.size > 10 * 1024 * 1024) {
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

    const handleGenerate = async () => {
        if (!productDescription.trim() && !referenceImage) {
            setError('Ladda upp en produktbild eller beskriv din produkt');
            return;
        }

        setStatus('generating');
        setError(null);
        setGeneratedContent(null);

        const style = PRODUCT_STYLES.find(s => s.id === selectedStyle);
        const fullPrompt = `${style?.prompt}. Product: ${productDescription}`;

        try {
            const response = await fetch(`${API_URL}/generate/image`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    prompt: fullPrompt,
                    aspectRatio: selectedRatio,
                    referenceImage: referenceImage,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Kunde inte generera bild');
            }

            setGeneratedContent({
                imageData: data.image,
                text: data.text,
            });
            setStatus('success');

        } catch (err) {
            console.error('Generation error:', err);
            setError(err instanceof Error ? err.message : 'Ett fel uppstod');
            setStatus('error');
        }
    };

    const handleDownload = () => {
        if (!generatedContent?.imageData) return;

        const link = document.createElement('a');
        link.href = `data:${generatedContent.imageData.mimeType};base64,${generatedContent.imageData.data}`;
        link.download = `product-image-${selectedStyle}-${Date.now()}.png`;
        link.click();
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
                    {/* Header with Shopify Badge */}
                    <div className="text-center mb-10 animate-fade-in">
                        <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 rounded-full px-4 py-1.5 mb-6">
                            <ShoppingBag className="w-4 h-4 text-green-600" />
                            <span className="text-sm text-green-700 font-medium">Perfect for Shopify</span>
                            <Check className="w-4 h-4 text-green-600" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-primary-900 tracking-tight">
                            Produktbilder
                        </h1>
                        <p className="mt-3 text-lg text-primary-500">
                            Skapa professionella produktbilder för din e-handel på sekunder
                        </p>
                    </div>

                    {/* Step 1: Upload Product Image */}
                    <div className="mb-8">
                        <h2 className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-4">
                            1. Ladda upp produktbild
                        </h2>
                        <p className="text-sm text-primary-500 mb-4">
                            Ladda upp en bild av din produkt som vi ska förbättra
                        </p>

                        {referenceImage ? (
                            <div className="relative inline-block">
                                <img
                                    src={`data:image/jpeg;base64,${referenceImage}`}
                                    alt="Product"
                                    className="h-40 w-auto rounded-xl border border-primary-200 object-cover"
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
                                <p className="text-primary-600 font-medium">Klicka för att ladda upp produktbild</p>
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

                    {/* Step 2: Style Selection */}
                    <div className="mb-8">
                        <h2 className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-4">
                            2. Välj bildstil
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {PRODUCT_STYLES.map((style) => (
                                <button
                                    key={style.id}
                                    onClick={() => setSelectedStyle(style.id)}
                                    className={`p-4 rounded-xl border-2 transition-all text-left ${selectedStyle === style.id
                                        ? 'border-primary-900 bg-primary-50'
                                        : 'border-primary-200 hover:border-primary-400 bg-white'
                                        }`}
                                >
                                    <div className={`w-full aspect-square rounded-lg mb-3 bg-gradient-to-br ${style.gradient} border border-primary-100`} />
                                    <div className="font-medium text-primary-900 text-sm">{style.name}</div>
                                    <div className="text-xs text-primary-400 mt-0.5">{style.description}</div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Step 3: Aspect Ratio */}
                    <div className="mb-8">
                        <h2 className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-4">
                            3. Välj format
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {ASPECT_RATIOS.map((ratio) => (
                                <button
                                    key={ratio.id}
                                    onClick={() => setSelectedRatio(ratio.id)}
                                    className={`p-4 rounded-xl border-2 transition-all text-left ${selectedRatio === ratio.id
                                        ? 'border-primary-900 bg-primary-50'
                                        : 'border-primary-200 hover:border-primary-400 bg-white'
                                        }`}
                                >
                                    <div className="font-medium text-primary-900 text-sm">{ratio.name}</div>
                                    <div className="text-xs text-primary-400 mt-0.5">{ratio.id}</div>
                                    <div className="text-xs text-green-600 mt-1">{ratio.description}</div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Step 4: Description */}
                    <div className="mb-8">
                        <h2 className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-4">
                            4. Beskriv produkten (valfritt)
                        </h2>
                        <textarea
                            rows={3}
                            value={productDescription}
                            onChange={(e) => setProductDescription(e.target.value)}
                            placeholder="T.ex. 'Ekologisk handgjord tvål med lavendeldoft' eller 'Svart läderväska med gulddetaljer'"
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
                                disabled={status === 'generating' || (!productDescription.trim() && !referenceImage)}
                                className="group inline-flex items-center gap-3 bg-primary-900 text-white px-10 py-4 rounded-xl text-lg font-semibold hover:bg-primary-800 transition-all hover:shadow-xl hover:shadow-primary-900/20 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {status === 'generating' ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Skapar produktbild...
                                    </>
                                ) : (
                                    <>
                                        <Wand2 className="w-5 h-5" />
                                        Skapa produktbild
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
                        <div className={`aspect-square max-w-sm mx-auto rounded-2xl overflow-hidden ${generatedContent ? 'bg-primary-900' : 'bg-primary-100 border-2 border-dashed border-primary-300'
                            } flex items-center justify-center`}>
                            {status === 'generating' ? (
                                <div className="text-center p-8">
                                    <Loader2 className="w-12 h-12 text-primary-400 animate-spin mx-auto mb-4" />
                                    <p className="text-primary-500 font-medium">Skapar din produktbild...</p>
                                    <p className="text-sm text-primary-400 mt-2">Det här kan ta en stund</p>
                                </div>
                            ) : generatedContent?.imageData ? (
                                <img
                                    src={`data:${generatedContent.imageData.mimeType};base64,${generatedContent.imageData.data}`}
                                    alt="Generated product"
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="text-center p-8">
                                    <div className="w-14 h-14 bg-primary-200 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <ShoppingBag className="w-7 h-7 text-primary-400" />
                                    </div>
                                    <p className="text-primary-500 font-medium">Förhandsvisning</p>
                                    <p className="text-sm text-primary-400 mt-1">Din produktbild visas här</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Shopify Tips Section */}
                    <div className="mt-16 p-8 bg-green-50 rounded-2xl border border-green-200">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                                <ShoppingBag className="w-6 h-6 text-green-600" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-green-900 mb-2">Tips för Shopify</h3>
                                <ul className="text-sm text-green-700 space-y-2">
                                    <li className="flex items-center gap-2">
                                        <Check className="w-4 h-4" />
                                        Använd kvadratiskt format (1:1) för produktlistor
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <Check className="w-4 h-4" />
                                        Vit bakgrund rekommenderas för en ren look
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <Check className="w-4 h-4" />
                                        Komplettera med livsstilsbilder för mer engagemang
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ProductImages;
