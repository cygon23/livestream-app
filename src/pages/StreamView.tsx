import React, { useMemo } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import VideoPlayer from '../components/stream/VideoPlayer';
import ChatPanel from '../components/stream/ChatPanel';
import Badge from '../components/ui/Badge';
import { mockStreams } from '../data/streams';

const StreamView: React.FC = () => {
    const { id } = useParams<{ id: string }>();

    const stream = useMemo(() => {
        return mockStreams.find(s => s.id === id);
    }, [id]);

    if (!stream) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="flex flex-col lg:flex-row h-[calc(100vh-4rem)] bg-surface overflow-hidden">
            {/* Left Section: Video & Details */}
            <div className="flex-1 flex flex-col overflow-y-auto overflow-x-hidden scroll-smooth scrollbar-none">
                <div className="p-6 lg:p-12 max-w-7xl mx-auto w-full">
                    {/* Video Player Container */}
                    <VideoPlayer stream={stream} />

                    {/* Stream Details Section */}
                    <div className="mt-12 flex flex-col lg:flex-row gap-10 items-start lg:items-center justify-between pb-20 border-b border-white/5 relative">
                        <div className="absolute -bottom-24 -left-20 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] opacity-20 pointer-events-none" />
                        
                        <div className="flex items-center gap-6 lg:gap-8 grow min-w-0">
                            {/* Streamer Identity */}
                            <div className="relative shrink-0">
                                <div className="absolute -inset-1.5 bg-gradient-to-tr from-primary to-secondary rounded-full opacity-20 blur-[3px]" />
                                <div className="relative w-16 lg:w-20 h-16 lg:h-20 rounded-full border-4 border-surface overflow-hidden bg-surface-container-highest z-10 shadow-2xl">
                                    <img 
                                        src={stream.streamer.avatarUrl} 
                                        alt={stream.streamer.username} 
                                        className="w-full h-full object-cover" 
                                    />
                                </div>
                                {stream.isLive && (
                                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 border-4 border-surface rounded-full z-20" />
                                )}
                            </div>

                            <div className="flex flex-col gap-2 min-w-0">
                                <div className="flex items-center gap-3">
                                    <h1 className="text-2xl lg:text-3xl font-black text-on-surface tracking-tighter truncate">
                                        {stream.streamer.username}
                                    </h1>
                                    {stream.streamer.isVerified && (
                                        <Badge variant="primary" className="shadow-lg shadow-primary/20">Verified</Badge>
                                    )}
                                </div>
                                <p className="text-on-surface-variant font-black text-xs lg:text-sm tracking-widest uppercase opacity-80 decoration-primary decoration-2 underline-offset-4">
                                    {stream.viewerCount.toLocaleString()} Viewers • Currently Playing: {stream.category}
                                </p>
                            </div>
                        </div>

                        {/* Actions Center */}
                        <div className="flex items-center gap-4 shrink-0 lg:ml-auto">
                            <button className="px-10 py-3.5 rounded-full bg-gradient-to-r from-primary to-secondary text-sm font-black text-black shadow-xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all uppercase tracking-widest overflow-hidden group">
                                <span className="relative z-10">Follow Creator</span>
                                <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                            </button>
                            <button className="px-10 py-3.5 rounded-full bg-surface-container-highest border border-white/5 text-sm font-black text-on-surface hover:bg-surface-container-high transition-all uppercase tracking-widest">
                                Subscribe
                            </button>
                        </div>
                    </div>

                    {/* Stream Content */}
                    <div className="mt-12 max-w-4xl">
                        <div className="flex items-center gap-4 mb-6">
                            <h3 className="text-lg font-black text-on-surface uppercase tracking-widest opacity-60">Stream Description</h3>
                            <div className="flex gap-2">
                                {stream.tags.map(tag => (
                                    <Badge key={tag} variant="outline">#{tag}</Badge>
                                ))}
                            </div>
                        </div>
                        <p className="text-on-surface-variant leading-relaxed font-medium">
                            {stream.title}. Join the nebula for high-energy strategic gameplay and deep-space vibes. Don't forget to participate in the community challenges. Special thanks to the Void Squad for the support! 🌌
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Section: Chat Panel */}
            <aside className="w-full lg:w-96 min-w-[384px] h-[40vh] lg:h-full z-40 bg-surface-container-low/50 backdrop-blur-3xl lg:shadow-[-20px_0_40px_rgba(0,0,0,0.3)]">
                <ChatPanel />
            </aside>
        </div>
    );
};

export default StreamView;
