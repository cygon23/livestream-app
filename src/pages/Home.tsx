import React from 'react';
import { mockStreams } from '../data/streams';
import StreamCard from '../components/stream/StreamCard';
import Badge from '../components/ui/Badge';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-full bg-surface relative overflow-x-hidden">
        {/* Cinematic Nebula Texture Overlay (Baseline Grain) */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay z-0" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/stardust.png")' }} />
        
        {/* Hero Section: The Ionized Gas Entry */}
        <section className="relative px-6 lg:px-12 py-16 lg:py-24 overflow-hidden z-10">
            {/* Background Blurs (The Nebula) */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4 animate-pulse-slow" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4" />
            
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col gap-6 max-w-3xl">
                    <div className="flex items-center gap-3">
                        <Badge variant="primary">Featured Stream</Badge>
                        <span className="text-[10px] font-mono font-black tracking-[0.2em] text-on-surface-variant uppercase opacity-60">Tonight's Highlight</span>
                    </div>
                    
                    <h1 className="text-5xl lg:text-8xl font-black text-on-surface tracking-[-0.02em] leading-[0.9] drop-shadow-2xl">
                        Enter the <br />
                        <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">Nexus Arena</span>
                    </h1>
                    
                    <p className="text-on-surface-variant text-lg lg:text-xl font-medium leading-relaxed opacity-80 max-w-xl">
                        Deep-space strategic gameplay, high-energy community events, and the future of interstellar broadcasting.
                    </p>
                    
                    <div className="flex gap-4 mt-4">
                        <button className="px-10 py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-sm font-black text-black shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all uppercase tracking-widest group overflow-hidden">
                           <span className="relative z-10">Watch Featured</span>
                           <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                        </button>
                        <button className="px-10 py-4 rounded-full bg-white/5 border border-outline-variant/15 backdrop-blur-xl text-sm font-black text-on-surface hover:bg-white/10 transition-all uppercase tracking-widest">
                            Browse All
                        </button>
                    </div>
                </div>
            </div>
        </section>

        {/* Discovery Grid: Intentional Asymmetry */}
        <section className="px-6 lg:px-12 py-12 lg:py-20 z-10 relative">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 px-2">
                    <div className="flex flex-col gap-2">
                        <h2 className="text-2xl lg:text-4xl font-black text-on-surface tracking-[-0.02em] uppercase">Discovery Feed</h2>
                        <div className="h-1 w-20 bg-gradient-to-r from-primary to-transparent rounded-full" />
                    </div>
                    <div className="flex gap-4 mb-1">
                        {['All', 'Gaming', 'Creative', 'Tech'].map((v) => (
                           <button key={v} className={`px-5 py-2 rounded-full text-[10px] font-black tracking-widest uppercase transition-all ${v === 'All' ? 'bg-primary text-black' : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'}`}>
                            {v}
                           </button>
                        ))}
                    </div>
                </div>

                {/* Asymmetric Grid Implementation */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
                    {mockStreams.map((stream, idx) => (
                        <div 
                            key={stream.id} 
                            className={`transition-all duration-700 delay-[${idx * 100}ms]
                                ${idx % 7 === 0 ? 'xl:col-span-2 xl:row-span-1' : ''}
                                ${idx % 5 === 0 ? 'lg:translate-y-8' : ''}
                                ${idx % 3 === 0 ? 'lg:translate-y-[-8px]' : ''}
                            `}
                        >
                            <StreamCard stream={stream} />
                        </div>
                    ))}
                </div>

                {/* Show More Trigger */}
                <div className="mt-32 flex flex-col items-center gap-6">
                    <button className="px-12 py-4 rounded-full bg-surface-container-high border border-outline-variant/15 text-xs font-black tracking-[0.3em] uppercase hover:bg-surface-container-highest transition-all group">
                        Load More Pulses
                    </button>
                    <div className="w-[1px] h-24 bg-gradient-to-b from-outline-variant/30 to-transparent" />
                </div>
            </div>
        </section>
    </div>
  );
};

export default Home;
