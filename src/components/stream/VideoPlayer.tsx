import React from 'react';
import type { Stream } from '../../types';
import { Play, SkipForward, Volume2, MessageSquare, Settings, Monitor, Maximize } from 'lucide-react';

interface VideoPlayerProps {
    stream?: Stream;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ stream }) => {
    return (
        <div className="relative w-full aspect-video bg-black rounded-3xl overflow-hidden group shadow-[0_32px_64px_-16px_rgba(0,0,0,0.6)] border border-outline-variant/15 selection:bg-none">
            {/* Main Video Surface Placeholder */}
            <div className="absolute inset-0 bg-neutral-900 flex items-center justify-center overflow-hidden text-center p-6">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-secondary/10 opacity-40 mix-blend-overlay" />
                <div className="w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] animate-pulse-slow" />
                
                {stream ? (
                    <div className="relative z-10 flex flex-col items-center gap-6 group/play cursor-pointer">
                        <div className="w-24 h-24 rounded-full bg-white/5 backdrop-blur-3xl border border-outline-variant/15 flex items-center justify-center group-hover/play:scale-110 group-hover/play:bg-white/10 transition-all duration-500 shadow-2xl">
                            <Play className="w-10 h-10 fill-white text-white translate-x-1 group-hover/play:scale-110 transition-transform" strokeWidth={2.5} />
                        </div>
                        <div className="flex flex-col gap-2">
                            <span className="text-xs font-black tracking-[0.2em] text-white/40 uppercase">Click to Watch {stream.streamer.username}</span>
                            <span className="text-[10px] font-mono text-white/20 uppercase tracking-widest">Stream ID: {stream.id}</span>
                        </div>
                    </div>
                ) : (
                    <div className="relative z-10 flex flex-col items-center gap-6 group/play cursor-pointer">
                        <div className="w-24 h-24 rounded-full bg-white/5 backdrop-blur-3xl border border-outline-variant/15 flex items-center justify-center group-hover/play:scale-110 group-hover/play:bg-white/10 transition-all duration-500 shadow-2xl">
                             <Play className="w-10 h-10 fill-white text-white translate-x-1 group-hover/play:scale-110 transition-transform" strokeWidth={2.5} />
                        </div>
                        <span className="text-xs font-black tracking-[0.2em] text-white/40 uppercase">Click to Begin Immersion</span>
                    </div>
                )}
            </div>

            {/* Overlays: Top Section (Title/Metadata) */}
            <div className="absolute top-0 left-0 right-0 p-8 lg:p-10 flex items-start justify-between bg-gradient-to-b from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                        {stream?.isLive && <span className="px-3 py-1 rounded-full bg-tertiary/20 border border-tertiary/40 text-[10px] font-black tracking-widest text-tertiary uppercase shadow-lg shadow-tertiary/20 animate-pulse">LIVE</span>}
                        <h2 className="text-xl font-black text-white tracking-[-0.02em] drop-shadow-lg">{stream?.title || 'Celestial Broadcast'}</h2>
                    </div>
                    <p className="text-white/60 text-xs font-bold font-mono tracking-widest">{stream?.streamer.username || 'Creator'} • 1080p60 • {stream?.viewerCount.toLocaleString() || '0'} Watchers</p>
                </div>
            </div>

            {/* Overlays: Bottom Section (Controls) */}
            <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-10 pointer-events-none group-hover:pointer-events-auto opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                <div className="bg-black/40 backdrop-blur-3xl border border-outline-variant/15 rounded-2xl lg:rounded-3xl p-4 lg:p-6 shadow-2xl">
                    {/* Progress Bar (Ionizing Gas Style) */}
                    <div className="group/bar relative h-2 bg-white/5 rounded-full cursor-pointer mb-6 overflow-hidden">
                        <div className="absolute top-0 left-0 bottom-0 w-[42%] bg-gradient-to-r from-primary via-secondary to-tertiary rounded-full shadow-[0_0_15px_rgba(186,158,255,0.4)] transition-all group-hover/bar:h-2" />
                        <div className="absolute top-0 left-0 bottom-0 w-[42.2%] bg-white/20 blur-[2px]" />
                        <div className="absolute left-[42%] top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-xl opacity-0 group-hover/bar:opacity-100 transition-opacity" />
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-8">
                            <div className="flex items-center gap-6">
                                <Play className="w-6 h-6 text-white cursor-pointer hover:scale-110 active:scale-90 transition-transform fill-white" strokeWidth={2.5} />
                                <SkipForward className="w-6 h-6 text-white cursor-pointer hover:scale-110 active:scale-90 transition-transform fill-white" strokeWidth={2.5} />
                                <div className="group/vol flex items-center gap-3">
                                    <Volume2 className="w-6 h-6 text-white cursor-pointer hover:scale-110 transition-transform" strokeWidth={2.5} />
                                    <div className="w-16 h-1.5 bg-white/10 rounded-full cursor-pointer relative overflow-hidden">
                                        <div className="absolute top-0 left-0 bottom-0 w-[70%] bg-white/40" />
                                    </div>
                                </div>
                            </div>
                            <span className="text-xs font-black tracking-widest text-white/50 font-mono">03:42:12 / LIVE</span>
                        </div>

                        <div className="flex items-center gap-6">
                            <MessageSquare className="w-5 h-5 text-on-surface-variant hover:text-primary transition-colors cursor-pointer" strokeWidth={2.5} />
                            <Settings className="w-5 h-5 text-on-surface-variant hover:text-primary transition-colors cursor-pointer" strokeWidth={2.5} />
                            <Monitor className="w-5 h-5 text-on-surface-variant hover:text-primary transition-colors cursor-pointer" strokeWidth={2.5} />
                            <Maximize className="w-5 h-5 text-on-surface-variant hover:text-primary transition-colors hover:scale-110 transition-transform cursor-pointer" strokeWidth={2.5} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Neon Glow Edge */}
            <div className="absolute inset-0 rounded-3xl pointer-events-none ring-1 ring-white/5 group-hover:ring-primary/20 transition-all duration-700" />
        </div>
    );
};

export default VideoPlayer;
