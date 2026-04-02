import React from 'react';
import Badge from '../components/ui/Badge';
import { Camera, Mic, Image as ImageIcon, Globe, Shield, Lock, ChevronDown } from 'lucide-react';

const GoLive: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-6 bg-surface overflow-y-auto relative selection:bg-primary/20">
            {/* Background Texture Blur */}
            <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-secondary/10 blur-[150px] opacity-20 -translate-y-1/2 -translate-x-1/3" />
            <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-primary/10 blur-[150px] opacity-20 translate-y-1/2 translate-x-1/3" />
            
            <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 relative z-10 p-12 bg-surface-container/60 backdrop-blur-3xl rounded-[40px] shadow-[0_48px_96px_-24px_rgba(0,0,0,0.4)] border border-outline-variant/15">
                
                {/* Left Side: Setup Controls */}
                <div className="flex flex-col gap-10">
                    <header className="flex flex-col gap-4">
                        <Badge variant="primary" className="shadow-lg shadow-primary/20 w-max">Creator Studio</Badge>
                        <h1 className="text-4xl lg:text-5xl font-black text-on-surface tracking-[-0.02em] leading-tight">
                            Ready to <br />
                            <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">Ignite the Nebula?</span>
                        </h1>
                    </header>

                    <div className="space-y-8">
                        {/* Stream Title Input */}
                        <div className="group/field relative">
                            <label className="block text-[10px] font-black tracking-[0.2em] text-on-surface-variant uppercase mb-3 opacity-60 group-focus-within/field:text-primary transition-colors font-mono">
                                Stream Title
                            </label>
                            <input 
                                type="text" 
                                placeholder="What's happening tonight?" 
                                className="w-full bg-surface-container-highest border border-outline-variant/15 rounded-2xl px-6 py-4 text-sm font-bold text-on-surface placeholder:text-neutral-600 focus:outline-none transition-all shadow-inner" 
                            />
                            {/* Ionizing Gas Gradient Bottom Border with Shadow Glow */}
                            <div className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-primary via-secondary to-tertiary scale-x-0 group-focus-within/field:scale-x-100 transition-transform duration-500 rounded-full shadow-[0_0_15px_rgba(186,158,255,0.4)]" />
                        </div>

                        {/* Category Dropdown (Mock) */}
                        <div className="group/field relative">
                            <label className="block text-[10px] font-black tracking-[0.2em] text-on-surface-variant uppercase mb-3 opacity-60 group-focus-within/field:text-primary transition-colors font-mono">
                                Category
                            </label>
                            <div className="relative">
                                <select className="w-full bg-surface-container-highest border border-outline-variant/15 rounded-2xl px-6 py-4 text-sm font-bold text-on-surface appearance-none cursor-pointer focus:outline-none transition-all shadow-inner">
                                    <option>Select a celestial event...</option>
                                    <option>VALORANT</option>
                                    <option>Just Chatting</option>
                                    <option>Software Development</option>
                                    <option>Elden Ring</option>
                                </select>
                                <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 opacity-40 pointer-events-none text-on-surface" strokeWidth={2.5} />
                            </div>
                            <div className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-primary via-secondary to-tertiary scale-x-0 group-focus-within/field:scale-x-100 transition-transform duration-500 rounded-full shadow-[0_0_10px_rgba(186,158,255,0.2)]" />
                        </div>

                        {/* Audience Selection */}
                        <div className="flex gap-4">
                            {[
                                { name: 'Public', icon: Globe },
                                { name: 'Unlisted', icon: Shield },
                                { name: 'Private', icon: Lock }
                            ].map((opt) => (
                                <button key={opt.name} className={`flex-1 py-3 rounded-xl text-[10px] font-black tracking-widest uppercase transition-all flex flex-col items-center gap-2 ${opt.name === 'Public' ? 'bg-primary/20 text-primary border border-primary/40' : 'bg-white/5 text-on-surface-variant border border-outline-variant/15 hover:bg-white/10'}`}>
                                    <opt.icon className="w-4 h-4" strokeWidth={2.5} />
                                    {opt.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="mt-4">
                        <button className="w-full relative group py-5 rounded-full bg-gradient-to-r from-primary via-secondary to-tertiary text-sm font-black text-black shadow-2xl shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all overflow-hidden uppercase tracking-[0.2em] animate-pulse-slow">
                            <span className="relative z-10">Start Streaming Now</span>
                            <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                        </button>
                    </div>
                </div>

                {/* Right Side: Visual Setup / Preview */}
                <div className="flex flex-col gap-10">
                    {/* Thumbnail Upload Ghost Box */}
                    <div className="flex flex-col gap-4 h-full">
                        <label className="block text-[10px] font-black tracking-[0.2em] text-on-surface-variant uppercase opacity-60 font-mono">
                            Stream Thumbnail Preview
                        </label>
                        <div className="flex-1 aspect-video lg:aspect-auto relative group/upload cursor-pointer">
                            {/* Ghost Border (Outline Variant at 15% Opacity as per DESIGN.md) */}
                            <div className="absolute inset-0 border-4 border-dashed border-outline-variant/15 rounded-3xl group-hover:border-primary/40 group-hover:bg-primary/5 transition-all duration-500 flex flex-col items-center justify-center text-center p-8">
                                <div className="w-20 h-20 rounded-full bg-white/5 backdrop-blur-3xl border border-outline-variant/15 flex items-center justify-center mb-6 group-hover/upload:scale-110 transition-transform shadow-2xl">
                                    <ImageIcon className="w-8 h-8 text-on-surface-variant group-hover/upload:text-primary transition-colors" strokeWidth={2.5} />
                                </div>
                                <h3 className="text-sm font-black text-on-surface mb-2 uppercase tracking-widest">Upload Key Visuals</h3>
                                <p className="text-xs font-medium text-on-surface-variant leading-relaxed">
                                    Drag and drop your thumbnail image <br />
                                    <span className="opacity-40 font-mono">(1920x1080 recommended)</span>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Camera / Mic Status Center */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-surface-container-highest/60 backdrop-blur-3xl p-5 rounded-3xl border border-outline-variant/15 flex flex-col gap-3 group">
                            <span className="text-[10px] font-black tracking-widest text-on-surface-variant uppercase font-mono">Camera Interface</span>
                            <div className="flex items-center justify-between">
                                <Camera className="w-6 h-6 text-on-surface-variant group-hover:text-primary transition-colors" strokeWidth={2.5} />
                                <Badge variant="secondary">Connected</Badge>
                            </div>
                        </div>
                        <div className="bg-surface-container-highest/60 backdrop-blur-3xl p-5 rounded-3xl border border-outline-variant/15 flex flex-col gap-3 group">
                             <span className="text-[10px] font-black tracking-widest text-on-surface-variant uppercase font-mono">Mic Input Level</span>
                             <div className="flex items-center justify-between">
                                <Mic className="w-6 h-6 text-on-surface-variant group-hover:text-primary transition-colors" strokeWidth={2.5} />
                                <div className="flex gap-0.5 h-4 items-end">
                                    {[1,2,3,4,5,6].map(i => <div key={i} className={`w-1 rounded-full ${i < 5 ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]' : 'bg-emerald-500/20'}`} style={{ height: `${i*15}%` }} />)}
                                </div>
                             </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default GoLive;
