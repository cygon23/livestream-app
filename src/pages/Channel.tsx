import React from 'react';
import { useParams } from 'react-router-dom';
import { mockStreams } from '../data/streams';
import StreamCard from '../components/stream/StreamCard';
import Badge from '../components/ui/Badge';

const Channel: React.FC = () => {
    const { username } = useParams<{ username: string }>();
    const streamerName = username || 'NeonViper';

    // Mock streamer details
    const streamer = {
        name: streamerName,
        followers: '1,248,502',
        bio: 'Professional VALORANT player and interstellar broadcast enthusiast. Join the nebula for high-energy strategic gameplay every weeknight.',
        isVerified: true,
        socials: { twitter: '@NeonViper', discord: 'discord.gg/nebula' }
    };

    return (
        <div className="flex flex-col min-h-full bg-surface relative overflow-x-hidden">
            {/* Baseline Grain Texture */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.02] mix-blend-overlay z-0" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/stardust.png")' }} />

            {/* Cinematic Banner Section */}
            <div className="relative h-64 lg:h-96 overflow-hidden">
                <div className="absolute inset-0 bg-neutral-900 overflow-hidden">
                    {/* Parallax-style Nebula Background Placeholder */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 via-secondary/20 to-tertiary/30 animate-pulse-slow" />
                    <div className="absolute top-0 left-0 w-[800px] h-full bg-primary/20 blur-[150px] opacity-20 -translate-x-1/2" />
                    <div className="absolute bottom-0 right-0 w-[600px] h-full bg-secondary/15 blur-[120px] opacity-15 translate-x-1/3" />
                    {/* Banner Noise Overlay */}
                    <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/stardust.png")' }} />
                </div>
                {/* Banner Overlay Texture */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#0e0e10_90%)]" />
                <div className="absolute inset-0 bg-black/20 backdrop-blur-xl opacity-20" />
            </div>

            {/* Profile Identity Overlay */}
            <div className="px-6 lg:px-12 -mt-20 lg:-mt-32 relative z-10 flex flex-col md:flex-row items-center md:items-end gap-8 lg:gap-12 pb-12 border-b border-outline-variant/15">
                {/* Avatar Section */}
                <div className="relative shrink-0 transition-transform hover:scale-105 duration-500">
                    <div className="absolute -inset-3 bg-gradient-to-tr from-primary via-secondary to-tertiary rounded-full opacity-20 blur-[6px]" />
                    <div className="relative w-40 h-40 lg:w-56 lg:h-56 rounded-full border-[6px] border-surface bg-surface-container-highest overflow-hidden z-20 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.6)]">
                         <img 
                            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${streamerName}`} 
                            alt={streamerName} 
                            className="w-full h-full object-cover" 
                        />
                    </div>
                    {/* Pulsing Live Ring Placeholder */}
                    <div className="absolute -inset-1 rounded-full border-2 border-primary/40 animate-ping opacity-40 z-10" />
                </div>

                {/* Identity Metadata & Actions */}
                <div className="flex-1 flex flex-col md:flex-row gap-8 items-center md:items-end justify-between w-full h-full pb-4">
                    <div className="flex flex-col gap-4 text-center md:text-left">
                        <div className="flex items-center justify-center md:justify-start gap-4">
                            <h1 className="text-4xl lg:text-6xl font-black text-on-surface tracking-[-0.02em] drop-shadow-lg leading-none">
                                {streamerName}
                            </h1>
                            {streamer.isVerified && <Badge variant="primary" className="mb-2 shadow-lg shadow-primary/20">Verified Partner</Badge>}
                        </div>
                        <div className="flex flex-col gap-2">
                             <p className="text-sm lg:text-base font-black tracking-widest text-primary uppercase opacity-90 drop-shadow-md font-mono">
                                {streamer.followers} Subscribers
                            </p>
                            <p className="max-w-2xl text-on-surface-variant font-medium leading-relaxed opacity-80 decoration-primary decoration-1 underline-offset-4 line-clamp-2">
                                {streamer.bio}
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-4 items-center shrink-0">
                        <button className="px-12 py-4 rounded-full bg-gradient-to-r from-primary via-secondary to-tertiary text-sm font-black text-black shadow-2xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all uppercase tracking-widest overflow-hidden group">
                           <span className="relative z-10">Subscribe to Channel</span>
                           <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                        </button>
                        <button className="px-12 py-4 rounded-full bg-white/5 border border-outline-variant/15 backdrop-blur-xl text-sm font-black text-on-surface hover:bg-white/10 transition-all uppercase tracking-widest">
                            Follow
                        </button>
                    </div>
                </div>
            </div>

            {/* Navigation Tabs (Interstellar Architecture) */}
            <nav className="flex px-6 lg:px-12 border-b border-outline-variant/15 gap-12 lg:gap-16 mt-4">
                {['Home', 'Schedule', 'Videos', 'Clips', 'About'].map((tab) => (
                    <button 
                        key={tab} 
                        className={`py-8 text-xs font-black tracking-[0.25em] uppercase transition-all relative group
                        ${tab === 'Home' ? 'text-on-surface' : 'text-on-surface-variant hover:text-on-surface'}`}
                    >
                        {tab}
                        {tab === 'Home' && (
                            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-secondary rounded-t-full shadow-[0_0_10px_rgba(186,158,255,0.6)] animate-pulse" />
                        )}
                        <div className={`absolute bottom-0 left-0 right-0 h-1 bg-primary/20 rounded-t-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${tab === 'Home' ? 'hidden' : ''}`} />
                    </button>
                ))}
            </nav>

            {/* Content: Recent Broadcasts Grid (Nebula Tier 2) */}
            <section className="px-6 lg:px-12 py-16 lg:py-24 z-10">
                <div className="flex items-center justify-between mb-12">
                     <h2 className="text-xl lg:text-3xl font-black text-on-surface uppercase tracking-[-0.02em] opacity-60">
                        Recent Interstellar Broadcasts
                    </h2>
                    <div className="flex items-center gap-4">
                        <button className="text-xs font-black tracking-widest text-on-surface-variant hover:text-primary uppercase transition-all font-mono">Filter: Most Recent</button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-10 gap-y-16">
                    {/* Using same mock data for past streams as well for visualization */}
                    {mockStreams.slice(0, 4).map((stream) => (
                        <div key={stream.id} className="opacity-80 hover:opacity-100 transition-opacity">
                            <StreamCard stream={{ ...stream, isLive: false }} />
                        </div>
                    ))}
                </div>

                <div className="mt-20 flex justify-center">
                    <button className="flex flex-col items-center gap-4 text-on-surface-variant hover:text-on-surface transition-all group">
                        <span className="text-[10px] font-black tracking-[0.3em] uppercase opacity-40 font-mono">Journey Through The Archives</span>
                        <div className="w-[1px] h-20 bg-gradient-to-b from-primary/40 to-transparent group-hover:h-32 transition-all duration-700" />
                    </button>
                </div>
            </section>
        </div>
    );
};

export default Channel;
