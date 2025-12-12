import { Link } from 'react-router-dom';
import { Play, Sparkles, Zap, ArrowRight } from 'lucide-react';

const Home = () => {
    // Placeholder video/image cards for social proof
    const socialProofItems = [
        { id: 1, type: 'video', label: 'Mode & Fashion', gradient: 'from-purple-400 to-pink-500', category: 'Fashion' },
        { id: 2, type: 'image', label: 'Produktfoto', gradient: 'from-amber-300 to-orange-500', category: 'E-commerce' },
        { id: 3, type: 'video', label: 'Restaurang & Mat', gradient: 'from-red-400 to-rose-500', category: 'Food' },
        { id: 4, type: 'image', label: 'Tech & App', gradient: 'from-cyan-400 to-blue-500', category: 'Tech' },
        { id: 5, type: 'video', label: 'Fitness & Hälsa', gradient: 'from-green-400 to-emerald-500', category: 'Fitness' },
        { id: 6, type: 'image', label: 'Fastighet', gradient: 'from-slate-400 to-gray-600', category: 'Real Estate' },
        { id: 7, type: 'video', label: 'E-handel', gradient: 'from-violet-400 to-purple-600', category: 'E-commerce' },
        { id: 8, type: 'image', label: 'SaaS & B2B', gradient: 'from-indigo-400 to-blue-600', category: 'SaaS' },
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-primary-100">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary-900 rounded-lg flex items-center justify-center">
                            <Sparkles className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-semibold text-primary-900 text-lg">Top Ads</span>
                    </div>
                    <div className="flex items-center gap-6">
                        <a href="#features" className="text-primary-600 hover:text-primary-900 text-sm font-medium">
                            Funktioner
                        </a>
                        <a href="#examples" className="text-primary-600 hover:text-primary-900 text-sm font-medium">
                            Exempel
                        </a>
                        <Link to="/product-images" className="text-primary-600 hover:text-primary-900 text-sm font-medium">
                            Produktbilder
                        </Link>
                        <Link
                            to="/create"
                            className="bg-primary-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-800 transition-colors"
                        >
                            Kom igång
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="animate-fade-in">
                        <div className="inline-flex items-center gap-2 bg-primary-50 border border-primary-200 rounded-full px-4 py-1.5 mb-8">
                            <Zap className="w-4 h-4 text-primary-600" />
                            <span className="text-sm text-primary-700 font-medium">Snabb och enkel annonsskapare</span>
                        </div>
                    </div>

                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary-900 tracking-tight leading-[1.1] animate-slide-up">
                        Skapa svenska videoannonser på sekunder.
                    </h1>

                    <p className="mt-8 text-xl text-primary-500 max-w-2xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.1s' }}>
                        Skapa professionella annonser för alla plattformar. Inga designkunskaper krävs – bara din vision.
                    </p>

                    <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        <Link
                            to="/create"
                            className="group inline-flex items-center gap-3 bg-primary-900 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-primary-800 transition-all hover:shadow-xl hover:shadow-primary-900/20"
                        >
                            Skapa din första annons
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <button className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-900 px-6 py-4 font-medium transition-colors">
                            <Play className="w-5 h-5" />
                            Se hur det fungerar
                        </button>
                    </div>

                    {/* Stats */}
                    <div className="mt-20 grid grid-cols-3 gap-8 max-w-xl mx-auto animate-fade-in" style={{ animationDelay: '0.3s' }}>
                        <div>
                            <div className="text-3xl font-bold text-primary-900">10k+</div>
                            <div className="text-sm text-primary-500 mt-1">Annonser skapade</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-primary-900">3 sek</div>
                            <div className="text-sm text-primary-500 mt-1">Generationstid</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-primary-900">98%</div>
                            <div className="text-sm text-primary-500 mt-1">Nöjda kunder</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Social Proof - 2x4 Grid */}
            <section id="examples" className="py-20 px-6 bg-primary-50">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-primary-900">Skapad av våra användare</h2>
                        <p className="mt-4 text-primary-500">Se vad andra har skapat med Top Ads</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                        {socialProofItems.map((item, index) => (
                            <div
                                key={item.id}
                                className="group relative aspect-[9/16] rounded-2xl overflow-hidden cursor-pointer hover:scale-[1.02] transition-transform duration-300"
                                style={{ animationDelay: `${index * 0.05}s` }}
                            >
                                {/* Dynamic gradient background per category */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`} />

                                {/* Subtle pattern overlay */}
                                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.3) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

                                {/* Overlay on hover */}
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />

                                {/* Play icon for videos */}
                                {item.type === 'video' && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all">
                                            <Play className="w-5 h-5 text-primary-900 ml-1" fill="currentColor" />
                                        </div>
                                    </div>
                                )}

                                {/* Category badge */}
                                <div className="absolute top-3 left-3">
                                    <span className="bg-white/90 text-primary-900 text-xs font-medium px-2 py-1 rounded-full">
                                        {item.category}
                                    </span>
                                </div>

                                {/* Label */}
                                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                                    <span className="text-white text-sm font-medium">{item.label}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-20 px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-primary-900">Varför Top Ads?</h2>
                        <p className="mt-4 text-primary-500 max-w-xl mx-auto">
                            Allt du behöver för att skapa annonser som konverterar
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="p-8 rounded-2xl bg-primary-50 border border-primary-100 hover:border-primary-200 transition-colors">
                            <div className="w-12 h-12 bg-primary-900 rounded-xl flex items-center justify-center mb-6">
                                <Zap className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-xl font-semibold text-primary-900 mb-3">Blixtsnabb</h3>
                            <p className="text-primary-500 leading-relaxed">
                                Generera professionella videoannonser på sekunder, inte timmar.
                            </p>
                        </div>

                        <div className="p-8 rounded-2xl bg-primary-50 border border-primary-100 hover:border-primary-200 transition-colors">
                            <div className="w-12 h-12 bg-primary-900 rounded-xl flex items-center justify-center mb-6">
                                <Sparkles className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-xl font-semibold text-primary-900 mb-3">Smart</h3>
                            <p className="text-primary-500 leading-relaxed">
                                Förstår din varumärkesidentitet och skapar annonser som konverterar.
                            </p>
                        </div>

                        <div className="p-8 rounded-2xl bg-primary-50 border border-primary-100 hover:border-primary-200 transition-colors">
                            <div className="w-12 h-12 bg-primary-900 rounded-xl flex items-center justify-center mb-6">
                                <Play className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-xl font-semibold text-primary-900 mb-3">Svenska</h3>
                            <p className="text-primary-500 leading-relaxed">
                                Optimerad för svenska marknaden med lokala insikter och språk.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-6 bg-primary-900">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        Redo att skapa din första annons?
                    </h2>
                    <p className="text-primary-300 mb-10 text-lg">
                        Börja gratis. Inga kreditkort krävs.
                    </p>
                    <Link
                        to="/create"
                        className="group inline-flex items-center gap-3 bg-white text-primary-900 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-primary-50 transition-all"
                    >
                        Kom igång nu
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 px-6 border-t border-primary-100">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-primary-900 rounded flex items-center justify-center">
                            <Sparkles className="w-3 h-3 text-white" />
                        </div>
                        <span className="font-medium text-primary-900">Top Ads</span>
                    </div>
                    <div className="text-sm text-primary-500">
                        © 2024 Top Ads Generator. Alla rättigheter förbehållna.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
