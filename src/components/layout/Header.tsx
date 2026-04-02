import React from 'react';
import { NavLink } from 'react-router-dom';
import { Search, Menu, Bell } from 'lucide-react';

const Header: React.FC = () => {
    return (
        <header className="h-16 px-4 lg:px-8 bg-surface/60 backdrop-blur-xl border-b border-outline-variant/15 flex items-center justify-between sticky top-0 z-50 transition-all duration-300">
            <div className="flex items-center gap-12 lg:gap-16">
                <NavLink 
                    to="/" 
                    className="flex items-center gap-3 group transition-transform active:scale-95"
                >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/20 rotate-[-4deg] group-hover:rotate-0 transition-all duration-500">
                        <span className="text-black font-black text-xl italic select-none">L</span>
                    </div>
                    <span className="hidden md:block font-black text-xl lg:text-2xl tracking-[-0.05em] text-on-surface uppercase italic">
                        Nebular<span className="text-secondary">Stream</span>
                    </span>
                </NavLink>

                {/* Search Bar - High-End Technical Variant */}
                <div className="hidden md:flex flex-1 max-w-2xl min-w-[300px]">
                    <div className="relative w-full group">
                        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                            <Search className="w-4 h-4 text-on-surface-variant group-focus-within:text-primary transition-colors" strokeWidth={2.5} />
                        </div>
                        <input 
                            type="text" 
                            placeholder="Scan the void for creators..." 
                            className="w-full bg-surface-container-high border border-outline-variant/15 rounded-full py-2.5 px-14 text-sm font-bold text-on-surface placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all shadow-inner"
                        />
                        <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none">
                            <span className="text-[10px] font-black tracking-widest text-on-surface-variant opacity-40 border border-current px-2 py-0.5 rounded uppercase">CTRL K</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Actions & Profile */}
            <div className="flex items-center gap-4 lg:gap-8">
                <div className="flex items-center gap-4">
                    <NavLink 
                        to="/notifications" 
                        className={({ isActive }) => `
                            p-2.5 rounded-full transition-all group overflow-hidden relative
                            ${isActive ? 'bg-primary/10' : 'hover:bg-surface-container-high'}
                        `}
                    >
                        {({ isActive }) => (
                            <>
                                <Bell className={isActive ? 'w-5 h-5 text-primary' : 'w-5 h-5 text-on-surface-variant group-hover:text-primary transition-colors'} strokeWidth={2.5} />
                                <div className="absolute top-2 right-2 w-2 h-2 bg-secondary rounded-full shadow-[0_0_8px_rgba(255,113,106,0.6)]" />
                            </>
                        )}
                    </NavLink>
                    <button className="md:hidden p-2.5 rounded-full hover:bg-surface-container-high transition-all">
                        <Menu className="w-6 h-6 text-on-surface-variant" strokeWidth={2.5} />
                    </button>
                </div>

                <NavLink 
                    to="/go-live" 
                    className={({ isActive }) => `
                        hidden sm:flex items-center gap-3 px-8 py-2.5 rounded-full border text-xs font-black tracking-widest uppercase transition-all shadow-lg active:scale-95 group
                        ${isActive 
                            ? 'bg-primary/10 text-primary border-primary/20' 
                            : 'bg-surface-container-highest border-outline-variant/15 text-on-surface hover:bg-primary/10 hover:text-primary hover:border-primary/20'}
                    `}
                >
                    <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(186,158,255,0.6)] animate-pulse" />
                    Go Live
                </NavLink>

                <NavLink 
                    to="/profile" 
                    className={({ isActive }) => `
                        w-10 h-10 rounded-full border-2 overflow-hidden cursor-pointer transition-all bg-surface-container-highest shrink-0 relative
                        ${isActive ? 'border-primary shadow-[0_0_12px_rgba(186,158,255,0.4)]' : 'border-outline-variant/15 hover:border-primary/40'}
                    `}
                >
                    <img 
                        src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" 
                        alt="Profile" 
                        className="w-full h-full object-cover" 
                    />
                </NavLink>
            </div>
        </header>
    );
};

export default Header;
