import React from 'react';
import { Users, Settings, Smile, Gem, SendHorizontal } from 'lucide-react';

const ChatPanel: React.FC = () => {
    const messages = [
        { id: '1', user: 'SkyGazer', text: 'LETS GOOOO! 🔥', color: '#ff7eb6', isMod: false },
        { id: '2', user: 'VibeCheck', text: 'This quality is insane!', color: '#7ad3ff', isMod: true },
        { id: '3', user: 'PixelDust', text: 'How do I join the squad?', color: '#ffcf7a', isMod: false },
        { id: '4', user: 'NeonViper', text: 'Just type !discord in the chat 🐍', color: '#8B5CF6', isStreamer: true },
        { id: '5', user: 'CosmicRay', text: 'Wait, did he just hit that shot?', color: '#a27cff', isMod: false },
        { id: '6', user: 'StarGazer', text: 'POGGERS 🌌', color: '#ec63ff', isMod: false },
        { id: '7', user: 'NebulaWatcher', text: 'This design system is clean.', color: '#ba9eff', isMod: true },
        { id: '8', user: 'VoidWalker', text: 'Subscribed! 💜', color: '#faa6ff', isMod: false },
        { id: '9', user: 'AstroCoder', text: 'Reactive components FTW', color: '#d946ef', isMod: false }
    ];

    return (
        <div className="flex flex-col h-full bg-surface-container-low border-l border-outline-variant/15 shadow-2xl relative overflow-hidden">
            {/* Background Texture Placeholder */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[60px] opacity-20 pointer-events-none" />
            
            {/* Header */}
            <div className="h-16 flex items-center justify-between px-6 border-b border-outline-variant/15 relative z-10 bg-surface-container-low/80 backdrop-blur-xl">
                <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-tertiary shadow-lg shadow-tertiary/40 animate-pulse" />
                    <span className="font-black text-[10px] tracking-[0.2em] text-on-surface-variant uppercase font-mono">Stream Chat</span>
                </div>
                <div className="flex gap-4">
                    <button className="p-1.5 rounded-lg hover:bg-surface-container-high transition-all group">
                        <Users className="w-5 h-5 text-on-surface-variant group-hover:text-primary transition-colors" strokeWidth={2.5} />
                    </button>
                    <button className="p-1.5 rounded-lg hover:bg-surface-container-high transition-all group">
                         <Settings className="w-5 h-5 text-on-surface-variant group-hover:text-primary group-hover:rotate-90 transition-all duration-500" strokeWidth={2.5} />
                    </button>
                </div>
            </div>

            {/* Message List */}
            <div className="flex-1 overflow-y-auto px-4 py-6 space-y-5 scrollbar-thin scrollbar-thumb-surface-container-highest cursor-default scroll-smooth relative z-10">
                {messages.map((msg) => (
                    <div key={msg.id} className="group flex flex-col gap-1.5 p-2 rounded-xl hover:bg-white/5 transition-all">
                        <div className="flex items-center gap-2">
                            {msg.isMod && <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/20 font-black uppercase tracking-tighter">MOD</span>}
                            {msg.isStreamer && <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded border border-primary/20 font-black uppercase tracking-tighter">STR</span>}
                            <span className="font-black text-xs group-hover:underline transition-all tracking-[-0.01em]" style={{ color: msg.color }}>
                                {msg.user}
                            </span>
                            <span className="text-[9px] text-on-surface-variant font-mono font-bold opacity-0 group-hover:opacity-40 transition-opacity">17:42</span>
                        </div>
                        <p className="text-sm font-medium text-on-surface/90 leading-relaxed pl-0.5">
                            {msg.text}
                        </p>
                    </div>
                ))}
            </div>

            {/* Input Section */}
            <div className="p-6 bg-surface-container-low/95 backdrop-blur-3xl border-t border-outline-variant/15 relative z-10">
                <div className="relative group/input">
                    <input 
                        type="text" 
                        placeholder="Say something to the community..." 
                        className="w-full bg-surface-container-highest border border-outline-variant/15 rounded-2xl px-5 py-4 text-xs font-bold text-on-surface placeholder:text-neutral-500 focus:outline-none transition-all shadow-inner" 
                    />
                    {/* Ionizing Gas Gradient Bottom Border with Shadow Glow */}
                    <div className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-primary via-secondary to-tertiary scale-x-0 group-focus-within/input:scale-x-100 transition-transform duration-500 rounded-full shadow-[0_0_15px_rgba(186,158,255,0.4)]" />
                </div>
                
                <div className="flex justify-between items-center mt-4">
                    <div className="flex gap-4">
                        <button className="p-1.5 rounded-lg hover:bg-surface-container-high group transition-all">
                            <Smile className="w-5 h-5 text-on-surface-variant group-hover:text-primary transition-colors" strokeWidth={2.5} />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-surface-container-high group transition-all">
                            <Gem className="w-5 h-5 text-on-surface-variant group-hover:text-primary transition-colors" strokeWidth={2.5} />
                        </button>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-[10px] font-black tracking-widest text-on-surface-variant opacity-40 font-mono">0/200</span>
                        <button className="flex items-center gap-2 px-6 py-2 bg-primary/10 text-primary border border-primary/20 rounded-xl font-black text-xs tracking-widest uppercase hover:bg-primary/20 transition-all shadow-lg shadow-primary/5 active:scale-95 group">
                            <SendHorizontal className="w-3.5 h-3.5" strokeWidth={3} />
                            Chat
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChatPanel;
