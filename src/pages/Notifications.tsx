import React from 'react';
import { NavLink } from 'react-router-dom';
import { mockNotifications } from '../data/categories';
import { Bell, Play, Award, MessageSquare, ShieldAlert, Trash2, CheckCircle } from 'lucide-react';

const Notifications: React.FC = () => {
    return (
        <div className="flex flex-col min-h-screen bg-surface relative overflow-x-hidden">
            {/* Background Texture Blur Overlay */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[120px] opacity-10 pointer-events-none" />
            
            <div className="max-w-4xl mx-auto w-full px-6 lg:px-12 py-12 relative z-10">
                
                {/* Header Section */}
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shadow-lg shadow-primary/5">
                            <Bell className="w-6 h-6 text-primary" strokeWidth={2.5} />
                        </div>
                        <h1 className="text-3xl lg:text-4xl font-black text-on-surface tracking-[-0.02em] uppercase italic">
                            Notifications<span className="text-primary">.</span>
                        </h1>
                    </div>

                    <div className="flex gap-4">
                         <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-outline-variant/15 text-[10px] font-black text-on-surface-variant uppercase tracking-widest hover:bg-white/10 hover:text-on-surface transition-all">
                            <CheckCircle className="w-3 h-3" /> Mark All Read
                        </button>
                        <button className="p-3 rounded-full bg-white/5 border border-outline-variant/15 text-on-surface-variant hover:bg-tertiary/10 hover:text-tertiary transition-all group">
                             <Trash2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
                        </button>
                    </div>
                </header>

                {/* Notifications Feed */}
                <div className="space-y-6">
                    {mockNotifications.map((notif) => (
                        <div key={notif.id} className={`group relative p-6 rounded-[32px] border transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] cursor-pointer
                            ${notif.isRead 
                                ? 'bg-surface-container-low/40 border-outline-variant/10 opacity-60 grayscale-[0.2]' 
                                : 'bg-surface-container/60 backdrop-blur-3xl border-outline-variant/20 shadow-2xl shadow-primary/5'}
                        `}>
                            <div className="flex items-start gap-6">
                                {/* Type Icon Hub */}
                                <div className="shrink-0 pt-1">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner
                                        ${notif.type === 'live' ? 'bg-tertiary/10 text-tertiary' : 
                                          notif.type === 'achievement' ? 'bg-primary/10 text-primary' : 
                                          'bg-on-surface-variant/10 text-on-surface-variant'}
                                    `}>
                                        {notif.type === 'live' && <Play className="w-5 h-5 fill-current" strokeWidth={2.5} />}
                                        {notif.type === 'achievement' && <Award className="w-5 h-5" strokeWidth={2.5} />}
                                        {notif.type === 'mention' && <MessageSquare className="w-5 h-5" strokeWidth={2.5} />}
                                        {notif.type === 'system' && <ShieldAlert className="w-5 h-5" strokeWidth={2.5} />}
                                    </div>
                                </div>

                                {/* Content Section */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between gap-4 mb-2">
                                        <div className="flex items-center gap-2">
                                            {notif.user && (
                                                <img src={notif.user.avatar} alt={notif.user.name} className="w-5 h-5 rounded-full border border-outline-variant/15" />
                                            )}
                                            <span className="text-xs font-black text-on-surface uppercase tracking-tight">
                                                {notif.user ? notif.user.name : 'HyperStream Event'}
                                            </span>
                                        </div>
                                        <span className="text-[10px] font-mono font-black text-on-surface-variant uppercase tracking-widest opacity-40">{notif.time}</span>
                                    </div>
                                    <p className="text-sm font-medium text-on-surface-variant leading-relaxed">
                                        {notif.text}
                                    </p>
                                </div>

                                {/* Unread Pulse Indicator */}
                                {!notif.isRead && (
                                    <div className="shrink-0 self-center">
                                        <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(186,158,255,0.6)]" />
                                    </div>
                                )}
                            </div>

                            {/* Action Buttons (Appears on Hover) */}
                            <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all scale-90 group-hover:scale-100">
                                 {notif.type === 'live' && (
                                     <NavLink 
                                        to="/stream/1" 
                                        className="px-4 py-2 bg-tertiary text-black text-[9px] font-black uppercase tracking-widest rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95"
                                     >
                                        Join Stream
                                     </NavLink>
                                 )}
                            </div>
                            
                            {/* Glass Edge Highlight */}
                            <div className="absolute inset-0 rounded-[32px] pointer-events-none ring-1 ring-white/5 opacity-40" />
                        </div>
                    ))}
                </div>

                <div className="mt-20 flex justify-center">
                    <button className="flex flex-col items-center gap-4 text-on-surface-variant hover:text-on-surface transition-all group">
                         <span className="text-[10px] font-black tracking-[0.3em] uppercase opacity-40 font-mono">End of Transmission</span>
                         <div className="w-[1px] h-20 bg-gradient-to-b from-primary/40 to-transparent group-hover:h-32 transition-all duration-700" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Notifications;
