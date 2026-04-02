import type { Stream } from '../types';

export const mockStreams: Stream[] = [
  {
    id: '1',
    title: 'Climbing to Radiant 🚀 | Solo Queue Grind',
    thumbnailUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1280',
    viewerCount: 12500,
    category: 'Valorant',
    streamer: {
      id: 's1',
      username: 'NeonViper',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=NeonViper',
      isVerified: true
    },
    isLive: true,
    tags: ['Competitive', 'English', 'DropsEnabled']
  },
  {
    id: '2',
    title: 'Just Chatting & Cooking Some Space Pasta 🍝',
    thumbnailUrl: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1280',
    viewerCount: 8400,
    category: 'Just Chatting',
    streamer: {
      id: 's2',
      username: 'NebulaCooks',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=NebulaCooks'
    },
    isLive: true,
    tags: ['Cooking', 'Relaxing', 'IRL']
  },
  {
    id: '3',
    title: 'Elden Ring Shadow of the Erdtree Hype! ⚔️',
    thumbnailUrl: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&q=80&w=1280',
    viewerCount: 45200,
    category: 'Elden Ring',
    streamer: {
      id: 's3',
      username: 'KnightSlayer',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=KnightSlayer',
      isVerified: true
    },
    isLive: true,
    tags: ['NoDeath', 'RPG', 'Challenge']
  },
  {
    id: '4',
    title: 'Coding a 3D Nebula with Three.js 🌌',
    thumbnailUrl: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=1280',
    viewerCount: 1200,
    category: 'Software and Game Development',
    streamer: {
      id: 's4',
      username: 'CodeGalactic',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CodeGalactic'
    },
    isLive: true,
    tags: ['JavaScript', 'Creative', 'Education']
  },
  {
    id: '5',
    title: 'Chill Lo-Fi Beats & Minecraft Survival 🧱',
    thumbnailUrl: 'https://images.unsplash.com/photo-1587573089734-09cb99c5a0bc?auto=format&fit=crop&q=80&w=1280',
    viewerCount: 3200,
    category: 'Minecraft',
    streamer: {
      id: 's5',
      username: 'PixelPioneer',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=PixelPioneer'
    },
    isLive: true,
    tags: ['Chill', 'LoFi', 'Survival']
  },
  {
    id: '6',
    title: 'World Championship Finals | Team A vs Team B 🏆',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=1280',
    viewerCount: 250000,
    category: 'League of Legends',
    streamer: {
      id: 's6',
      username: 'EsportsCentral',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=EsportsCentral',
      isVerified: true
    },
    isLive: true,
    tags: ['Tournaments', 'ProPlay', 'Live']
  },
  {
    id: '7',
    title: 'Art Stream: Painting Digital Nebulas 🎨',
    thumbnailUrl: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&q=80&w=1280',
    viewerCount: 2100,
    category: 'Art',
    streamer: {
      id: 's7',
      username: 'NebulaArtist',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=NebulaArtist'
    },
    isLive: true,
    tags: ['DigitalArt', 'Chill', 'Painting']
  },
  {
    id: '8',
    title: 'Retro Gaming: Speedrunning Super Metroid 💨',
    thumbnailUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1280',
    viewerCount: 5600,
    category: 'Retro Games',
    streamer: {
      id: 's8',
      username: 'RetroRacer',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=RetroRacer'
    },
    isLive: true,
    tags: ['Speedrun', 'Retro', 'Classic']
  }
];
