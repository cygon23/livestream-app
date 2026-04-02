import React from 'react';
import { NavLink } from 'react-router-dom';
import type { Stream } from '../../types';
import Badge from '../ui/Badge';

interface StreamCardProps {
  stream: Stream;
}

const StreamCard: React.FC<StreamCardProps> = ({ stream }) => {
  return (
    <NavLink 
      to={`/stream/${stream.id}`} 
      className="group relative flex flex-col bg-surface-container rounded-2xl overflow-hidden active:scale-95 transition-all shadow-xl hover:shadow-primary/5 hover:translate-y-[-4px] duration-300 ring-1 ring-outline-variant/15 group-hover:ring-primary/40"
    >
        {/* Thumbnail Section */}
        <div className="relative aspect-video overflow-hidden">
            <img 
              src={stream.thumbnailUrl} 
              alt={stream.title} 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" 
            />
            
            {/* Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
            
            {stream.isLive && (
                <div className="absolute top-3 left-3 shadow-2xl">
                    <Badge variant="tertiary" className="animate-pulse shadow-lg shadow-tertiary/20 font-black">
                        LIVE
                    </Badge>
                </div>
            )}
            
            <div className="absolute top-3 right-3 flex gap-2">
                <div className="bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-mono font-black text-white/90 border border-outline-variant/15 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse" />
                    {stream.viewerCount.toLocaleString()}
                </div>
            </div>

            {/* Tags Overlay (Bottom Right) */}
            <div className="absolute bottom-3 right-3 flex gap-1.5">
                {stream.tags.slice(0, 1).map(tag => (
                   <span key={tag} className="bg-white/10 backdrop-blur-md border border-outline-variant/15 px-2 py-0.5 rounded text-[10px] font-bold text-white/80">#{tag}</span> 
                ))}
            </div>
        </div>

        {/* Content Section */}
        <div className="p-4 flex gap-4 bg-surface-container-high/40 group-hover:bg-surface-container-high transition-colors">
            {/* Streamer Avatar */}
            <div className="relative shrink-0 pt-0.5" >
                <div className="absolute -inset-1 bg-gradient-to-tr from-primary to-secondary rounded-full opacity-0 group-hover:opacity-40 transition-opacity blur-[2px]" />
                <div className="relative w-12 h-12 rounded-full border-2 border-surface-container overflow-hidden z-10 bg-surface-container-highest">
                    <img 
                        src={stream.streamer.avatarUrl} 
                        alt={stream.streamer.username} 
                        className="w-full h-full object-cover" 
                    />
                </div>
            </div>

            {/* Title & Metadata */}
            <div className="flex-1 min-w-0">
                <h3 className="text-on-surface font-black text-sm leading-tight group-hover:text-primary transition-colors line-clamp-2 min-h-[2.5rem] tracking-[-0.02em]">
                    {stream.title}
                </h3>
                
                <div className="mt-2 space-y-1">
                    <div className="flex items-center gap-1.5">
                        <p className="text-on-surface text-xs font-bold truncate">
                            {stream.streamer.username}
                        </p>
                        {stream.streamer.isVerified && <span className="text-[10px] text-primary">✔️</span>}
                    </div>
                    <p className="text-on_surface_variant text-[11px] font-medium tracking-wide truncate uppercase">
                        {stream.category}
                    </p>
                </div>
            </div>
        </div>

        {/* Interaction Glow Layer */}
        <div className="absolute inset-0 rounded-2xl ring-1 ring-white/5 group-hover:ring-primary/20 pointer-events-none transition-all shadow-[inset_0_0_20px_rgba(186,158,255,0)] group-hover:shadow-[inset_0_0_20px_rgba(186,158,255,0.05)]" />
    </NavLink>
  );
};

export default StreamCard;
