import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Heart, Compass, Video } from 'lucide-react';

const Sidebar: React.FC = () => {
    const navItems = [
        { name: 'Home', path: '/', icon: Home },
        { name: 'Following', path: '/following', icon: Heart },
        { name: 'Browse', path: '/browse', icon: Compass },
        { name: 'Go Live', path: '/go-live', icon: Video }
    ];

  return (
    <nav className="w-16 lg:w-64 bg-surface-container-low flex flex-col h-[calc(100vh-4rem)] sticky top-16 left-0 transition-all duration-300 ease-in-out z-40 overflow-hidden border-r border-outline-variant/15">
        {/* Navigation Links */}
        <div className="flex-1 flex flex-col pt-6 px-3 lg:px-4 gap-2">
            {navItems.map((item) => (
                <NavLink 
                    key={item.name} 
                    to={item.path} 
                    className={({ isActive }) => `
                        flex items-center gap-4 p-3 rounded-xl transition-all duration-200 group relative
                        ${isActive 
                            ? 'bg-primary/10 text-primary shadow-[inset_0_0_12px_rgba(186,158,255,0.05)]' 
                            : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'}
                    `}
                >
                    {({ isActive }) => (
                        <>
                            <item.icon className={`w-5 h-5 shrink-0 group-hover:scale-110 transition-transform ${isActive ? 'text-primary' : 'text-on-surface-variant'}`} strokeWidth={2.5} />
                            <span className="hidden lg:block font-bold tracking-tight">
                                {item.name}
                            </span>
                            {isActive && (
                                <div className="absolute left-0 w-1 h-6 bg-primary rounded-r-full lg:hidden shadow-[0_0_8px_rgba(186,158,255,0.6)]" />
                            )}
                        </>
                    )}
                </NavLink>
            ))}
            
            <div className="mt-8 mb-4 px-3 lg:px-0">
                <div className="h-px bg-outline-variant/15 w-full" />
            </div>

            <p className="hidden lg:block px-4 mb-4 text-[10px] font-black tracking-[0.2em] text-on-surface-variant uppercase opacity-50 font-mono">
                Following
            </p>
            {/* Mock Followed Channels */}
            {['NeonViper', 'NebulaCooks', 'CodeGalactic'].map((user) => (
                <NavLink 
                    key={user}
                    to={`/channel/${user}`}
                    className="flex items-center gap-4 p-2 rounded-xl text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"
                >
                    <div className="relative shrink-0">
                        <img 
                            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user}`} 
                            alt={user} 
                            className="w-10 h-10 rounded-full border border-outline-variant/15" 
                        />
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-tertiary border-2 border-surface-container-low rounded-full shadow-[0_0_8px_rgba(255,113,106,0.4)]" />
                    </div>
                    <div className="hidden lg:block flex-1 truncate">
                        <p className="text-sm font-bold truncate">{user}</p>
                        <p className="text-[10px] text-tertiary font-black font-mono uppercase tracking-wider">Live</p>
                    </div>
                </NavLink>
            ))}
        </div>

        {/* User Profile Bottom Section */}
        <div className="p-4 bg-surface-container-low border-t border-outline-variant/15">
            <div className="flex items-center gap-4 cursor-pointer p-2 rounded-2xl hover:bg-surface-container-highest transition-all group">
                <div className="relative shrink-0">
                    <div className="absolute -inset-1 bg-gradient-to-tr from-primary to-secondary rounded-full opacity-20 group-hover:opacity-40 transition-opacity blur-[2px]" />
                    <img 
                        src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" 
                        alt="My Profile" 
                        className="relative w-10 h-10 rounded-full border-2 border-surface-container-low bg-surface-container-highest z-10" 
                    />
                </div>
                <div className="hidden lg:block">
                    <p className="text-sm font-black text-on-surface">Alex Nebula</p>
                    <p className="text-[10px] font-bold text-on-surface-variant font-mono">ONLINE</p>
                </div>
            </div>
        </div>
    </nav>
  );
};

export default Sidebar;
