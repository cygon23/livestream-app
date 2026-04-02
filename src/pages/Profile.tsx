import React from 'react';
import Badge from '../components/ui/Badge';
import { User, Settings, ShieldCheck, Key, Bell, Globe, Camera, Edit3, LogOut } from 'lucide-react';

const Profile: React.FC = () => {
    return (
        <div className="flex flex-col min-h-screen bg-surface relative overflow-x-hidden selection:bg-primary/20">
            {/* Background Texture Blur */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 blur-[150px] opacity-15 -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            
            <div className="max-w-5xl mx-auto w-full px-6 lg:px-12 py-12 relative z-10">
                
                {/* Identity Cinematic Header */}
                <header className="relative mb-20 group">
                    <div className="h-48 lg:h-64 rounded-[40px] bg-gradient-to-tr from-primary/20 via-surface-container-high to-secondary/10 border border-outline-variant/15 overflow-hidden relative shadow-2xl">
                        <div className="absolute inset-0 bg-black/10 backdrop-blur-md opacity-20" />
                        <div className="absolute top-6 right-6">
                            <button className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-surface-container-highest/80 backdrop-blur-xl border border-outline-variant/15 text-[10px] font-black text-on-surface uppercase tracking-widest hover:bg-primary/20 hover:border-primary/40 transition-all shadow-lg active:scale-95">
                                 <Edit3 className="w-3.5 h-3.5" /> Edit Banner
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row items-end gap-12 px-12 -mt-16 relative z-10">
                        {/* Avatar Section */}
                        <div className="relative group/avatar cursor-pointer">
                            <div className="absolute -inset-2 bg-gradient-to-tr from-primary via-secondary to-tertiary rounded-full opacity-60 blur-md shadow-[0_0_24px_rgba(186,158,255,0.4)] animate-pulse-slow" />
                            <div className="relative w-32 h-32 lg:w-40 lg:h-40 rounded-full border-8 border-surface bg-surface-container-highest overflow-hidden shadow-2xl">
                                <img 
                                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" 
                                    alt="Admin" 
                                    className="w-full h-full object-cover group-hover/avatar:scale-110 transition-transform duration-500" 
                                />
                                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover/avatar:opacity-100 transition-opacity">
                                    <Camera className="w-8 h-8 text-white" strokeWidth={2.5} />
                                </div>
                            </div>
                        </div>

                        {/* User Metadata */}
                        <div className="flex-1 flex flex-col md:flex-row items-center md:items-end justify-between w-full h-full pb-6">
                            <div className="flex flex-col gap-4 text-center md:text-left">
                                <div className="flex items-center gap-4 justify-center md:justify-start">
                                    <h1 className="text-3xl lg:text-4xl font-black text-on-surface tracking-tight">Alex Nebula</h1>
                                    <Badge variant="primary" className="shadow-lg shadow-primary/20">Verified Partner</Badge>
                                </div>
                                <div className="flex flex-wrap items-center gap-6 justify-center md:justify-start">
                                     <span className="text-[10px] font-mono font-black text-primary tracking-widest uppercase">ID: NEB-1994-X</span>
                                     <span className="text-[10px] font-mono font-black text-on-surface-variant tracking-widest uppercase opacity-40">Member Since 2024</span>
                                </div>
                            </div>

                            <button className="flex items-center gap-3 px-8 py-4 rounded-full bg-tertiary/10 border border-tertiary/20 text-xs font-black text-tertiary uppercase tracking-widest shadow-xl shadow-tertiary/5 hover:bg-tertiary/20 transition-all hover:scale-105 active:scale-95 group">
                                <LogOut className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Sign Out
                            </button>
                        </div>
                    </div>
                </header>

                {/* Settings Grid (Nebula Tier 2) */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
                    
                    {/* Main Settings Panel */}
                    <section className="lg:col-span-2 space-y-12">
                         <div className="flex items-center gap-4 mb-4">
                             <Settings className="w-6 h-6 text-primary" strokeWidth={2.5} />
                             <h2 className="text-xl lg:text-2xl font-black text-on-surface uppercase tracking-tight">Account Preferences</h2>
                         </div>

                         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                             {[
                                 { label: 'Username', value: 'AlexNebula', icon: User },
                                 { label: 'Email Address', value: 'alex@nebula.io', icon: Globe },
                                 { label: 'Security Key', value: '••••••••••••••••', icon: Key },
                                 { label: 'Notifications', value: 'All Enabled', icon: Bell }
                             ].map((set) => (
                                 <div key={set.label} className="group/field relative h-max">
                                     <label className="block text-[10px] font-black tracking-[0.2em] text-on-surface-variant uppercase mb-4 opacity-60 font-mono">
                                         {set.label}
                                     </label>
                                     <div className="relative">
                                         <div className="absolute inset-y-0 left-5 flex items-center">
                                             <set.icon className="w-4 h-4 text-primary opacity-40 group-hover/field:opacity-100 transition-opacity" />
                                         </div>
                                         <input 
                                            type="text" 
                                            readOnly 
                                            value={set.value}
                                            className="w-full bg-surface-container-high/40 border border-outline-variant/15 rounded-2xl py-5 px-14 text-sm font-bold text-on-surface focus:outline-none transition-all shadow-inner cursor-default"
                                         />
                                         <button className="absolute inset-y-0 right-5 flex items-center group/btn">
                                              <Edit3 className="w-4 h-4 text-on-surface-variant group-hover/btn:text-primary transition-colors" />
                                         </button>
                                     </div>
                                 </div>
                             ))}
                         </div>
                    </section>

                    {/* Secondary Panel: Security & Stream */}
                    <aside className="space-y-12">
                         <div className="bg-surface-container-low/40 backdrop-blur-3xl border border-outline-variant/15 rounded-[32px] p-8 space-y-10 shadow-2xl relative overflow-hidden">
                             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[40px] pointer-events-none" />
                             
                             <div className="flex items-center gap-4">
                                 <ShieldCheck className="w-6 h-6 text-tertiary" strokeWidth={2.5} />
                                 <h3 className="text-xs font-black text-on-surface uppercase tracking-[0.2em] font-mono">Stream Key Hub</h3>
                             </div>

                             <div className="space-y-6">
                                 <p className="text-xs font-medium text-on-surface-variant leading-relaxed">
                                     Never share your stream key with anyone. It is for your eyes only.
                                 </p>
                                 <div className="p-5 rounded-2xl bg-black/40 border border-outline-variant/15 flex items-center justify-between group/key">
                                     <span className="text-[10px] font-mono font-black text-on-surface-variant tracking-widest opacity-60 uppercase">••••-••••-••••</span>
                                     <button className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline transition-all">Copy Key</button>
                                 </div>
                                 <button className="w-full py-4 rounded-full bg-white/5 border border-outline-variant/15 text-[10px] font-black text-on-surface uppercase tracking-widest hover:bg-white/10 transition-all shadow-lg active:scale-98">
                                     Rotate Private Key
                                 </button>
                             </div>
                         </div>
                         
                         {/* Ghost Border Interaction Area */}
                         <div className="border-2 border-dashed border-outline-variant/15 rounded-[32px] p-8 flex flex-col items-center justify-center text-center gap-4 group cursor-pointer hover:bg-white/5 hover:border-primary/20 transition-all">
                             <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                                 <Globe className="w-6 h-6 text-on-surface-variant group-hover:text-primary transition-colors" strokeWidth={2.5} />
                             </div>
                             <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Connect Integrations</p>
                         </div>
                    </aside>

                </div>

            </div>
        </div>
    );
};

export default Profile;
