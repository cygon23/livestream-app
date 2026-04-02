import React from 'react';
import { NavLink } from 'react-router-dom';
import { mockStreams } from '../data/streams';
import { mockCategories } from '../data/categories';
import StreamCard from '../components/stream/StreamCard';
import Badge from '../components/ui/Badge';
import { Compass, TrendingUp, Filter, Search } from 'lucide-react';

const Browse: React.FC = () => {
    return (
        <div className="flex flex-col min-h-screen bg-surface relative overflow-x-hidden">
            {/* Background Texture Blur Overlay */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 blur-[150px] opacity-20 -translate-y-1/2 translate-x-1/3" />
            
            {/* Header Section */}
            <header className="px-6 lg:px-12 pt-12 pb-8 flex flex-col gap-6 relative z-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-8">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-secondary/10 border border-secondary/20 flex items-center justify-center shadow-lg shadow-secondary/5">
                            <Compass className="w-6 h-6 text-secondary" strokeWidth={2.5} />
                        </div>
                        <h1 className="text-3xl lg:text-5xl font-black text-on-surface tracking-[-0.02em] uppercase italic">
                            Browse<span className="text-secondary">.</span>
                        </h1>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                                <Search className="w-4 h-4 text-on-surface-variant group-focus-within:text-secondary transition-colors" strokeWidth={2.5} />
                            </div>
                            <input 
                                type="text" 
                                placeholder="Filter categories..." 
                                className="bg-surface-container-high border border-outline-variant/15 rounded-full py-3 px-12 text-xs font-bold text-on-surface focus:outline-none transition-all shadow-inner w-64 lg:w-80"
                            />
                        </div>
                        <button className="p-3 rounded-full bg-surface-container-high border border-outline-variant/15 hover:bg-surface-container-highest transition-all group">
                            <Filter className="w-4 h-4 text-on-surface-variant group-hover:text-secondary" strokeWidth={2.5} />
                        </button>
                    </div>
                </div>

                {/* Categories Grid (High-End Visual Tiles) */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6 lg:gap-8 mb-16">
                    {mockCategories.map((cat) => (
                        <div key={cat.id} className="group relative aspect-[3/4] rounded-3xl overflow-hidden cursor-pointer active:scale-95 transition-all shadow-2xl border border-outline-variant/15">
                            <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity" />
                            
                            <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col gap-2">
                                <p className="text-xs font-mono font-black text-secondary tracking-widest uppercase opacity-60 group-hover:opacity-100 transition-opacity">{cat.viewers} Watchers</p>
                                <h3 className="text-lg lg:text-xl font-black text-white tracking-tight drop-shadow-md">{cat.name}</h3>
                                <div className="flex flex-wrap gap-1.5 mt-2 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                                    {cat.tags.map(tag => <span key={tag} className="text-[8px] font-black border border-white/20 bg-white/10 backdrop-blur-md px-1.5 py-0.5 rounded uppercase">{tag}</span>)}
                                </div>
                            </div>

                            {/* Neon Glow Hover Ring */}
                            <div className="absolute inset-0 rounded-3xl pointer-events-none ring-2 ring-secondary/0 group-hover:ring-secondary/40 transition-all duration-500" />
                        </div>
                    ))}
                </div>
            </header>

            {/* Trending Section */}
            <section className="px-6 lg:px-12 pb-24 relative z-10">
                <div className="flex items-center gap-4 mb-10">
                    <TrendingUp className="w-6 h-6 text-primary" strokeWidth={2.5} />
                    <h2 className="text-xl lg:text-2xl font-black text-on-surface uppercase tracking-tight">Trending Globally</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-10 gap-y-16">
                    {mockStreams.map((stream, idx) => (
                        <div key={stream.id} className={idx === 0 ? "lg:col-span-2 lg:row-span-1" : ""}>
                             <StreamCard stream={stream} />
                        </div>
                    ))}
                </div>

                <div className="mt-20 flex justify-center">
                    <button className="flex flex-col items-center gap-4 text-on-surface-variant hover:text-on-surface transition-all group">
                         <span className="text-[10px] font-black tracking-[0.3em] uppercase opacity-40 font-mono">Journey To The Next Page</span>
                         <div className="w-[1px] h-20 bg-gradient-to-b from-secondary/40 to-transparent group-hover:h-32 transition-all duration-700" />
                    </button>
                </div>
            </section>
        </div>
    );
};

export default Browse;
