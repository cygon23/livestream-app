import React from 'react';
import { NavLink } from 'react-router-dom';
import { mockStreams } from '../data/streams';
import StreamCard from '../components/stream/StreamCard';
import Badge from '../components/ui/Badge';
import { Heart, Users, ChevronRight } from 'lucide-react';

const Following: React.FC = () => {
    // Mock followed creators (subset of streams)
    const liveFollowed = mockStreams.filter(s => s.isLive).slice(0, 4);
    const recommended = mockStreams.slice(4, 8);

    return (
        <div className="flex flex-col min-h-screen bg-surface relative overflow-x-hidden">
            {/* Background Texture Blur Overlay */}
            <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
            
            {/* Header Section */}
            <header className="px-6 lg:px-12 pt-12 pb-8 flex flex-col gap-6 relative z-10">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shadow-lg shadow-primary/5">
                        <Heart className="w-6 h-6 text-primary" strokeWidth={2.5} />
                    </div>
                    <h1 className="text-3xl lg:text-5xl font-black text-on-surface tracking-[-0.02em] uppercase italic">
                        Following<span className="text-primary">.</span>
                    </h1>
                </div>

                {/* Sub-nav tabs */}
                <div className="flex gap-8 border-b border-outline-variant/15">
                    {['Overview', 'Live', 'Videos', 'Schedule'].map((tab) => (
                        <button 
                            key={tab} 
                            className={`pb-4 text-xs font-black tracking-widest uppercase transition-all relative group
                            ${tab === 'Overview' ? 'text-on-surface' : 'text-on-surface-variant hover:text-on-surface'}`}
                        >
                            {tab}
                            {tab === 'Overview' && (
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full shadow-[0_0_8px_rgba(186,158,255,0.6)]" />
                            )}
                        </button>
                    ))}
                </div>
            </header>

            {/* Live Now Carousel (Scrollable Surface) */}
            <section className="px-6 lg:px-12 mb-16 relative z-10">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                         <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse shadow-lg shadow-tertiary/40" />
                         <h2 className="text-sm font-black text-on-surface-variant uppercase tracking-[0.2em] font-mono">Live Creators</h2>
                    </div>
                    <button className="text-[10px] font-black text-primary uppercase tracking-widest flex items-center gap-2 hover:translate-x-1 transition-transform">
                        View All <ChevronRight className="w-3 h-3" />
                    </button>
                </div>

                <div className="flex gap-6 lg:gap-8 overflow-x-auto pb-6 scrollbar-hide">
                    {liveFollowed.map((stream) => (
                        <NavLink 
                            key={stream.id}
                            to={`/channel/${stream.streamer.username}`} 
                            className="flex flex-col items-center gap-4 shrink-0 group"
                        >
                            <div className="relative">
                                <div className="absolute -inset-1.5 bg-gradient-to-tr from-primary to-secondary rounded-full opacity-60 group-hover:opacity-100 transition-opacity blur-[2px] animate-pulse" />
                                <div className="relative w-20 h-20 lg:w-24 lg:h-24 rounded-full border-4 border-surface bg-surface-container-highest overflow-hidden z-10 shadow-2xl">
                                    <img 
                                        src={stream.streamer.avatarUrl} 
                                        alt={stream.streamer.username} 
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                                    />
                                </div>
                                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 z-20">
                                    <Badge variant="tertiary" className="text-[8px] px-2 py-0.5 shadow-lg">LIVE</Badge>
                                </div>
                            </div>
                            <span className="text-[10px] font-black text-on-surface uppercase tracking-widest">{stream.streamer.username}</span>
                        </NavLink>
                    ))}
                </div>
            </section>

            {/* Content Feed Layout (Asymmetric Architecture) */}
            <div className="px-6 lg:px-12 grid grid-cols-1 xl:grid-cols-4 gap-12 lg:gap-16 pb-24 relative z-10">
                
                {/* Main Content: Recent Highlights */}
                <section className="xl:col-span-3 space-y-12">
                     <div className="flex items-center gap-3 mb-4">
                         <h2 className="text-xl lg:text-2xl font-black text-on-surface uppercase tracking-tight">Recent Interstellar Broadcasts</h2>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                         {mockStreams.slice(0, 4).map((stream, idx) => (
                             <div key={stream.id} className={idx === 0 ? "md:col-span-2" : ""}>
                                 <StreamCard stream={stream} />
                             </div>
                         ))}
                    </div>
                </section>

                {/* Sidebar Content: Recommended */}
                <aside className="space-y-12 h-max sticky top-24">
                    <div className="bg-surface-container-low/40 backdrop-blur-3xl border border-outline-variant/15 rounded-[32px] p-8 space-y-8 shadow-2xl">
                         <div className="flex items-center gap-3">
                             <Users className="w-5 h-5 text-primary" strokeWidth={2.5} />
                             <h3 className="text-xs font-black text-on-surface uppercase tracking-[0.2em] font-mono">For You</h3>
                         </div>
                         
                         <div className="space-y-6">
                             {recommended.map((stream) => (
                                 <NavLink 
                                    key={stream.id}
                                    to={`/stream/${stream.id}`}
                                    className="flex items-start gap-4 group transition-all"
                                 >
                                     <div className="w-12 h-12 rounded-xl border border-outline-variant/15 overflow-hidden shrink-0 group-hover:scale-105 transition-transform bg-surface-container-highest">
                                         <img src={stream.thumbnailUrl} alt={stream.title} className="w-full h-full object-cover" />
                                     </div>
                                     <div className="flex-1 min-w-0">
                                         <p className="text-[11px] font-black text-on-surface group-hover:text-primary transition-colors truncate">{stream.title}</p>
                                         <p className="text-[10px] font-bold text-on-surface-variant uppercase mt-1">{stream.streamer.username}</p>
                                         <div className="flex items-center gap-1.5 mt-2">
                                             <span className="w-1 h-1 rounded-full bg-on-surface-variant/40" />
                                             <span className="text-[9px] font-mono font-bold text-on-surface-variant uppercase tracking-widest">{stream.viewerCount.toLocaleString()} V</span>
                                         </div>
                                     </div>
                                 </NavLink>
                             ))}
                         </div>

                         <button className="w-full py-4 rounded-2xl bg-white/5 border border-outline-variant/15 text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] hover:bg-white/10 hover:text-on-surface transition-all">
                             Expand Horizon
                         </button>
                    </div>
                </aside>

            </div>
        </div>
    );
};

export default Following;
